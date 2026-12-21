import { CategoryId, CategoryMeta, Product, ProductCategory } from '../types/store'

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'All Goods',
    shortLabel: 'All',
    description: 'Every curated drop across phones, vehicles, laptops, and cinema displays.',
    accentHex: '#0E0F13',
    auraGradient:
      'radial-gradient(60% 55% at 72% 38%, rgba(212, 198, 178, 0.34) 0%, rgba(203, 213, 225, 0.16) 48%, rgba(247, 247, 245, 0) 100%)',
    deliveryPromise: 'Express & White-Glove',
    deliveryDetail: 'Smart logistics matched automatically to every product category.',
    specPlaceholder: 'Feature 1, Feature 2, Feature 3',
  },
  {
    id: 'phones-accessories',
    label: 'Phones & Accessories',
    shortLabel: 'Phones',
    description: 'Precision titanium chargers, acoustic gear, and daily carry essentials.',
    accentHex: '#3B6EA5',
    auraGradient:
      'radial-gradient(60% 55% at 72% 38%, rgba(125, 168, 214, 0.30) 0%, rgba(209, 226, 244, 0.18) 48%, rgba(247, 247, 245, 0) 100%)',
    deliveryPromise: 'Express 24h Dispatch',
    deliveryDetail: 'Free next-day courier delivery with sealed shock-proof packaging.',
    specPlaceholder: 'Qi2 15W Fast, MagSafe Ready, Anodized Titanium',
    presetImage: '/images/phone-dock.jpg',
  },
  {
    id: 'cars',
    label: 'Cars',
    shortLabel: 'Cars',
    description: 'All-electric flagship coupes and sculpted performance SUVs ready to reserve.',
    accentHex: '#8C6239',
    auraGradient:
      'radial-gradient(60% 55% at 72% 38%, rgba(214, 180, 140, 0.32) 0%, rgba(235, 222, 206, 0.18) 48%, rgba(247, 247, 245, 0) 100%)',
    deliveryPromise: 'White-Glove Handover',
    deliveryDetail: 'Enclosed flatbed delivery or private showroom pickup with concierge.',
    specPlaceholder: '620 hp Dual-Motor, 390 mi Range, 0–60 in 2.8s',
    presetImage: '/images/car-coupe.jpg',
  },
  {
    id: 'laptops',
    label: 'Laptops',
    shortLabel: 'Laptops',
    description: 'Featherweight ultrabooks and workstation machines engineered for deep flow.',
    accentHex: '#2F6F65',
    auraGradient:
      'radial-gradient(60% 55% at 72% 38%, rgba(114, 178, 166, 0.28) 0%, rgba(207, 229, 224, 0.16) 48%, rgba(247, 247, 245, 0) 100%)',
    deliveryPromise: 'Insured 48h Air',
    deliveryDetail: 'Signature-required insured transit with zero-dead-pixel guarantee.',
    specPlaceholder: '16" OLED 120Hz, 32GB Unified, 22h Battery',
    presetImage: '/images/laptop-pro.jpg',
  },
  {
    id: 'televisions',
    label: 'Televisions',
    shortLabel: 'TVs',
    description: 'Gallery-grade OLED and architectural QLED screens built for living spaces.',
    accentHex: '#5E5394',
    auraGradient:
      'radial-gradient(60% 55% at 72% 38%, rgba(154, 143, 212, 0.28) 0%, rgba(219, 214, 242, 0.16) 48%, rgba(247, 247, 245, 0) 100%)',
    deliveryPromise: 'In-Room Calibration',
    deliveryDetail: 'Two-person room placement, unboxing, and optional wall calibration.',
    specPlaceholder: '77" 8K OLED, 144Hz Gaming, Dolby Atmos',
    presetImage: '/images/tv-oled.jpg',
  },
]

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item
    return acc
  },
  {} as Record<CategoryId, CategoryMeta>,
)

export const STUDIO_PRESETS: { category: ProductCategory; label: string; image: string }[] = [
  { category: 'phones-accessories', label: 'Titanium Dock', image: '/images/phone-dock.jpg' },
  { category: 'cars', label: 'Electric Coupe', image: '/images/car-coupe.jpg' },
  { category: 'laptops', label: 'Studio Laptop', image: '/images/laptop-pro.jpg' },
  { category: 'televisions', label: 'Gallery OLED', image: '/images/tv-oled.jpg' },
]

export const HERO_SPOTLIGHT_CATEGORIES: ProductCategory[] = [
  'phones-accessories',
  'cars',
  'laptops',
  'televisions',
]

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'jc-phone-dock-01',
    category: 'phones-accessories',
    name: 'Aether 3-in-1 Titanium Dock',
    brand: 'KOVA LABS',
    price: 189,
    tagline: 'Solid milled titanium desk charger for phone, watch, and buds.',
    description:
      'Engineered from a single CNC-milled billet of Grade-5 brushed titanium, the Aether Dock holds your smartphone in effortless floating view while delivering certified Qi2 15W magnetic power to three devices simultaneously. Weighted micro-suction base keeps one-handed removal razor stable.',
    image: '/images/phone-dock.jpg',
    specs: ['Qi2 15W MagSafe', 'Grade-5 Titanium', 'Braided USB-C Cable'],
    colors: [
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Obsidian Matte', hex: '#232428' },
      { name: 'Warm Sand', hex: '#CFC6B8' },
    ],
    rating: 4.9,
    reviewsCount: 314,
    badge: 'Flagship',
    stock: 28,
    createdAt: 1734700800000,
  },
  {
    id: 'jc-earbuds-02',
    category: 'phones-accessories',
    name: 'Solace ANC Studio Buds',
    brand: 'SONIC ARCHIVE',
    price: 249,
    tagline: 'Sculpted acoustic earbuds with adaptive cinema noise cancellation.',
    description:
      'Dual-driver planar architecture tuned for astonishing vocal intimacy and deep controlled bass. A satin ceramic charging pebble glides open with calibrated magnetic resistance and delivers 36 hours of combined wireless playback with rapid 5-minute boost charging.',
    image: '/images/earbuds-pro.jpg',
    specs: ['48dB Adaptive ANC', '36h Total Battery', 'Lossless Spatial Audio'],
    colors: [
      { name: 'Pearl Ceramic', hex: '#ECEAE4' },
      { name: 'Brushed Silver', hex: '#B9BDC2' },
    ],
    rating: 4.8,
    reviewsCount: 482,
    badge: 'Bestseller',
    stock: 41,
    createdAt: 1734614400000,
  },
  {
    id: 'jc-car-coupe-01',
    category: 'cars',
    name: 'Veloce GT-E Chalk Coupe',
    brand: 'NORDIC MOTORS',
    price: 84900,
    tagline: 'All-electric grand tourer sculpted for silent, razor-sharp agility.',
    description:
      'Finished in matte Chalk Silver with seamless flush glazing and active aerodynamic shutters. Twin permanent-magnet motors deliver instant torque vectoring across all four wheels, paired with a minimalist Nappa-and-aluminum cockpit designed for zero visual clutter.',
    image: '/images/car-coupe.jpg',
    specs: ['670 hp Dual-Motor', '395 mi WLTP Range', '0–60 mph in 2.7s'],
    colors: [
      { name: 'Chalk Silver', hex: '#D3D5D2' },
      { name: 'Graphite Slate', hex: '#43464B' },
      { name: 'Champagne Quartz', hex: '#BFA98D' },
    ],
    rating: 5.0,
    reviewsCount: 42,
    badge: 'Limited',
    stock: 3,
    createdAt: 1734528000000,
  },
  {
    id: 'jc-car-suv-02',
    category: 'cars',
    name: 'Monolith X9 Obsidian SUV',
    brand: 'AURELIA AUTO',
    price: 94500,
    tagline: 'Flagship electric performance SUV with air-suspended lounge cabin.',
    description:
      'Commanding architectural stance wrapped in deep Obsidian Black clearcoat. Features adaptive dual-chamber air suspension, panoramic electrochromic glass roof, 28-speaker spatial soundstage, and 350kW ultra-fast charging adding 200 miles in 14 minutes.',
    image: '/images/car-suv.jpg',
    specs: ['820 hp Tri-Motor', '370 mi Range', '350kW Fast Charge'],
    colors: [
      { name: 'Obsidian Black', hex: '#181A1F' },
      { name: 'Warm Titanium', hex: '#8F8A82' },
    ],
    rating: 4.9,
    reviewsCount: 29,
    badge: 'New Drop',
    stock: 4,
    createdAt: 1734441600000,
  },
  {
    id: 'jc-laptop-pro-01',
    category: 'laptops',
    name: 'Monoblock Pro 16" XDR',
    brand: 'ATELIER COMPUTE',
    price: 2799,
    tagline: 'Space-black anodized workstation built for film, 3D, and code.',
    description:
      'A vapor-cooled flagship chassis milled to 15.2mm thickness housing a reference-calibrated 16.2-inch tandem OLED display at 120Hz. Delivers whisper-quiet sustained performance under heavy renders while running all day unplugged on a single charge.',
    image: '/images/laptop-pro.jpg',
    specs: ['16.2" Tandem OLED', '36GB Unified RAM', '2TB NVMe Gen5 SSD'],
    colors: [
      { name: 'Space Black', hex: '#1E2025' },
      { name: 'Natural Alloy', hex: '#B7B9BC' },
    ],
    rating: 4.9,
    reviewsCount: 208,
    badge: 'Flagship',
    stock: 14,
    createdAt: 1734355200000,
  },
  {
    id: 'jc-laptop-air-02',
    category: 'laptops',
    name: 'FeatherBook 14" Air',
    brand: 'KOVA LABS',
    price: 1399,
    tagline: 'Sub-kilogram champagne-silver ultrabook with 22-hour endurance.',
    description:
      'Machined from recycled magnesium-aluminum alloy in a serene champagne-silver satin finish. Fanless silent operation, edge-to-edge haptic glass trackpad, and crisp color-accurate IPS Pro display make it an effortless everyday studio companion.',
    image: '/images/laptop-air.jpg',
    specs: ['0.98 kg Ultralight', '22h Battery Life', '14" 3.2K Display'],
    colors: [
      { name: 'Champagne Silver', hex: '#D6CCBE' },
      { name: 'Mist Silver', hex: '#C8CCD0' },
      { name: 'Midnight Ink', hex: '#28303B' },
    ],
    rating: 4.8,
    reviewsCount: 365,
    badge: 'New Drop',
    stock: 22,
    createdAt: 1734268800000,
  },
  {
    id: 'jc-tv-oled-01',
    category: 'televisions',
    name: 'Horizon 77" 8K Gallery OLED',
    brand: 'LUME VISION',
    price: 3899,
    tagline: 'Zero-bezel infinite-contrast cinema canvas on an easel stand.',
    description:
      'Self-emissive micro-lens OLED panel delivering infinite blacks and 2,400 nits specular highlights. Mounted flush to a sculptural dark aluminum architectural stand with an invisible single-fiber connection box so cables vanish completely.',
    image: '/images/tv-oled.jpg',
    specs: ['77" 8K Micro-OLED', '144Hz VRR / HDMI 2.1', 'Dolby Atmos 6.2.2'],
    colors: [
      { name: 'Anodized Slate', hex: '#23262C' },
    ],
    rating: 5.0,
    reviewsCount: 94,
    badge: 'Flagship',
    stock: 7,
    createdAt: 1734182400000,
  },
  {
    id: 'jc-tv-qled-02',
    category: 'televisions',
    name: 'Atelier 65" Frame QLED',
    brand: 'VERO DISPLAY',
    price: 1849,
    tagline: 'Anti-glare daylight quantum display on a brushed pedestal.',
    description:
      'Matte-etched architectural screen surface eliminates sunlit room reflections so artwork and cinema alike look printed on glass. Pairs effortless smart casting with a precision-balanced brushed aluminum pedestal stand.',
    image: '/images/tv-qled.jpg',
    specs: ['65" 4K Matte QLED', 'Anti-Glare Glass', '120Hz Motion Pro'],
    colors: [
      { name: 'Brushed Silver', hex: '#C2C5C9' },
      { name: 'Warm Bronze', hex: '#8F7B64' },
    ],
    rating: 4.8,
    reviewsCount: 157,
    badge: 'Bestseller',
    stock: 19,
    createdAt: 1734096000000,
  },
]
