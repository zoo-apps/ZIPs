'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, FileText, Search, X } from 'lucide-react';

interface PaperEntry {
  id: string;
  title: string;
  subtitle: string;
  abstract: string;
  pillar: string;
  zips?: string[];
  series?: string;
  pages?: number;
  date: string;
  authors: string[];
  url: string;
  pdfAbsoluteUrl: string;
  zipLinks?: { zip: string; url: string }[];
}

interface PillarSummary {
  id: string;
  label: string;
  count: number;
}

interface PapersCatalogResponse {
  schemaVersion: string;
  generatedAt: string;
  count: number;
  pillars: PillarSummary[];
  papers: PaperEntry[];
}

function toLocalZipPath(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'zips.zoo.ngo' && parsed.pathname.startsWith('/docs/')) {
      return parsed.pathname.replace(/\/$/, '');
    }
  } catch {
    // ignore malformed url
  }
  return null;
}

export function PapersCatalog() {
  const [catalog, setCatalog] = useState<PapersCatalogResponse | null>(null);
  const [error, setError] = useState(false);
  const [pillar, setPillar] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('https://papers.zoo.ngo/papers.json', { cache: 'default' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PapersCatalogResponse>;
      })
      .then((data) => {
        if (active && Array.isArray(data.papers)) {
          setCatalog(data);
        }
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!catalog) return [];
    const needle = query.trim().toLowerCase();
    return catalog.papers.filter((p) => {
      if (pillar !== 'all' && p.pillar !== pillar) return false;
      if (!needle) return true;
      return [
        p.title,
        p.subtitle,
        p.abstract,
        p.series || '',
        ...p.authors,
        ...(p.zips || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [catalog, pillar, query]);

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        <p className="mb-3">
          Live catalog feed (<code>https://papers.zoo.ngo/papers.json</code>) could not be fetched
          from this browser session. Browse the complete research library directly on{' '}
          <a
            href="https://papers.zoo.ngo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline underline-offset-4"
          >
            papers.zoo.ngo
          </a>
          .
        </p>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        Loading live research catalog from <code>papers.zoo.ngo/papers.json</code>...
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
        <span>
          Synced live from{' '}
          <a
            href="https://papers.zoo.ngo/papers.json"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            papers.zoo.ngo/papers.json
          </a>{' '}
          · {catalog.count} papers · Updated {catalog.generatedAt}
        </span>
      </div>

      {/* Pillar Tabs */}
      <div role="tablist" aria-label="Paper pillars" className="mb-4 flex flex-wrap gap-1.5">
        <button
          type="button"
          role="tab"
          aria-selected={pillar === 'all'}
          onClick={() => setPillar('all')}
          className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
            pillar === 'all'
              ? 'bg-foreground text-background border-foreground'
              : 'bg-card text-muted-foreground border-border hover:text-foreground'
          }`}
        >
          All ({catalog.count})
        </button>
        {catalog.pillars.map((item) => {
          const active = pillar === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPillar(item.id)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
                active
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              {item.label} ({item.count})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search papers, ZenLM models, formal proofs, or ZIP numbers (e.g. ZIP-0823, Zen 7)..."
          className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-9 text-sm outline-none focus:border-foreground/50"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <p className="mb-4 text-xs font-mono text-muted-foreground">
        Showing {filtered.length} of {catalog.count} papers
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card py-14 text-center text-sm text-muted-foreground">
          No papers match that query.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((paper) => (
            <article
              key={paper.id}
              className="flex flex-col rounded-xl border border-border bg-card p-5 hover:border-foreground/30 transition-colors"
            >
              <div className="mb-2 flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                <span>
                  {paper.date.slice(0, 7)}
                  {paper.pages ? ` · ${paper.pages}p` : ''}
                </span>
                {paper.series && <span className="truncate">{paper.series}</span>}
              </div>

              <h3 className="text-base font-semibold leading-snug mb-1">
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {paper.title}
                </a>
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{paper.subtitle}</p>
              <p className="text-sm text-muted-foreground/85 line-clamp-3 mb-4 leading-relaxed">
                {paper.abstract}
              </p>

              <div className="mt-auto">
                {paper.zipLinks && paper.zipLinks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {paper.zipLinks.slice(0, 3).map(({ zip, url }) => {
                      const localPath = toLocalZipPath(url);
                      return localPath ? (
                        <Link
                          key={zip}
                          href={localPath}
                          className="inline-flex items-center px-2 py-0.5 text-[11px] font-mono border border-border rounded hover:bg-foreground hover:text-background transition-colors"
                        >
                          {zip}
                        </Link>
                      ) : (
                        <a
                          key={zip}
                          href={url}
                          className="inline-flex items-center px-2 py-0.5 text-[11px] font-mono border border-border rounded hover:bg-foreground hover:text-background transition-colors"
                        >
                          {zip}
                        </a>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center gap-2 pt-3 border-t border-border/60">
                  <a
                    href={paper.pdfAbsoluteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-foreground text-background rounded-md hover:bg-foreground/90 transition-colors"
                  >
                    <FileText className="size-3.5" />
                    PDF
                  </a>
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-border rounded-md text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Details
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
