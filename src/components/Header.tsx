import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { BRAND, IMAGES } from '../data/siteData';

export interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'HOME', path: '/' },
  { label: 'THE PRODUCTS', path: '/products' },
  { label: 'ABOUT US', path: '/about' },
  { label: 'CONTACT', path: '/contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="w-full bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 md:sticky md:top-0 z-40">
      {/* Top row: Centered square RGM crest logo */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-3 pb-2.5 flex justify-center">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          aria-label="Rich Lanka — Rich Grinding Mill Home"
          className="group block w-12 h-12 md:w-14 md:h-14 overflow-hidden bg-[#0A0A0A] border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3FF33]"
        >
          {!logoError ? (
            <img
              src={IMAGES.crest}
              alt="Rich Grinding Mill RGM gold crest logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-display text-xs font-extrabold tracking-widest text-[#C5A059]">
              RGM
            </div>
          )}
        </a>
      </div>

      {/* Bottom nav bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar max-w-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-mono text-[11px] tracking-[0.18em] uppercase whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3FF33] ${
                    isActive
                      ? 'text-white font-semibold border-b border-[#D3FF33]'
                      : 'text-neutral-400 hover:text-white border-b border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-4 py-2 whitespace-nowrap shrink-0 hover:bg-[#e1ff66] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            DIRECTIONS
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
