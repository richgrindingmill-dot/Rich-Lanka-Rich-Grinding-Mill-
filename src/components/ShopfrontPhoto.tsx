import { useState } from 'react';
import { IMAGES } from '../data/siteData';

export interface ShopfrontPhotoProps {
  className?: string;
  alt?: string;
}

/**
 * Displays the real Rich Grinding Mill storefront photograph on Meerigama Road,
 * Mahahunupitiya, Negombo with clean framing and a resilient fallback.
 */
export function ShopfrontPhoto({
  className = '',
  alt = 'The Rich Grinding Mill shopfront sign on Meerigama Road, Mahahunupitiya, Negombo',
}: ShopfrontPhotoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1f1b16] via-[#121212] to-[#0A0A0A] flex items-center justify-center ${className}`}
      >
        <div className="text-center px-6">
          <p className="font-mono text-[10px] tracking-[0.24em] text-[#D3FF33] uppercase mb-2">
            NEGOMBO · EST. 2007
          </p>
          <p className="font-display text-xl font-bold text-white tracking-tight">
            Rich Grinding Mill
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
      <img
        src={IMAGES.shopfront}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/45 via-transparent to-[#0A0A0A]/20"
        aria-hidden="true"
      />
    </div>
  );
}
