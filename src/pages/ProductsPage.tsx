import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import {
  IMAGES,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/siteData';

export interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onEnquire: (product: Product) => void;
}

export function ProductsPage({ onNavigate, onEnquire }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL PACKS' | ProductCategory>(
    'ALL PACKS'
  );
  const [featureImgError, setFeatureImgError] = useState(false);

  const filteredProducts =
    activeCategory === 'ALL PACKS'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="animate-page-in">
      {/* 1. Top Meta Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-400">
          <span>RICH LANKA / PACK ARCHIVE / VOL. 02</span>
          <span className="inline-flex items-center gap-2 text-neutral-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D3FF33]" aria-hidden="true" />
            GROUND IN NEGOMBO SINCE 2007
          </span>
        </div>
      </div>

      {/* 2. Hero Section (2-column, dark textured stone background) */}
      <section className="relative border-b border-white/10 overflow-hidden bg-[#0A0A0A]/40">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/75 via-[#0A0A0A]/50 to-[#0A0A0A]/40"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-6">
                  — GROUND TO BE DISCOVERED
                </p>

                <h1 className="font-display font-extrabold text-[54px] sm:text-[74px] xl:text-[96px] leading-[0.88] tracking-[-0.02em] uppercase mb-6">
                  <span className="block text-white">THE</span>
                  <span className="inline-flex items-baseline flex-wrap">
                    <span className="text-outline-white">COLLECTION.</span>
                    <span
                      className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#D3FF33] ml-2 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </h1>

                <p className="text-base md:text-lg text-neutral-300 leading-relaxed max-w-md mb-8">
                  9 packs. A new perspective on each. Explore the collection and find the one your kitchen needs.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToCollection}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3.5 whitespace-nowrap hover:bg-[#e1ff66] transition-colors cursor-pointer"
                >
                  EXPLORE PACKS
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

            {/* Right column: Feature card */}
            <div className="lg:col-span-6 flex flex-col">
              <div
                className="relative flex-1 min-h-[360px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-white/15 bg-[#111111] flex items-center justify-center p-6 pt-14 pb-16"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 50%, rgba(220,38,38,0.28) 0%, rgba(16,16,16,0.96) 62%, #0A0A0A 100%)',
                }}
              >
                {!featureImgError ? (
                  <img
                    src={IMAGES.chilliPowder}
                    alt="Rich Lanka Chilli Powder pack label featuring freshly milled Sri Lankan red chilli powder from Rich Grinding Mill, Negombo"
                    referrerPolicy="no-referrer"
                    onError={() => setFeatureImgError(true)}
                    className="max-h-[330px] sm:max-h-[370px] w-auto max-w-full object-contain rounded-md shadow-[0_22px_50px_rgba(0,0,0,0.8)]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2a0b0b] to-[#0A0A0A]">
                    <span className="font-display text-2xl font-bold text-white uppercase">
                      Chilli Powder
                    </span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent"
                  aria-hidden="true"
                />

                {/* Top pill badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0A0A0A]/85 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-white">
                    PACK STUDY / 001
                  </span>
                  <span className="rounded-full bg-[#D3FF33] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0A0A0A]">
                    9 PACKS
                  </span>
                </div>

                {/* Bottom caption overlay */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-white">
                    CHILLI POWDER — GROUND FINE
                  </p>
                  <p className="text-sm text-neutral-300 mt-1">
                    Sun-dried, milled this week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Collection Section (/ COLLECTION) */}
      <section id="collection" className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-3">
              / COLLECTION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[-0.01em] uppercase text-white">
              PACKS OF INTENTION.
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-400">
            9 PACKS / CURATED COLLECTION
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-white/10"
          role="tablist"
          aria-label="Filter spice packs by category"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full font-mono text-[11px] tracking-[0.16em] uppercase px-4 py-2 whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#D3FF33] text-[#0A0A0A] font-semibold'
                    : 'border border-white/15 text-neutral-300 hover:border-white/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              displayIndex={product.index}
              onEnquire={onEnquire}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
