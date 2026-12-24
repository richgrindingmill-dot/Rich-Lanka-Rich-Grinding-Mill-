import { useState } from 'react';
import type { Product } from '../data/siteData';

export interface ProductVisualProps {
  product: Product;
  className?: string;
}

function SpiceMotif({ visualKey, color }: { visualKey: Product['visualKey']; color: string }) {
  switch (visualKey) {
    case 'chilli-pieces':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M18 28c14-12 24-6 34-16 8 8 18 2 28 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="18" r="2.2" fill="#FDE68A" />
          <circle cx="52" cy="24" r="1.8" fill="#FDE68A" />
          <circle cx="72" cy="16" r="2.4" fill="#FDE68A" />
          <circle cx="88" cy="26" r="1.9" fill="#DC2626" />
          <path d="M40 30l8-6 6 5" fill={color} fillOpacity="0.65" />
          <path d="M62 28l7-7 8 4" fill={color} fillOpacity="0.55" />
        </svg>
      );
    case 'roasted-chilli':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M22 28C38 14 58 10 82 22c6 3 12 2 18-3" stroke="#991B1B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M38 12c0-4 3-6 7-7" stroke="#A3A3A3" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M64 13c2-4 5-6 9-6" stroke="#A3A3A3" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="34" cy="30" r="2" fill="#7F1D1D" />
          <circle cx="56" cy="31" r="1.6" fill="#991B1B" />
          <circle cx="76" cy="29" r="2.1" fill="#7F1D1D" />
        </svg>
      );
    case 'curry-powder':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M20 26c18-16 42-16 60-6" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="42" cy="18" rx="9" ry="4" transform="rotate(-20 42 18)" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
          <ellipse cx="64" cy="16" rx="9" ry="4" transform="rotate(15 64 16)" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
          <ellipse cx="84" cy="23" rx="8" ry="3.5" transform="rotate(-12 84 23)" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'pepper-powder':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <circle cx="30" cy="24" r="5" fill="#262626" stroke="#A3A3A3" strokeWidth="1.3" />
          <circle cx="46" cy="17" r="4.5" fill="#171717" stroke="#737373" strokeWidth="1.2" />
          <circle cx="62" cy="25" r="5.5" fill="#262626" stroke="#D4D4D4" strokeWidth="1.3" />
          <circle cx="79" cy="18" r="4" fill="#171717" stroke="#A3A3A3" strokeWidth="1.2" />
          <circle cx="92" cy="26" r="3.5" fill="#262626" stroke="#737373" strokeWidth="1.2" />
        </svg>
      );
    case 'turmeric-powder':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M24 22c14-7 30 7 46-2 10-5 20-2 26 4" stroke="#F59E0B" strokeWidth="5.5" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M24 22c14-7 30 7 46-2 10-5 20-2 26 4" stroke="#FCD34D" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5" />
          <circle cx="46" cy="31" r="1.8" fill="#F59E0B" />
          <circle cx="72" cy="31" r="1.5" fill="#D97706" />
        </svg>
      );
    case 'goraka-paste':
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M36 27c0-10 8-16 14-16s14 6 14 16H36Z" fill="#44403C" stroke="#A8A29E" strokeWidth="1.3" />
          <path d="M56 27c0-9 7-14 13-14s13 5 13 14H56Z" fill="#292524" stroke="#D6D3D1" strokeWidth="1.2" />
          <path d="M44 12v15M50 11v16M56 12v15" stroke="#1C1917" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 40" className="w-24 h-8 opacity-90" fill="none" aria-hidden="true">
          <path d="M26 26c16-10 34 8 52-4 8-5 14-4 18 0" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="42" cy="14" rx="5" ry="3" fill="#FEF3C7" fillOpacity="0.45" stroke="#FDE68A" strokeWidth="1" />
          <circle cx="74" cy="29" r="2" fill="#DC2626" />
          <circle cx="88" cy="15" r="1.8" fill="#EF4444" />
        </svg>
      );
  }
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    if (product.isLabelArt) {
      return (
        <div
          className={`relative overflow-hidden bg-[#0E0E0E] flex items-center justify-center p-3.5 ${className}`}
          style={{
            backgroundImage: `radial-gradient(circle at 50% 55%, ${product.accentHex}30 0%, rgba(16,16,16,0.96) 62%, #0A0A0A 100%)`,
          }}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-auto max-w-full object-contain rounded-[4px] shadow-[0_16px_38px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden bg-[#0E0E0E] ${className}`}>
        <img
          src={product.image}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/65 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0E0E0E] flex items-center justify-center p-6 ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 62%, ${product.accentHex}38 0%, rgba(18,18,18,0.95) 56%, #0A0A0A 100%)`,
      }}
    >
      {/* Subtle stone surface line */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 via-black/35 to-transparent border-t border-white/[0.04]"
        aria-hidden="true"
      />

      {/* Matte charcoal stand-up pouch silhouette matching the generated studio series */}
      <div className="relative z-10 w-[56%] max-w-[190px] aspect-[3/3.7] rounded-[6px] border border-white/15 bg-gradient-to-br from-[#232323] via-[#141414] to-[#0c0c0c] shadow-[0_24px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between px-4 py-4 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Top pouch heat-seal zip line */}
        <div className="space-y-1.5">
          <div className="h-[1px] w-full bg-white/15" />
          <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.2em] text-neutral-400">
            <span>RGM</span>
            <span className="tabular-nums">NO.{product.index}</span>
          </div>
        </div>

        {/* Center foil-stamped label */}
        <div className="text-center space-y-2.5 my-auto">
          <div
            className="mx-auto w-7 h-[1px]"
            style={{ backgroundColor: '#D6B97B' }}
            aria-hidden="true"
          />
          <p className="font-display text-[13px] sm:text-[14px] font-bold tracking-[0.06em] uppercase leading-[1.15] text-[#E6CFA0]">
            {product.name}
          </p>
          <p className="font-mono text-[8px] tracking-[0.2em] uppercase text-neutral-400">
            {product.packTag}
          </p>
          <div className="pt-1 flex justify-center">
            <SpiceMotif visualKey={product.visualKey} color={product.accentHex} />
          </div>
        </div>

        {/* Bottom pouch metadata */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[8px] tracking-[0.16em] uppercase text-neutral-400">
          <span>{product.originNote}</span>
          <span>NEGOMBO</span>
        </div>
      </div>

      {/* Spice pigment floor reflection glow */}
      <div
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-36 h-6 rounded-full blur-xl opacity-55"
        style={{ backgroundColor: product.accentHex }}
        aria-hidden="true"
      />
    </div>
  );
}
