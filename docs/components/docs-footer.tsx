import Link from 'next/link';
import { Logo } from './logo';

export function DocsFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Categories */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/docs/category/core" className="hover:text-foreground transition-colors">Core &amp; Governance</Link></li>
              <li><Link href="/docs/category/defi" className="hover:text-foreground transition-colors">DeFi for Impact</Link></li>
              <li><Link href="/docs/category/ai" className="hover:text-foreground transition-colors">AI &amp; ML</Link></li>
              <li><Link href="/docs/category/wildlife" className="hover:text-foreground transition-colors">Wildlife &amp; ESG</Link></li>
              <li><Link href="/docs/category/research" className="hover:text-foreground transition-colors">DeSci</Link></li>
            </ul>
          </div>
          {/* Documentation & Papers */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Standards &amp; Papers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/docs" className="hover:text-foreground transition-colors">All Proposals</Link></li>
              <li><Link href="/papers" className="hover:text-foreground transition-colors">Research Papers Index</Link></li>
              <li><Link href="/docs/zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard" className="hover:text-foreground transition-colors">Pure-PQ Standard (ZIP-0823)</Link></li>
              <li><a href="https://papers.zoo.ngo" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">papers.zoo.ngo</a></li>
              <li><a href="https://proofs.zoo.ngo" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">proofs.zoo.ngo</a></li>
            </ul>
          </div>
          {/* Cross-Ecosystem */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Cross-Ecosystem</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://hips.hanzo.ai" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Hanzo HIPs (hips.hanzo.ai)</a></li>
              <li><a href="https://papers.hanzo.ai" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Hanzo Papers (papers.hanzo.ai)</a></li>
              <li><a href="https://lps.lux.network" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Lux LPs (lps.lux.network)</a></li>
              <li><a href="https://papers.lux.network" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Lux Papers (papers.lux.network)</a></li>
            </ul>
          </div>
          {/* Community */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Zoo Labs</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://zoo.ngo" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Zoo Labs Foundation</a></li>
              <li><a href="https://github.com/zoo-apps/ZIPs" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub (zoo-apps/ZIPs)</a></li>
              <li><a href="https://github.com/zoo-apps/papers" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Papers Repository</a></li>
              <li><a href="https://huggingface.co/zenlm" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">ZenLM Models</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Logo size={20} />
            <span>Zoo Labs Foundation</span>
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            Pure-PQ Native: ML-KEM-1024 + FIPS 204 ML-DSA-65 (strict default)
          </p>
        </div>
      </div>
    </footer>
  );
}
