import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

export interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#0A0A0A]/88 backdrop-blur-sm border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left column */}
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-[#D3FF33] text-lg leading-none" aria-hidden="true">
                ✳
              </span>
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight uppercase">
                  RICH LANKA
                </p>
                <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-400">
                  ({BRAND.subName})
                </p>
              </div>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {BRAND.footerCopy}
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 text-neutral-300">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/5 text-[#D3FF33]">
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-white">
                Follow us on TikTok
              </span>
            </div>
          </div>

          {/* / PAGES */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#D3FF33] uppercase mb-5">
              / PAGES
            </p>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact us
                </a>
              </li>
              <li>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Location
                </a>
              </li>
            </ul>
          </div>

          {/* / THE MILL */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#D3FF33] uppercase mb-5">
              / THE MILL
            </p>
            <div className="space-y-3 text-sm text-neutral-300">
              <p className="leading-relaxed">{BRAND.address}</p>
              <p>
                <a
                  href={BRAND.phoneHref}
                  className="font-mono tabular-nums text-white hover:text-[#D3FF33] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#D3FF33] hover:text-white transition-colors"
                >
                  DIRECTIONS
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500">
          <p>© RICH LANKA (RICH GRINDING MILL) · EST. 2007</p>
          <p>{BRAND.businessType}</p>
        </div>
      </div>
    </footer>
  );
}
