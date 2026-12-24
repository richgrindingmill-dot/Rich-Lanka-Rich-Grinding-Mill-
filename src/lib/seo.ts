import { BRAND, IMAGES, PRODUCTS, type Product } from '../data/siteData';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'product';
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return origin ? `${origin}${normalized}` : normalized;
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attrName}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

function upsertJsonLd(payload: Record<string, unknown> | Array<Record<string, unknown>>): void {
  const id = 'rgm-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function buildLocalBusinessSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: `${BRAND.name} — ${BRAND.subName}`,
    alternateName: BRAND.subName,
    description:
      'Family-run Sri Lankan spice grinding mill in Negombo offering freshly milled chilli powder, curry powder, black pepper powder, turmeric powder, chilli pieces, goraka paste, Maldive fish sambol, and chilli paste.',
    url: toAbsoluteUrl('/', origin),
    logo: toAbsoluteUrl(IMAGES.crest, origin),
    image: toAbsoluteUrl(IMAGES.shopfront, origin),
    telephone: '+94779897257',
    email: BRAND.email,
    foundingDate: '2007',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '301/1, Meerigama Road, Mahahunupitiya',
      addressLocality: 'Negombo',
      addressCountry: 'LK',
    },
    hasMap: BRAND.mapsUrl,
    sameAs: [BRAND.mapsUrl],
  };
}

export function buildProductSchema(
  product: Product,
  origin: string
): Array<Record<string, unknown>> {
  const productUrl = toAbsoluteUrl(`/products/${product.slug}`, origin);
  const imageUrl = product.image
    ? toAbsoluteUrl(product.image, origin)
    : toAbsoluteUrl(IMAGES.shopfront, origin);

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.displayName} — ${BRAND.name}`,
    description: `${product.description} ${product.detailNote}`,
    category: `Sri Lankan Spices > ${product.category}`,
    image: [imageUrl],
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: BRAND.name,
    },
    manufacturer: {
      '@type': 'Organization',
      name: BRAND.subName,
      url: toAbsoluteUrl('/', origin),
      address: {
        '@type': 'PostalAddress',
        streetAddress: '301/1, Meerigama Road, Mahahunupitiya',
        addressLocality: 'Negombo',
        addressCountry: 'LK',
      },
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'Sri Lanka',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Origin',
        value: product.originNote,
      },
      {
        '@type': 'PropertyValue',
        name: 'Preparation',
        value: product.grindNote,
      },
      {
        '@type': 'PropertyValue',
        name: 'Pack Style',
        value: product.packTag,
      },
    ],
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: toAbsoluteUrl('/', origin),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: toAbsoluteUrl('/products', origin),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.displayName,
        item: productUrl,
      },
    ],
  };

  return [productSchema, breadcrumbSchema];
}

export function buildProductsCollectionSchema(origin: string): Array<Record<string, unknown>> {
  const itemList: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Rich Lanka Sri Lankan Spice Collection',
    description:
      'All 9 freshly milled Sri Lankan spice packs and pastes from Rich Grinding Mill, Negombo.',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: product.displayName,
      url: toAbsoluteUrl(`/products/${product.slug}`, origin),
    })),
  };

  const breadcrumb: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: toAbsoluteUrl('/', origin),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: toAbsoluteUrl('/products', origin),
      },
    ],
  };

  return [itemList, breadcrumb];
}

function buildSimpleBreadcrumb(
  origin: string,
  pageName: string,
  path: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: toAbsoluteUrl('/', origin),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: toAbsoluteUrl(path, origin),
      },
    ],
  };
}

export function getSeoForPath(pathname: string, product?: Product): SeoConfig {
  const origin = getOrigin();

  if (product) {
    return {
      title: product.seoTitle,
      description: product.seoDescription,
      canonicalPath: `/products/${product.slug}`,
      ogType: 'product',
      ogImage: product.image ?? IMAGES.shopfront,
      ogImageAlt: product.imageAlt,
      keywords: [
        ...product.keywords,
        'Sri Lankan spices',
        'Rich Grinding Mill',
        'Negombo spice mill',
      ],
      jsonLd: buildProductSchema(product, origin),
    };
  }

  switch (pathname) {
    case '/products':
      return {
        title: 'Sri Lankan Spices & Pastes — Rich Grinding Mill | Rich Lanka',
        description:
          'Browse 9 freshly milled Sri Lankan spice packs: chilli powder, curry powder, black pepper, turmeric, chilli pieces, goraka paste, and sambol.',
        canonicalPath: '/products',
        ogType: 'website',
        ogImage: IMAGES.chilliPowder,
        ogImageAlt:
          'Rich Lanka Sri Lankan spice collection featuring chilli powder, curry powder, black pepper, and turmeric',
        keywords: [
          'Sri Lankan spices',
          'curry powder',
          'black pepper powder',
          'turmeric powder',
          'chilli powder',
          'goraka paste',
          'Rich Grinding Mill Negombo',
        ],
        jsonLd: buildProductsCollectionSchema(origin),
      };

    case '/about':
      return {
        title: 'About Rich Grinding Mill — Negombo Spice Mill Since 2007',
        description:
          'Learn how Rich Lanka grinds Sri Lankan spices to order in Negombo since 2007 — whole spice sourcing, small-batch roasting, milling, and hand packing.',
        canonicalPath: '/about',
        ogType: 'website',
        ogImage: IMAGES.shopfront,
        ogImageAlt:
          'The Rich Grinding Mill shopfront sign on Meerigama Road, Mahahunupitiya, Negombo',
        keywords: [
          'Rich Grinding Mill history',
          'Negombo spice mill',
          'family-run Sri Lankan spice mill',
          'fresh ground spices Sri Lanka',
        ],
        jsonLd: [
          buildLocalBusinessSchema(origin),
          buildSimpleBreadcrumb(origin, 'About Us', '/about'),
        ],
      };

    case '/contact':
      return {
        title: 'Contact Rich Grinding Mill — Wholesale & Retail Spices',
        description:
          'Enquire about Sri Lankan spice packs or wholesale orders at Rich Grinding Mill, 301/1 Meerigama Road, Negombo. Call 077 989 7257 or send a message.',
        canonicalPath: '/contact',
        ogType: 'website',
        ogImage: IMAGES.shopfront,
        ogImageAlt:
          'Rich Grinding Mill location at 301/1 Meerigama Road, Mahahunupitiya, Negombo',
        keywords: [
          'contact Rich Grinding Mill',
          'wholesale spices Negombo',
          'Sri Lankan spice supplier',
          'Meerigama Road spice shop',
        ],
        jsonLd: [
          buildLocalBusinessSchema(origin),
          buildSimpleBreadcrumb(origin, 'Contact', '/contact'),
        ],
      };

    default:
      return {
        title: 'Rich Lanka — Sri Lankan Spice Mill in Negombo Since 2007',
        description:
          'Family-run Sri Lankan spice mill in Negombo grinding curry powder, black pepper, turmeric, chilli powder, and pastes fresh to order since 2007.',
        canonicalPath: '/',
        ogType: 'website',
        ogImage: IMAGES.shopfront,
        ogImageAlt:
          'Rich Grinding Mill storefront in Mahahunupitiya, Negombo, Sri Lanka',
        keywords: [
          'Sri Lankan spices',
          'Rich Grinding Mill',
          'Rich Lanka',
          'curry powder',
          'black pepper',
          'turmeric',
          'chilli powder',
          'Ceylon cinnamon curry blend',
          'Negombo spice mill',
        ],
        jsonLd: buildLocalBusinessSchema(origin),
      };
  }
}

export function applySeoMeta(config: SeoConfig): void {
  const origin = getOrigin();
  const canonicalUrl = toAbsoluteUrl(config.canonicalPath, origin);
  const imageUrl = config.ogImage
    ? toAbsoluteUrl(config.ogImage, origin)
    : toAbsoluteUrl(IMAGES.shopfront, origin);

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', 'index, follow');

  if (config.keywords && config.keywords.length > 0) {
    upsertMeta('name', 'keywords', config.keywords.join(', '));
  }

  upsertLink('canonical', canonicalUrl);

  upsertMeta('property', 'og:type', config.ogType ?? 'website');
  upsertMeta('property', 'og:site_name', `${BRAND.name} (${BRAND.subName})`);
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', imageUrl);
  if (config.ogImageAlt) {
    upsertMeta('property', 'og:image:alt', config.ogImageAlt);
  }

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', imageUrl);
  if (config.ogImageAlt) {
    upsertMeta('name', 'twitter:image:alt', config.ogImageAlt);
  }

  if (config.jsonLd) {
    upsertJsonLd(config.jsonLd);
  }
}
