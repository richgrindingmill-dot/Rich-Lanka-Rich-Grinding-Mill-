import { ArrowLeft, ArrowUpRight, Phone } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { BRAND, PRODUCTS, type Product } from '../data/siteData';

export interface ProductDetailPageProps {
  product: Product;
  onNavigate: (path: string) => void;
  onEnquire: (product: Product) => void;
}

export function ProductDetailPage({
  product,
  onNavigate,
  onEnquire,
}: ProductDetailPageProps) {
  // Prefer same-category related products first, then fill up to 3 from other real packs
  const relatedProducts = [
    ...PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category),
    ...PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 3);

  return (
    <div className="animate-page-in">
      {/* Breadcrumb bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-400">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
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
            <span className="text-neutral-600" aria-hidden="true">
              /
            </span>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="hover:text-white transition-colors"
            >
              Products
            </a>
            <span className="text-neutral-600" aria-hidden="true">
              /
            </span>
            <span className="text-[#D3FF33]" aria-current="page">
              {product.displayName}
            </span>
          </nav>

          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#D3FF33] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to all packs
          </a>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Pack Visual */}
            <div className="lg:col-span-6">
              <div className="group relative aspect-[4/3.6] sm:aspect-[4/3.3] rounded-2xl overflow-hidden border border-white/15 bg-[#111111]">
                <ProductVisual product={product} className="w-full h-full" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="rounded-full bg-[#0A0A0A]/85 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-white">
                    PACK {product.index} / {PRODUCTS.length}
                  </span>
                  <span className="rounded-full bg-[#D3FF33] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0A0A0A]">
                    {product.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6 flex flex-col">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
                / {product.category} — {product.packTag}
              </p>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[64px] leading-[0.94] tracking-[-0.02em] uppercase text-white mb-5">
                {product.name}
              </h1>

              <p className="text-lg sm:text-xl text-neutral-200 leading-relaxed mb-4">
                {product.description}
              </p>

              <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed mb-8">
                {product.detailNote}
              </p>

              {/* Real product specifications (no invented prices or weights) */}
              <dl className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden mb-8">
                <div className="bg-[#0E0E0E] p-4 sm:p-5">
                  <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                    CATEGORY
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold uppercase text-white">
                    {product.category}
                  </dd>
                </div>
                <div className="bg-[#0E0E0E] p-4 sm:p-5">
                  <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                    ORIGIN / STYLE
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold uppercase text-white">
                    {product.originNote}
                  </dd>
                </div>
                <div className="bg-[#0E0E0E] p-4 sm:p-5">
                  <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                    PREPARATION
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold uppercase text-white">
                    {product.grindNote}
                  </dd>
                </div>
                <div className="bg-[#0E0E0E] p-4 sm:p-5">
                  <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                    AVAILABILITY
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold uppercase text-[#D3FF33]">
                    {product.status}
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-neutral-400 leading-relaxed mb-7">
                Available for retail and wholesale enquiry from {BRAND.subName}, {BRAND.address}. Contact us for current availability and pack sizes.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onEnquire(product)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3.5 whitespace-nowrap hover:bg-[#e1ff66] transition-colors cursor-pointer"
                >
                  ENQUIRE ABOUT THIS PACK
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
                </button>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent text-white font-mono text-[11px] font-medium tracking-[0.16em] uppercase px-6 py-3.5 whitespace-nowrap hover:border-white hover:bg-white/5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mill Context / SEO Copy */}
      <section className="border-b border-white/10 bg-[#0D0D0D]/55">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase">
                / MILLED IN NEGOMBO
              </p>
            </div>
            <div className="md:col-span-8 space-y-4 text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-2xl">
              <p>
                Every pack of Rich Lanka {product.displayName} is prepared by {BRAND.subName} — a family-run Sri Lankan spice mill serving kitchens and shops from Meerigama Road, Mahahunupitiya, Negombo since 2007.
              </p>
              <p>
                We focus on aroma first, colour second, and zero shortcuts — roasting and milling spices in small batches alongside our core range of Sri Lankan curry powder, black pepper powder, turmeric powder, chilli powder, chilli pieces, goraka paste, Maldive fish sambol, and chilli paste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products (Internal linking for users & Google) */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D3FF33] uppercase mb-3">
              / MORE FROM THE MILL
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.01em] uppercase text-white">
              EXPLORE OTHER PACKS
            </h2>
          </div>

          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/products');
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-300 hover:text-[#D3FF33] transition-colors pb-1 border-b border-white/25 hover:border-[#D3FF33]"
          >
            VIEW ALL {PRODUCTS.length}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              displayIndex={item.index}
              onEnquire={onEnquire}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
