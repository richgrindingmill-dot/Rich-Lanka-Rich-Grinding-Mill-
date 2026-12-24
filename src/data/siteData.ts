export const BRAND = {
  name: 'Rich Lanka',
  subName: 'Rich Grinding Mill',
  short: 'RGM',
  est: 'EST. 2007',
  address: '301/1, Meerigama Road, Mahahunupitiya, Negombo',
  phoneDisplay: '077 989 7257',
  phoneHref: 'tel:0779897257',
  email: 'richgrindingmill@gmail.com',
  emailHref: 'mailto:richgrindingmill@gmail.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rich+Grinding+Mill+Meerigama+Road+Mahahunupitiya+Negombo',
  businessType: 'WHOLESALE & RETAIL — SRI LANKA',
  footerCopy:
    'A family-run spice mill in Negombo, Sri Lanka. Ground to order since 2007 — aroma first, colour second, never a shortcut.',
};

const BASE_URL = import.meta.env.BASE_URL || '/';

export function withBase(assetPath: string): string {
  if (!assetPath || /^https?:\/\//i.test(assetPath)) return assetPath;
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${cleanBase}${cleanPath}`;
}

export const IMAGES = {
  crest: withBase('/assets/aistudio/WhatsApp_Image_2026-12-20_at_20.20.11_9e375ce1.jpeg'),
  shopfront: withBase('/assets/aistudio/30511b9733b597a75686b248c05a59bf_mill-storefront_595538de.jpeg'),
  darkSpices: withBase('/src/assets/images/hero_dark_spices_1798096315909.jpg'),
  chilliPieces: withBase('/assets/aistudio/2_ce54b316.jpeg'),
  chilliPowder: withBase('/assets/aistudio/htg_50d75c3a.jpeg'),
  chilliPowderStudio: withBase('/src/assets/images/pack_chilli_powder_1798096315081.jpg'),
  roastedChilli: withBase('/assets/aistudio/222_ffbd79da.jpeg'),
  curryPowder: withBase('/assets/aistudio/6_05bf8bba.jpeg'),
  roastedCurry: withBase('/src/assets/images/pack_roasted_curry_1798096316317.jpg'),
  pepperPowder: withBase('/assets/aistudio/4_b2066e02.jpeg'),
  turmericPowder: withBase('/assets/aistudio/WhatsApp_Image_2026-12-19_at_17.40.44_73100095.jpeg'),
  gorakaPaste: withBase('/assets/aistudio/5555_331b1a5a.jpeg'),
  maldiveSambol: withBase('/assets/aistudio/55_1d8dc62a.jpeg'),
  chilliPaste: withBase('/assets/aistudio/5_f64aa8ea.jpeg'),
};

export const MILL_FILM_URL = withBase('/assets/aistudio/Video_under_50_MB_180f2c4a.mp4');

export type ProductCategory = 'CHILLI' | 'BLENDS' | 'SINGLE SPICES' | 'PASTES';

export const PRODUCT_CATEGORIES: Array<'ALL PACKS' | ProductCategory> = [
  'ALL PACKS',
  'CHILLI',
  'BLENDS',
  'SINGLE SPICES',
  'PASTES',
];

export type PackVisualKey =
  | 'chilli-pieces'
  | 'chilli-powder'
  | 'roasted-chilli'
  | 'curry-powder'
  | 'roasted-curry'
  | 'pepper-powder'
  | 'turmeric-powder'
  | 'goraka-paste'
  | 'maldive-sambol'
  | 'chilli-paste';

export interface Product {
  id: string;
  slug: string;
  index: string;
  featuredIndex?: string;
  category: ProductCategory;
  name: string;
  displayName: string;
  description: string;
  detailNote: string;
  status: string;
  image?: string;
  imageAlt: string;
  isLabelArt?: boolean;
  visualKey: PackVisualKey;
  packTag: string;
  accentHex: string;
  originNote: string;
  grindNote: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  featured?: boolean;
}

export const SITE_URL = 'https://rich-lanka-rich-grinding-mill.ai.studio';

export const PRODUCTS: Product[] = [
  {
    id: 'chilli-pieces',
    slug: 'chilli-pieces',
    index: '01',
    category: 'CHILLI',
    name: 'CHILLI PIECES',
    displayName: 'Chilli Pieces',
    description:
      'Hand-broken dried chillies, seeds and all — rough-cut for tempering and frying.',
    detailNote:
      'Prepared from dried Sri Lankan red chillies and broken coarse with seeds intact for tempering, stir-fries, and everyday home or commercial kitchens.',
    status: 'IN MILL',
    image: IMAGES.chilliPieces,
    imageAlt:
      'Rich Lanka Chilli Pieces pack label showing rough-cut dried Sri Lankan red chilli flakes in a wooden bowl with whole red chillies',
    isLabelArt: true,
    visualKey: 'chilli-pieces',
    packTag: 'COARSE FLAKE',
    accentHex: '#B91C1C',
    originNote: 'Dry Zone',
    grindNote: 'Rough-cut',
    seoTitle: 'Chilli Pieces — Coarse Sri Lankan Chilli Flakes | Rich Lanka',
    seoDescription:
      'Hand-broken dried red chilli pieces from Rich Grinding Mill, Negombo. Rough-cut Sri Lankan chilli flakes with seeds for tempering and frying. Enquire now.',
    keywords: [
      'Sri Lankan chilli pieces',
      'crushed red chilli flakes Sri Lanka',
      'dried chilli flakes Negombo',
      'Rich Lanka spices',
    ],
  },
  {
    id: 'chilli-powder',
    slug: 'chilli-powder',
    index: '02',
    featuredIndex: '01',
    category: 'CHILLI',
    name: 'CHILLI POWDER',
    displayName: 'Chilli Powder',
    description:
      'Sun-dried red chillies ground fine. Bright colour, honest heat — the everyday measure.',
    detailNote:
      'Milled to order from sun-dried red chillies at our Negombo grinding mill. Fine texture suited for daily Sri Lankan curries, sambols, and marinades.',
    status: 'IN MILL',
    image: IMAGES.chilliPowder,
    imageAlt:
      'Rich Lanka Chilli Powder pack label featuring finely ground bright red Sri Lankan chilli powder made by Rich Grinding Mill',
    isLabelArt: true,
    visualKey: 'chilli-powder',
    packTag: 'GROUND FINE',
    accentHex: '#DC2626',
    originNote: 'Dry Zone',
    grindNote: 'Fine mill',
    seoTitle: 'Chilli Powder — Fresh Ground Sri Lankan Spice | Rich Lanka',
    seoDescription:
      'Freshly milled Sri Lankan chilli powder from sun-dried red chillies. Ground to order at Rich Grinding Mill in Negombo for honest heat and colour.',
    keywords: [
      'Sri Lankan chilli powder',
      'fresh ground chilli powder',
      'red chilli powder Negombo',
      'pure chilli powder Sri Lanka',
    ],
    featured: true,
  },
  {
    id: 'roasted-chilli-powder',
    slug: 'roasted-chilli-powder',
    index: '03',
    category: 'CHILLI',
    name: 'ROASTED CHILLI POWDER',
    displayName: 'Roasted Chilli Powder',
    description:
      'Chillies roasted dark before grinding. Deeper, smokier warmth for curries and devilled dishes.',
    detailNote:
      'Dried red chillies are roasted dark in small batches before fine milling, giving richer aroma and smoky warmth suited to Sri Lankan meat curries and devilled dishes.',
    status: 'IN MILL',
    image: IMAGES.roastedChilli,
    imageAlt:
      'Rich Lanka Roasted Chilli Powder pack label showing dark roasted Sri Lankan red chilli powder in a wooden bowl with roasted chillies',
    isLabelArt: true,
    visualKey: 'roasted-chilli',
    packTag: 'DARK ROAST',
    accentHex: '#7F1D1D',
    originNote: 'Dry Zone',
    grindNote: 'Dark roast',
    seoTitle: 'Roasted Chilli Powder — Dark Roast Spice | Rich Lanka',
    seoDescription:
      'Dark-roasted Sri Lankan chilli powder ground fresh at Rich Grinding Mill, Negombo. Smoky warmth for curries and devilled dishes. Contact the mill to enquire.',
    keywords: [
      'roasted chilli powder Sri Lanka',
      'dark roast chilli powder',
      'Sri Lankan spices Negombo',
      'devilled dish chilli powder',
    ],
  },
  {
    id: 'curry-powder',
    slug: 'curry-powder',
    index: '04',
    featuredIndex: '02',
    category: 'BLENDS',
    name: 'CURRY POWDER',
    displayName: 'Curry Powder',
    description:
      'Lightly spiced and unroasted — a round, fragrant base for fish, chicken and vegetables.',
    detailNote:
      'Our house unroasted Sri Lankan curry powder blend, freshly milled in Negombo for fragrant everyday fish, chicken, and vegetable curries alongside traditional warm spices shown on the pack such as cinnamon, cardamom, peppercorns, star anise, and dried chilli.',
    status: 'IN MILL',
    image: IMAGES.curryPowder,
    imageAlt:
      'Rich Lanka Curry Powder pack label featuring unroasted Sri Lankan curry powder surrounded by cinnamon sticks, star anise, cardamom, black peppercorns, and red chillies',
    isLabelArt: true,
    visualKey: 'curry-powder',
    packTag: 'UNROASTED BLEND',
    accentHex: '#16A34A',
    originNote: 'House Blend',
    grindNote: 'Aromatic fine',
    seoTitle: 'Curry Powder — Sri Lankan Unroasted Blend | Rich Lanka',
    seoDescription:
      'Authentic unroasted Sri Lankan curry powder milled fresh by Rich Grinding Mill, Negombo. Aromatic everyday house blend for fish, chicken, and vegetable curries.',
    keywords: [
      'Sri Lankan curry powder',
      'unroasted curry powder',
      'Ceylon cinnamon curry blend',
      'fresh ground curry powder Negombo',
    ],
    featured: true,
  },
  {
    id: 'pepper-powder',
    slug: 'pepper-powder',
    index: '05',
    category: 'SINGLE SPICES',
    name: 'PEPPER POWDER',
    displayName: 'Pepper Powder',
    description:
      'Sun-dried peppercorns milled fresh. Sharp, resinous heat that finishes soups and gravies.',
    detailNote:
      'Single-origin Sri Lankan black peppercorns milled fresh to order at our Negombo mill, delivering sharp aromatic heat for soups, curries, stir-fries, and gravies.',
    status: 'IN MILL',
    image: IMAGES.pepperPowder,
    imageAlt:
      'Rich Lanka Pepper Powder pack label showing freshly ground Sri Lankan black pepper powder in a wooden bowl with whole black peppercorns',
    isLabelArt: true,
    visualKey: 'pepper-powder',
    packTag: 'BLACK PEPPER',
    accentHex: '#7E22CE',
    originNote: 'Wet Zone',
    grindNote: 'Cracked fine',
    seoTitle: 'Black Pepper Powder — Fresh Sri Lankan Spice | Rich Lanka',
    seoDescription:
      'Sun-dried Sri Lankan black peppercorns ground fresh at Rich Grinding Mill, Negombo. Sharp, aromatic black pepper powder for soups, gravies, and daily cooking.',
    keywords: [
      'Sri Lankan black pepper powder',
      'pure black pepper Sri Lanka',
      'fresh ground pepper Negombo',
      'wet zone black pepper',
    ],
  },
  {
    id: 'turmeric-powder',
    slug: 'turmeric-powder',
    index: '06',
    category: 'SINGLE SPICES',
    name: 'TURMERIC POWDER',
    displayName: 'Turmeric Powder',
    description:
      'Earthy, gold-flecked root ground fine — the colour and warmth at the base of most cooking.',
    detailNote:
      'Pure dried turmeric root milled fine in small batches at Rich Grinding Mill, Negombo. Natural golden colour and earthy aroma with no fillers added.',
    status: 'IN MILL',
    image: IMAGES.turmericPowder,
    imageAlt:
      'Rich Lanka Turmeric Powder pack label showcasing finely ground golden Sri Lankan turmeric root powder made by Rich Grinding Mill',
    isLabelArt: true,
    visualKey: 'turmeric-powder',
    packTag: 'GOLDEN ROOT',
    accentHex: '#EAB308',
    originNote: 'Island Root',
    grindNote: 'Fine mill',
    seoTitle: 'Turmeric Powder — Pure Sri Lankan Root | Rich Lanka',
    seoDescription:
      'Pure ground Sri Lankan turmeric powder with natural colour and earthy warmth. Milled fresh with zero fillers at Rich Grinding Mill in Negombo.',
    keywords: [
      'Sri Lankan turmeric powder',
      'pure turmeric powder',
      'ground turmeric Negombo',
      'natural turmeric Sri Lanka',
    ],
  },
  {
    id: 'goraka-paste',
    slug: 'goraka-paste',
    index: '07',
    category: 'PASTES',
    name: 'GORAKA PASTE',
    displayName: 'Goraka Paste',
    description:
      'Goraka soaked and ground to a paste — the sour, fruity backbone of a fish curry.',
    detailNote:
      'Traditional low-country goraka carefully soaked and ground into a ready-to-use sour cooking paste for authentic Sri Lankan fish curries and ambul thiyal.',
    status: 'IN MILL',
    image: IMAGES.gorakaPaste,
    imageAlt:
      'Rich Lanka Goraka Paste pack label featuring Sri Lankan goraka paste prepared for traditional fish curry cooking',
    isLabelArt: true,
    visualKey: 'goraka-paste',
    packTag: 'WET PASTE',
    accentHex: '#15803D',
    originNote: 'Low Country',
    grindNote: 'Soaked & stone',
    seoTitle: 'Goraka Paste — Traditional Sri Lankan Paste | Rich Lanka',
    seoDescription:
      'Soaked and ground Sri Lankan goraka paste for authentic fish curries. Prepared fresh by Rich Grinding Mill, Negombo. Enquire for retail or wholesale orders.',
    keywords: [
      'goraka paste Sri Lanka',
      'Sri Lankan fish curry paste',
      'garcinia paste Negombo',
      'Rich Lanka pastes',
    ],
  },
  {
    id: 'maldive-fish-sambol',
    slug: 'maldive-fish-sambol',
    index: '08',
    featuredIndex: '03',
    category: 'PASTES',
    name: 'MALDIVE FISH SAMBOL',
    displayName: 'Maldive Fish Sambol',
    description:
      'Crisp Maldive fish tossed with chilli, onion and lime. Ready to eat, straight from the pack.',
    detailNote:
      'Hand-tossed coastal preparation combining crisp Maldive fish with chilli, onion, and lime. Ready to serve straight from the pack alongside rice, string hoppers, or bread.',
    status: 'IN MILL',
    image: IMAGES.maldiveSambol,
    imageAlt:
      'Rich Lanka Maldive Fish Sambol pack label showing a plate of crisp Sri Lankan Maldive fish sambol garnished with fresh curry leaves',
    isLabelArt: true,
    visualKey: 'maldive-sambol',
    packTag: 'READY TO EAT',
    accentHex: '#991B1B',
    originNote: 'Coastal Prep',
    grindNote: 'Hand tossed',
    seoTitle: 'Maldive Fish Sambol — Ready to Eat | Rich Lanka',
    seoDescription:
      'Crisp Maldive fish sambol tossed with chilli, onion, and lime. Ready to eat coastal Sri Lankan favourite from Rich Grinding Mill, Negombo.',
    keywords: [
      'Maldive fish sambol',
      'Sri Lankan sambol Negombo',
      'ready to eat sambol',
      'Rich Lanka spices',
    ],
    featured: true,
  },
  {
    id: 'chilli-paste',
    slug: 'chilli-paste',
    index: '09',
    category: 'PASTES',
    name: 'CHILLI PASTE',
    displayName: 'Chilli Paste',
    description:
      'Whole chillies, garlic and vinegar ground coarse. A spoonful lifts rice, bread and curries.',
    detailNote:
      'House-prepared coarse chilli paste made from whole chillies, garlic, and vinegar — ready to lift rice, fried rice, noodles, bread, and everyday Sri Lankan curries.',
    status: 'IN MILL',
    image: IMAGES.chilliPaste,
    imageAlt:
      'Rich Lanka Chilli Paste pack label depicting a jar of coarse red Sri Lankan chilli paste surrounded by fresh red chillies',
    isLabelArt: true,
    visualKey: 'chilli-paste',
    packTag: 'COARSE PASTE',
    accentHex: '#DC2626',
    originNote: 'House Jar',
    grindNote: 'Garlic & vinegar',
    seoTitle: 'Chilli Paste — Sri Lankan House Recipe | Rich Lanka',
    seoDescription:
      'Whole chillies, garlic, and vinegar ground coarse at Rich Grinding Mill, Negombo. Flavourful Sri Lankan chilli paste for rice, bread, and curries.',
    keywords: [
      'Sri Lankan chilli paste',
      'homemade chilli paste Negombo',
      'garlic chilli paste Sri Lanka',
      'Rich Lanka spices',
    ],
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const PRINCIPLES = [
  {
    index: '01',
    title: 'GRIND FRESH',
    body: 'Every spice is milled to order in small batches. Nothing sits on a shelf waiting for a season to pass.',
  },
  {
    index: '02',
    title: 'AROMA FIRST',
    body: 'We toast and roast for smell before colour. If it doesn’t perfume the room, it doesn’t leave the mill.',
  },
  {
    index: '03',
    title: 'HONEST SOURCING',
    body: 'Chillies from the dry zone, pepper from the wet zone, goraka from the low country. Named origins, no fillers.',
  },
  {
    index: '04',
    title: 'PACKED BY HAND',
    body: 'Weighed, sealed and labelled by hand the same week it is ground — by the people who ground it.',
  },
];

export const MILL_STATS = [
  { value: '19', label: 'YEARS AT THE MILL' },
  { value: '9', label: 'SIGNATURE PACKS' },
  { value: '100%', label: 'GROUND TO ORDER' },
  { value: '0', label: 'FILLERS ADDED' },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'SOURCE',
    body: 'Whole chillies, peppercorns, turmeric root and goraka bought by the sack from growers we know.',
  },
  {
    index: '02',
    title: 'ROAST',
    body: 'Small batches toasted on the pan until the aroma turns — the step that decides the final flavour.',
  },
  {
    index: '03',
    title: 'GRIND',
    body: 'Milled coarse for tempering or fine for powders, in the batch size your kitchen actually needs.',
  },
  {
    index: '04',
    title: 'PACK',
    body: 'Weighed and sealed by hand the same week, labelled with the grind date before it reaches the shelf.',
  },
];

export const CONTACT_SUBJECTS = [
  'General enquiry',
  'Wholesale',
  'Product question',
  'Other',
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];
