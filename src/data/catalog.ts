import type { CategorySummary, ComingSoonProduct, Product } from '../types/store';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_makhmaali_lifestyle_1796906472718.jpg';
export const BRAND_LOGO_IMAGE = '/assets/aistudio/logo_595461ad.png';
export const WINTER_EDITORIAL_IMAGE =
  '/src/assets/images/winter_beanie_mask_editorial_1796907661163.jpg';
export const WINTER_STUDIO_IMAGE =
  '/src/assets/images/winter_beanie_mask_studio_1796907660300.jpg';

export const CATEGORIES: CategorySummary[] = [
  {
    id: 'organic-wellness',
    name: 'Organic & Wellness',
    subtitle: 'Wild herbs & natural daily wellness',
    image: '/assets/aistudio/shilajit_e5f6b3b8.jpeg',
    status: 'active',
    itemCountLabel: 'Shop Collection',
  },
  {
    id: 'winter-collection',
    name: 'Winter Collection',
    subtitle: 'Thermal knits & seasonal wear',
    image: WINTER_EDITORIAL_IMAGE,
    status: 'active',
    itemCountLabel: 'Shop Collection',
  },
  {
    id: 'makeup-beauty',
    name: 'Makeup & Beauty',
    subtitle: 'Skincare & everyday beauty',
    image: '/src/assets/images/coming_soon_makeup_beauty_1796906475332.jpg',
    status: 'coming-soon',
    itemCountLabel: 'Coming Soon',
  },
  {
    id: 'kitchen-home',
    name: 'Kitchen & Home',
    subtitle: 'Teaware & modern home essentials',
    image: '/src/assets/images/coming_soon_kitchen_home_1796906474198.jpg',
    status: 'coming-soon',
    itemCountLabel: 'Coming Soon',
  },
];

export const ACTIVE_PRODUCTS: Product[] = [
  {
    id: 'tumuro-wild-thyme',
    slug: 'tumuro-wild-thyme',
    name: 'TUMURO (Wild Thyme)',
    tagline: 'Brewed by Nature, Made for You',
    categoryId: 'organic-wellness',
    categoryLabel: 'Organic & Wellness',
    badgeText: '20% Off',
    verifiedLabel: '100% Natural Herb',
    shortDescription:
      'Handpicked from mountain peaks above 10,000 ft, Tumuro is a naturally caffeine-free wild thyme herbal tea.',
    highlights: [
      'Handpicked from high-altitude mountain valleys above 10,000 ft',
      '100% organic, natural, and caffeine-free loose leaf tea',
      'Rich in antioxidants and aromatic wild thyme botanicals',
      'Clean herbal cup for morning, evening, or seasonal comfort',
    ],
    benefits: [
      'Supports natural immunity and everyday vitality',
      'Soothing comfort for throat irritation and seasonal chills',
      'Gentle digestive comfort after meals',
      'Calming caffeine-free ritual to unwind daily',
    ],
    usageGuideTitle: 'How to Prepare Tumuro Herbal Tea',
    usageGuideText:
      'Works smoothly in both electric kettles and stovetop utensils depending on your serving size. For 2–3 people, add 1 full teaspoon of Tumuro leaves to water and boil or simmer for 5–7 minutes (for a single cup, use about 1/2 teaspoon). Strain warm and optionally add honey or sugar to taste.',
    specifications: [
      { label: 'Category', value: 'Organic & Natural Herbal Tea' },
      { label: 'Pack Options', value: '100g & 250g Resealable Pouch' },
      { label: 'Caffeine', value: 'Naturally Caffeine-Free' },
      { label: 'Storage', value: 'Keep sealed in a cool, dry place' },
    ],
    disclaimer:
      'Consult a healthcare provider before using herbal infusions if you have a medical condition, take medication, or are pregnant or nursing.',
    images: ['/assets/aistudio/product_tumuro_c65da430.jpeg'],
    variants: [
      {
        id: 'tumuro-100g',
        label: '100g Pouch',
        price: 799,
        compareAtPrice: 999,
        inStock: true,
      },
      {
        id: 'tumuro-250g',
        label: '250g Pouch',
        price: 1599,
        compareAtPrice: 1999,
        inStock: true,
      },
    ],
  },
  {
    id: 'himalayan-shilajit-30g',
    slug: 'himalayan-shilajit-30g',
    name: 'Premium Himalayan Shilajit (30g)',
    tagline: 'Refined to Pure Standards for Daily Vitality',
    categoryId: 'organic-wellness',
    categoryLabel: 'Organic & Wellness',
    badgeText: '19% Off',
    verifiedLabel: 'PCSIR Lab Certified',
    certificationNote:
      'Independently PCSIR lab-tested and certified pure for heavy-metal safety and safe human consumption.',
    shortDescription:
      'A+ grade pure Himalayan Shilajit resin, PCSIR lab-certified and sealed in a protective 30g glass jar.',
    highlights: [
      'A+ Grade natural mineral resin sourced from high mountain altitudes',
      'PCSIR lab-tested and certified pure with non-detectable heavy metals',
      'Rich natural resin consistency with zero synthetic fillers or additives',
      'Sealed 30g glass jar with protective presentation box',
    ],
    benefits: [
      'Traditional high-altitude mineral & fulvic resin supplement',
      'Supports daily stamina, natural energy, and overall wellness',
      'Cleanly soluble in warm water or milk with authentic earthy aroma',
      'Convenient 30g jar designed for clean daily measuring',
    ],
    usageGuideTitle: 'Suggested Daily Use',
    usageGuideText:
      'Dissolve a small pea-sized portion (approx. 150–250 mg) in a glass of lukewarm water or milk once daily. Stir until completely dissolved before drinking.',
    specifications: [
      { label: 'Net Weight', value: '30g Sealed Resin Jar' },
      { label: 'Quality Standard', value: 'A+ Grade · PCSIR Lab Certified' },
      { label: 'Purity', value: '100% Pure Natural Mineral Resin' },
      { label: 'Packaging', value: 'UV Glass Jar + Protective Box' },
    ],
    disclaimer:
      'PCSIR lab-certified for purity and safety. Consult your healthcare professional before use if pregnant, nursing, or under medical treatment.',
    images: [
      '/assets/aistudio/Product_87b55521.jpeg',
      '/assets/aistudio/shilajit_e5f6b3b8.jpeg',
    ],
    variants: [
      {
        id: 'shilajit-30g',
        label: '30g Resin Jar',
        price: 3499,
        compareAtPrice: 4299,
        inStock: true,
      },
    ],
  },
  {
    id: 'mens-winter-beanie-mask',
    slug: 'mens-winter-beanie-mask',
    name: 'Men’s Winter Knitted Beanie Cap with Face Mask & Neck Warmer',
    tagline: 'Thick Rib-Knit & Soft Fleece Trim for Cold Weather',
    categoryId: 'winter-collection',
    categoryLabel: 'Winter Collection',
    badgeText: '25% Off',
    verifiedLabel: '2-Piece Thermal Set',
    shortDescription:
      'Stretch-fit knitted beanie paired with a fleece-lined face & neck warmer for wind protection.',
    highlights: [
      '2-piece set: knitted winter beanie cap + matching face & neck warmer',
      'Soft grey plush fleece inner lining seals warmth comfortably against cold wind',
      'Stretchable rib-knit outer shell designed for a clean snug fit',
      'Ideal for winter commuting, bike rides, northern travel, and evening walks',
    ],
    usageGuideTitle: 'Wear & Care Guide',
    usageGuideText:
      'Wear the beanie and neck warmer together for full wind protection or separately as needed. Hand wash gently in cold water and air dry flat to preserve knit elasticity and fleece softness.',
    packageIncludes: [
      '1 × Knitted Winter Beanie Cap (Black with Grey Fleece Trim)',
      '1 × Matching Fleece-Lined Face & Neck Warmer',
    ],
    specifications: [
      { label: 'Color', value: 'Black Knit with Grey Fleece Trim' },
      { label: 'Fit', value: 'Stretchable Free Size (Men)' },
      { label: 'Includes', value: 'Beanie Cap + Matching Neck & Face Warmer' },
      { label: 'Care', value: 'Gentle hand wash in cold water, air dry flat' },
    ],
    images: [WINTER_STUDIO_IMAGE, WINTER_EDITORIAL_IMAGE],
    variants: [
      {
        id: 'beanie-mask-black',
        label: 'Black & Grey · Free Size',
        price: 599,
        compareAtPrice: 799,
        inStock: true,
      },
    ],
  },
];

export const COMING_SOON_PRODUCTS: ComingSoonProduct[] = [
  {
    id: 'upcoming-women-winter',
    name: 'Winter Collection for Women',
    categoryId: 'winter-collection',
    categoryLabel: 'Winter Collection',
    description: 'Tailored shawls, textured knitwear & cold-weather wraps.',
    image: '/src/assets/images/coming_soon_women_winter_1796906474871.jpg',
    expectedNote: 'Coming Soon',
  },
  {
    id: 'upcoming-makeup-beauty',
    name: 'Makeup & Beauty Essentials',
    categoryId: 'makeup-beauty',
    categoryLabel: 'Makeup & Beauty',
    description: 'Botanical serums, lip colors & everyday beauty tools.',
    image: '/src/assets/images/coming_soon_makeup_beauty_1796906475332.jpg',
    expectedNote: 'Coming Soon',
  },
  {
    id: 'upcoming-kitchen-home',
    name: 'Kitchen & Home Collection',
    categoryId: 'kitchen-home',
    categoryLabel: 'Kitchen & Home',
    description: 'Electric gooseneck kettles, stoneware cups & homeware.',
    image: '/src/assets/images/coming_soon_kitchen_home_1796906474198.jpg',
    expectedNote: 'Coming Soon',
  },
];
