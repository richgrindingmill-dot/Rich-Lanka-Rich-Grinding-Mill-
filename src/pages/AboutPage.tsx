import { ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import { ShopfrontPhoto } from '../components/ShopfrontPhoto';
import { IMAGES, MILL_STATS, PRINCIPLES, PROCESS_STEPS } from '../data/siteData';

export interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenFilm: () => void;
}

export function AboutPage({ onNavigate, onOpenFilm }: AboutPageProps) {
  const [crestError, setCrestError] = useState(false);

  return (
    <div className="animate-page-in">
      {/* 1. Hero Section (/ THE MILL) */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Large square RGM gold crest logo */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-6">
                / THE MILL
              </p>
              <div className="w-full max-w-[380px] aspect-square overflow-hidden bg-[#0A0A0A] border border-white/10 rounded-xl">
                {!crestError ? (
                  <img
                    src={IMAGES.crest}
                    alt="Rich Grinding Mill RGM gold crest logo"
                    referrerPolicy="no-referrer"
                    onError={() => setCrestError(true)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#C5A059] font-display font-bold">
                    <span className="text-4xl tracking-widest">RGM</span>
                    <span className="font-mono text-xs tracking-[0.22em] mt-2">EST. 2007</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Headline, two-column copy, and film poster card */}
            <div className="lg:col-span-7">
              <h1 className="font-display font-extrabold text-[54px] sm:text-[74px] xl:text-[96px] leading-[0.88] tracking-[-0.02em] uppercase mb-8">
                <span className="block text-white">A MILL FOR</span>
                <span className="inline-flex items-baseline flex-wrap">
                  <span className="text-outline-white">FLAVOUR.</span>
                  <span
                    className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#D3FF33] ml-2 shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 text-sm md:text-[15px] text-neutral-300 leading-relaxed">
                <p>
                  Rich Lanka (Rich Grinding Mill) is a family-run spice mill in Negombo, Sri Lanka. Since 2007 we have ground whole spices for home kitchens and shops across the island — aroma first, colour second, never a shortcut.
                </p>
                <p>
                  From our mill on Meerigama Road to your meal: chilli, curry, pepper, turmeric, goraka and everyday blends, weighed and packed by hand.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenFilm}
                className="group relative block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-black text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3FF33]"
              >
                <ShopfrontPhoto
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                  alt="Rich Grinding Mill shopfront in Mahahunupitiya, Negombo — watch the mill film"
                />
                <div
                  className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                  <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D3FF33] text-[#0A0A0A] shadow-[0_12px_40px_rgba(211,255,51,0.28)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white bg-[#0A0A0A]/75 backdrop-blur-sm border border-white/15 px-4 py-1.5 rounded-full">
                    WATCH THE MILL FILM
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Principles Section (/ PRINCIPLES) */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="mb-12">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-3">
              / PRINCIPLES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[-0.01em] uppercase text-white">
              FOUR LAWS OF THE MILL.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.index}
                className={`py-8 md:px-6 ${
                  idx === 0 ? 'md:pl-0' : 'lg:border-l lg:border-white/10'
                } ${idx >= 2 ? 'border-t lg:border-t-0 border-white/10' : ''} ${
                  idx === 1 ? 'border-t md:border-t-0 md:border-l md:border-white/10' : ''
                } ${idx === 3 ? 'md:border-l md:border-white/10' : ''}`}
              >
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#D3FF33] tabular-nums mb-4">
                  {item.index}
                </p>
                <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] uppercase text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stats Row (4 metrics) */}
      <section className="border-b border-white/10 bg-[#0D0D0D]/60 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {MILL_STATS.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.03em] text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#D3FF33]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process Section (/ PROCESS) */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="mb-12">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-3">
              / PROCESS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[-0.01em] uppercase text-white">
              FROM WHOLE SPICE TO PACK.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="border-t border-white/15 pt-6 flex flex-col gap-3"
              >
                <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 tabular-nums">
                  {step.index}
                </p>
                <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] uppercase text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA (/ THE COLLECTION) */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
            / THE COLLECTION
          </p>
          <h2 className="font-display text-4xl sm:text-[48px] font-bold tracking-[-0.01em] leading-[1.04] uppercase text-white mb-5">
            ENTER THE COLLECTION.
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed max-w-lg mb-8">
            Every pack is ground to order. Browse what’s in the mill this week.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3.5 hover:bg-[#e1ff66] transition-colors cursor-pointer"
          >
            BROWSE THE COLLECTION
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
