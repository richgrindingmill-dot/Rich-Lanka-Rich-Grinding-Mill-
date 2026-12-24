import { ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND,
  FEATURED_PRODUCTS,
  IMAGES,
  type Product,
} from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { ShopfrontPhoto } from '../components/ShopfrontPhoto';

export interface HomePageProps {
  onNavigate: (path: string) => void;
  onEnquire: (product: Product) => void;
  onOpenFilm: () => void;
}

export function HomePage({ onNavigate, onEnquire, onOpenFilm }: HomePageProps) {
  const [crestError, setCrestError] = useState(false);

  return (
    <div className="animate-page-in">
      {/* 1. Top Meta Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-400">
          <span>RICH LANKA / GROUND SPICE / VOL. 02</span>
          <span className="inline-flex items-center gap-2 text-neutral-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D3FF33]" aria-hidden="true" />
            A STUDY IN AROMA
          </span>
        </div>
      </div>

      {/* 2. Hero Section (2-column) */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-6">
                GROUND FRESH. NOT ORDINARY.
              </p>

              {/* Large square RGM gold crest */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 mb-7 overflow-hidden bg-[#0A0A0A] border border-white/10">
                {!crestError ? (
                  <img
                    src={IMAGES.crest}
                    alt="Rich Grinding Mill RGM crest emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setCrestError(true)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#C5A059] font-display font-bold">
                    <span className="text-xl tracking-widest">RGM</span>
                    <span className="font-mono text-[9px] tracking-[0.2em]">EST. 2007</span>
                  </div>
                )}
              </div>

              {/* Stacked display H1 */}
              <h1 className="font-display font-extrabold text-[62px] sm:text-[84px] xl:text-[104px] leading-[0.88] tracking-[-0.02em] uppercase mb-3">
                <span className="block text-[#F58220]">RICH</span>
                <span className="inline-flex items-baseline">
                  <span className="text-outline-orange">LANKA</span>
                  <span
                    className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4 bg-[#D3FF33] ml-2 shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase mb-6">
                (RICH GRINDING MILL)
              </p>

              <p className="text-base md:text-lg text-neutral-300 leading-relaxed max-w-md mb-8">
                We grind spices with care, bringing rich aroma and flavour to everyday cooking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3.5 whitespace-nowrap hover:bg-[#e1ff66] transition-colors cursor-pointer"
              >
                EXPLORE OUR PRODUCTS
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent text-white font-mono text-[11px] font-medium tracking-[0.16em] uppercase px-6 py-3.5 whitespace-nowrap hover:border-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                OUR PHILOSOPHY
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Shopfront photo card */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#121212]">
              <ShopfrontPhoto className="w-full h-full" />

              {/* Top pill badges explicitly requested by brief */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <span className="rounded-full bg-[#0A0A0A]/85 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-white">
                  MILL STUDY / 001
                </span>
                <span className="rounded-full bg-[#D3FF33] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0A0A0A]">
                  {BRAND.est}
                </span>
              </div>
            </div>

            {/* Caption row below */}
            <div className="flex items-center justify-between gap-4 pt-4">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300">
                THE SHOPFRONT — NEGOMBO
              </p>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Rich Grinding Mill location in Google Maps"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 text-white hover:border-[#D3FF33] hover:text-[#D3FF33] transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Film Section (/ THE FILM) */}
      <section className="relative border-y border-white/10 overflow-hidden bg-[#0A0A0A]/55">
        <img
          src={IMAGES.darkSpices}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-28 blur-sm scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/85 via-[#0A0A0A]/72 to-[#0A0A0A]/55"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-5">
                / THE FILM
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.12] text-white max-w-md">
                Inside the mill on Meerigama Road — the grind, the shelves, the counter.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={onOpenFilm}
                className="group relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-black text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3FF33]"
              >
                <ShopfrontPhoto
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                  alt="Rich Grinding Mill storefront on Meerigama Road, Negombo — play the mill film"
                />
                <div
                  className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                  <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D3FF33] text-[#0A0A0A] shadow-[0_12px_40px_rgba(211,255,51,0.28)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white bg-[#0A0A0A]/75 backdrop-blur-sm border border-white/15 px-4 py-1.5 rounded-full">
                    PLAY THE MILL FILM — WITH SOUND
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Philosophy Strip (3-column) */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
            <div className="md:col-span-6 md:pr-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-5">
                / 01 — THE MILL
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-snug tracking-[-0.01em] uppercase text-white">
                WE REJECT THE SUPERMARKET SHELF. EVERY PACK IS GROUND TO ORDER AT OUR NEGOMBO MILL — TOASTED, MILLED AND SEALED THE WEEK IT REACHES YOU.
              </p>
            </div>

            <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase mb-5">
                / 02
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Founded in 2007 as a neighbourhood grinding mill. We treat spice as craft — aroma first, colour second, never a shortcut.
              </p>
            </div>

            <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase mb-5">
                / 03
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                From Meerigama Road to your kitchen: Sri Lankan chilli powder, curry powder, black pepper, turmeric, goraka paste and everyday blends, weighed and packed by hand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Products Section (/ 02 — FEATURED) */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-3">
                / 02 — FEATURED
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[-0.01em] uppercase text-white">
                IN THE MILL NOW
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 hover:text-[#D3FF33] transition-colors pb-1 border-b border-white/25 hover:border-[#D3FF33] cursor-pointer"
            >
              VIEW ALL
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                displayIndex={product.featuredIndex ?? product.index}
                onEnquire={onEnquire}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Connect CTA Section (/ 03 — CONNECT) */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
            / 03 — CONNECT
          </p>
          <h2 className="font-display text-4xl sm:text-[48px] font-bold tracking-[-0.01em] leading-[1.04] uppercase text-white mb-5">
            START A CONVERSATION.
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed max-w-lg mb-8">
            Questions about a pack, wholesale quantities, or the mill itself? Send us a message and we’ll come back to you.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3.5 hover:bg-[#e1ff66] transition-colors cursor-pointer"
            >
              CONTACT THE MILL
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
            </button>
            <a
              href={BRAND.phoneHref}
              className="font-mono text-sm tracking-[0.12em] tabular-nums text-white hover:text-[#D3FF33] transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
