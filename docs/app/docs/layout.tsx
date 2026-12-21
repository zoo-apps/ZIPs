import { DocsLayout } from '@hanzo/docs/ui/layouts/docs';
import type { ReactNode } from 'react';
import { FileText, GitPullRequest, BookOpen, ExternalLink, Shield } from 'lucide-react';
import { LogoWithText } from '../../components/logo';
import { SearchTrigger } from '../../components/search-trigger';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: ReactNode }) {
  const pageTree = source.getPageTree();
  const stats = source.getStats();

  return (
    <DocsLayout
      tree={pageTree}
      nav={{
        title: <LogoWithText size={24} />,
      }}
      sidebar={{
        defaultOpenLevel: 1,
        banner: (
          <div className="flex flex-col gap-3">
            {/* Search Trigger */}
            <SearchTrigger />

            {/* Statistics */}
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="size-4" />
                <span className="text-sm font-semibold">ZIP Statistics</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Total:</span>
                  <span className="ml-1 font-medium">{stats.total}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Final:</span>
                  <span className="ml-1 font-medium text-green-500">{stats.byStatus['Final'] || 0}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Draft:</span>
                  <span className="ml-1 font-medium text-yellow-500">{stats.byStatus['Draft'] || 0}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Living:</span>
                  <span className="ml-1 font-medium text-blue-500">{stats.byStatus['Living'] || 0}</span>
                </div>
              </div>
            </div>
          </div>
        ),
        footer: (
          <div className="flex flex-col gap-2 p-4 text-xs border-t border-border">
            <a
              href="https://papers.zoo.ngo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <BookOpen className="size-4" />
              Zoo Papers (papers.zoo.ngo)
            </a>
            <a
              href="https://hips.hanzo.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="size-4" />
              Hanzo HIPs (hips.hanzo.ai)
            </a>
            <a
              href="https://lps.lux.network"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Shield className="size-4" />
              Lux LPs (lps.lux.network)
            </a>
            <a
              href="https://github.com/zoo-apps/ZIPs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <GitPullRequest className="size-4" />
              Contribute on GitHub
            </a>
          </div>
        ),
      }}
      links={[
        {
          text: 'All ZIPs',
          url: '/docs',
          icon: <FileText className="size-4" />,
        },
        {
          text: 'Research Papers',
          url: '/papers',
          icon: <BookOpen className="size-4" />,
        },
        {
          text: 'Hanzo HIPs',
          url: 'https://hips.hanzo.ai',
          icon: <ExternalLink className="size-4" />,
          external: true,
        },
        {
          text: 'Lux LPs',
          url: 'https://lps.lux.network',
          icon: <ExternalLink className="size-4" />,
          external: true,
        },
        {
          text: 'GitHub',
          url: 'https://github.com/zoo-apps/ZIPs',
          icon: <GitPullRequest className="size-4" />,
          external: true,
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
