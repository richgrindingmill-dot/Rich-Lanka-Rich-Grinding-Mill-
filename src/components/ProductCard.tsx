import { ArrowUpRight } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { Product } from '../data/siteData';
import { ProductVisual } from './ProductVisual';

export interface ProductCardProps {
  product: Product;
  displayIndex: string;
  onEnquire: (product: Product) => void;
  onNavigate?: (path: string) => void;
}

export function ProductCard({
  product,
  displayIndex,
  onEnquire,
  onNavigate,
}: ProductCardProps) {
  const productPath = `/products/${product.slug}`;

  const handleProductClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(productPath);
    }
  };

  return (
    <article className="group flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#111111] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25">
      {/* Media frame */}
      <a
        href={productPath}
        onClick={handleProductClick}
        aria-label={`View ${product.displayName} details`}
        className="relative aspect-[4/3.6] w-full overflow-hidden border-b border-white/10 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3FF33]"
      >
        <ProductVisual product={product} className="w-full h-full" />
      </a>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Category & numeric index metadata (unboxed) */}
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-3">
          <span>{product.category}</span>
          <span className="tabular-nums text-neutral-500">{displayIndex}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-[18px] font-bold tracking-[-0.025em] text-white uppercase leading-snug mb-2.5">
          <a
            href={productPath}
            onClick={handleProductClick}
            className="hover:text-[#D3FF33] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {product.name}
          </a>
        </h3>

        {/* Description */}
        <p className="text-sm text-neutral-400 leading-relaxed mb-6 flex-1">
          {product.description}
        </p>

        {/* Bottom row: view & enquire links */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 font-mono text-[10px] tracking-[0.2em] uppercase">
          <a
            href={productPath}
            onClick={handleProductClick}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            VIEW PACK
          </a>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex items-center gap-1 text-[#D3FF33] hover:text-white transition-colors cursor-pointer"
          >
            ENQUIRE
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
