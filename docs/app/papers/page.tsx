import Link from 'next/link';
import { ArrowRight, BookOpen, ExternalLink, FileCheck2, Shield } from 'lucide-react';
import { HomeHeader } from '@/components/home-header';
import { DocsFooter } from '@/components/docs-footer';
import { PapersCatalog } from '@/components/papers-catalog';

export const metadata = {
  title: 'Research Papers & Formal Proofs',
  description:
    'Live research paper index synced from papers.zoo.ngo — ZenLM open-weight models, formal soundness proofs, Proof of AI, Pure Post-Quantum standards, and cross-ecosystem research.',
};

const ecosystems = [
  {
    name: 'Zoo Research Papers',
    host: 'papers.zoo.ngo',
    href: 'https://papers.zoo.ngo',
    description: 'Canonical Zoo Labs Foundation research library, ZenLM mirror, and papers.json index.',
  },
  {
    name: 'Zoo Formal Proofs',
    host: 'proofs.zoo.ngo',
    href: 'https://proofs.zoo.ngo',
    description: 'Theorem-level soundness proofs for Proof-of-Inference, emission, Thinking Chains, and DAO governance.',
  },
  {
    name: 'Hanzo HIPs & Papers',
    host: 'hips.hanzo.ai · papers.hanzo.ai',
    href: 'https://papers.hanzo.ai',
    secondaryHref: 'https://hips.hanzo.ai',
    secondaryLabel: 'hips.hanzo.ai',
    description: 'Upstream AI compute, ZAP Pure-PQ transport, ZenLM, Kai, Enso, Jin, and cloud standards.',
  },
  {
    name: 'Lux LPs & Papers',
    host: 'lps.lux.network · papers.lux.network',
    href: 'https://papers.lux.network',
    secondaryHref: 'https://lps.lux.network',
    secondaryLabel: 'lps.lux.network',
    description: 'Post-quantum Quasar consensus, A-Chain PoAI, Z-Chain identity rollup, and threshold cryptography.',
  },
];

export default function PapersPage() {
  return (
    <main>
      <HomeHeader />

      {/* Hero */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
            Zoo Labs Foundation · Research &amp; Standards Index
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Research Papers &amp; Formal Proofs
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-8">
            Every Zoo Improvement Proposal is grounded in peer-reviewed architecture papers,
            open-weight ZenLM technical reports, and formal soundness proofs served canonically from{' '}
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

          <div className="flex flex-wrap gap-3">
            <a
              href="https://papers.zoo.ngo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              <BookOpen className="size-4" />
              Open papers.zoo.ngo
              <ExternalLink className="size-3.5" />
            </a>
            <a
              href="https://proofs.zoo.ngo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
            >
              <FileCheck2 className="size-4" />
              Formal Proofs
              <ExternalLink className="size-3.5" />
            </a>
            <Link
              href="/docs/zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
            >
              <Shield className="size-4" />
              Pure-PQ Standard (ZIP-0823)
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cross-Ecosystem Research Portals */}
      <section className="py-12 border-b border-border bg-muted/20">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-5">
            Cross-Ecosystem Research &amp; Standards
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystems.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-border bg-card p-5 flex flex-col"
              >
                <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                <p className="text-xs font-mono text-muted-foreground mb-2">{item.host}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-medium">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    Papers <ExternalLink className="size-3" />
                  </a>
                  {item.secondaryHref && (
                    <a
                      href={item.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
                    >
                      {item.secondaryLabel} <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Catalog from papers.zoo.ngo/papers.json */}
      <section className="py-14">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2">Live Zoo &amp; ZenLM Paper Catalog</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Dynamically indexed from{' '}
            <a
              href="https://papers.zoo.ngo/papers.json"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              papers.zoo.ngo/papers.json
            </a>
            — filter by research pillar, search by ZIP number, or open PDFs directly.
          </p>
          <PapersCatalog />
        </div>
      </section>

      <DocsFooter />
    </main>
  );
}
