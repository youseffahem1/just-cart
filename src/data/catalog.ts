import { CategoryMeta, Product } from '../types/store'
import { buildAuraGradient } from '../utils/categoryIcons'

export const ALL_CATEGORY_META: CategoryMeta = {
  id: 'all',
  label: 'All Goods',
  shortLabel: 'All',
  description:
    'Every curated drop across phones, cars, watches, televisions, laptops, audio, cameras, gaming, and smart home.',
  iconKey: 'sparkles',
  accentHex: '#0E0F13',
  auraGradient:
    'radial-gradient(60% 55% at 72% 38%, rgba(212, 198, 178, 0.34) 0%, rgba(203, 213, 225, 0.16) 48%, rgba(247, 247, 245, 0) 100%)',
  deliveryPromise: 'Express & White-Glove',
  deliveryDetail: 'Smart logistics matched automatically to every product category.',
  specPlaceholder: 'Feature 1, Feature 2, Feature 3',
  subcategories: [],
}

export const INITIAL_CATEGORIES: CategoryMeta[] = [
  {
    id: 'phones',
    label: 'Phones',
    shortLabel: 'Phones',
    description:
      'Flagship titanium smartphones, magnetic wireless docks, and precision daily carry.',
    iconKey: 'smartphone',
    accentHex: '#3B6EA5',
    auraGradient: buildAuraGradient('#3B6EA5'),
    deliveryPromise: 'Express 24h Dispatch',
    deliveryDetail: 'Free next-day courier delivery with sealed shock-proof packaging.',
    specPlaceholder: 'Titanium Frame, 256GB, Qi2 Fast Charge',
    subcategories: ['Flagship Phones', 'Chargers & Docks', 'Cases & MagSafe'],
    presetImage: '/images/phone-flagship.jpg',
  },
  {
    id: 'cars',
    label: 'Cars',
    shortLabel: 'Cars',
    description:
      'All-electric flagship coupes and sculpted performance SUVs ready to reserve.',
    iconKey: 'car',
    accentHex: '#8C6239',
    auraGradient: buildAuraGradient('#8C6239'),
    deliveryPromise: 'White-Glove Handover',
    deliveryDetail: 'Enclosed flatbed delivery or private showroom pickup with concierge.',
    specPlaceholder: '620 hp Dual-Motor, 390 mi Range, 0–60 in 2.8s',
    subcategories: ['Sports Coupes', 'Luxury SUVs', 'Electric Sedans'],
    presetImage: '/images/car-coupe.jpg',
  },
  {
    id: 'watches',
    label: 'Watches',
    shortLabel: 'Watches',
    description:
      'Architectural mechanical chronographs and sapphire-glass titanium smartwatches.',
    iconKey: 'watch',
    accentHex: '#3A4556',
    auraGradient: buildAuraGradient('#3A4556'),
    deliveryPromise: 'Insured Vault Courier',
    deliveryDetail: 'Serialized authenticity card with tamper-evident insured delivery.',
    specPlaceholder: '41mm Titanium, Sapphire Crystal, 72h Reserve',
    subcategories: ['Luxury Mechanical', 'Smartwatches', 'Limited Editions'],
    presetImage: '/images/watch-luxury.jpg',
  },
  {
    id: 'televisions',
    label: 'Televisions',
    shortLabel: 'TVs',
    description:
      'Gallery-grade OLED and anti-glare architectural QLED screens built for living spaces.',
    iconKey: 'tv',
    accentHex: '#5E5394',
    auraGradient: buildAuraGradient('#5E5394'),
    deliveryPromise: 'In-Room Calibration',
    deliveryDetail: 'Two-person room placement, unboxing, and optional wall calibration.',
    specPlaceholder: '77" 8K OLED, 144Hz Gaming, Dolby Atmos',
    subcategories: ['8K OLED', 'Matte QLED', 'Home Cinema'],
    presetImage: '/images/tv-oled.jpg',
  },
  {
    id: 'laptops',
    label: 'Laptops',
    shortLabel: 'Laptops',
    description:
      'Featherweight ultrabooks and workstation machines engineered for deep creative flow.',
    iconKey: 'laptop',
    accentHex: '#2F6F65',
    auraGradient: buildAuraGradient('#2F6F65'),
    deliveryPromise: 'Insured 48h Air',
    deliveryDetail: 'Signature-required insured transit with zero-dead-pixel guarantee.',
    specPlaceholder: '16" OLED 120Hz, 32GB Unified, 22h Battery',
    subcategories: ['Pro Workstations', 'Ultrabooks', 'Creator Editions'],
    presetImage: '/images/laptop-pro.jpg',
  },
  {
    id: 'audio',
    label: 'Audio',
    shortLabel: 'Audio',
    description:
      'Planar wireless earbuds, reference over-ear headphones, and studio acoustics.',
    iconKey: 'headphones',
    accentHex: '#6E6259',
    auraGradient: buildAuraGradient('#6E6259'),
    deliveryPromise: 'Express 24h Dispatch',
    deliveryDetail: 'Sealed acoustic packaging with 30-day listening trial.',
    specPlaceholder: '48dB Adaptive ANC, Lossless Audio, 40h Battery',
    subcategories: ['ANC Earbuds', 'Studio Headphones', 'Hi-Fi Speakers'],
    presetImage: '/images/earbuds-pro.jpg',
  },
  {
    id: 'cameras',
    label: 'Cameras',
    shortLabel: 'Cameras',
    description:
      'Full-frame mirrorless bodies, precision glass optics, and creator cinema gear.',
    iconKey: 'camera',
    accentHex: '#4B5563',
    auraGradient: buildAuraGradient('#4B5563'),
    deliveryPromise: 'Insured 48h Air',
    deliveryDetail: 'Padded shock-monitored delivery with sensor inspection seal.',
    specPlaceholder: '60MP Full-Frame, 5-Axis IBIS, 8K RAW',
    subcategories: ['Mirrorless', 'Cinema Lenses', 'Drones'],
    presetImage: '/images/camera-mirrorless.jpg',
  },
  {
    id: 'gaming',
    label: 'Gaming',
    shortLabel: 'Gaming',
    description:
      'Next-gen OLED handheld consoles, high-refresh rigs, and pro tactile controllers.',
    iconKey: 'gamepad',
    accentHex: '#5A4DA8',
    auraGradient: buildAuraGradient('#5A4DA8'),
    deliveryPromise: 'Express 24h Dispatch',
    deliveryDetail: 'Fast-lane dispatch ready for launch-day play.',
    specPlaceholder: '7" 120Hz OLED, 1TB NVMe, Hall-Effect Sticks',
    subcategories: ['Handhelds', 'Consoles', 'Pro Controllers'],
    presetImage: '/images/gaming-handheld.jpg',
  },
  {
    id: 'smart-home',
    label: 'Smart Home',
    shortLabel: 'Home',
    description:
      'Architectural espresso systems, ambient lighting, and calm connected living.',
    iconKey: 'home',
    accentHex: '#7A5F49',
    auraGradient: buildAuraGradient('#7A5F49'),
    deliveryPromise: 'Scheduled Delivery',
    deliveryDetail: 'Precision room-ready delivery with setup guide included.',
    specPlaceholder: 'Dual Boiler PID, Walnut Trim, Smart App',
    subcategories: ['Coffee & Living', 'Lighting', 'Air & Climate'],
    presetImage: '/images/smarthome-espresso.jpg',
  },
]

export function getCategoryMeta(
  categories: CategoryMeta[],
  id: string,
): CategoryMeta {
  if (id === 'all') return ALL_CATEGORY_META
  const found = categories.find((c) => c.id === id)
  if (found) return found
  return {
    ...ALL_CATEGORY_META,
    id,
    label: id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' '),
    shortLabel: id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' '),
  }
}

export const HERO_SPOTLIGHT_CATEGORIES: string[] = [
  'phones',
  'cars',
  'watches',
  'televisions',
]

export const STUDIO_PRESETS: { category: string; label: string; image: string }[] = [
  { category: 'phones', label: 'Flagship Phone', image: '/images/phone-flagship.jpg' },
  { category: 'cars', label: 'Electric Coupe', image: '/images/car-coupe.jpg' },
  { category: 'watches', label: 'Titanium Watch', image: '/images/watch-luxury.jpg' },
  { category: 'televisions', label: 'Gallery OLED', image: '/images/tv-oled.jpg' },
  { category: 'laptops', label: 'Studio Laptop', image: '/images/laptop-pro.jpg' },
  { category: 'audio', label: 'ANC Earbuds', image: '/images/earbuds-pro.jpg' },
  { category: 'cameras', label: 'Mirrorless Cam', image: '/images/camera-mirrorless.jpg' },
  { category: 'gaming', label: 'OLED Handheld', image: '/images/gaming-handheld.jpg' },
  { category: 'smart-home', label: 'Espresso Bar', image: '/images/smarthome-espresso.jpg' },
]

export const INITIAL_PRODUCTS: Product[] = [
  // PHONES (2)
  {
    id: 'jc-phone-flagship-01',
    category: 'phones',
    subcategory: 'Flagship Phones',
    name: 'Titanium 16 Ultra',
    brand: 'KOVA MOBILE',
    price: 1299,
    tagline: 'Aerospace titanium flagship with edge-to-edge ProMotion OLED.',
    description:
      'Sculpted in satin-brushed Grade-5 titanium with micro-radiused contours that disappear in the palm. Houses a custom 1-inch computational triple camera system, 120Hz LTPO OLED display reaching 3,000 nits, and all-day silicon endurance.',
    image: '/images/phone-flagship.jpg',
    specs: ['6.7" 120Hz LTPO OLED', 'Grade-5 Titanium', '512GB NVMe Storage'],
    colors: [
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Obsidian Matte', hex: '#232428' },
      { name: 'Warm Sand', hex: '#CFC6B8' },
    ],
    rating: 4.9,
    reviewsCount: 528,
    badge: 'Flagship',
    stock: 22,
    createdAt: 1734800000000,
  },
  {
    id: 'jc-phone-dock-02',
    category: 'phones',
    subcategory: 'Chargers & Docks',
    name: 'Aether 3-in-1 Titanium Dock',
    brand: 'KOVA LABS',
    price: 189,
    tagline: 'Solid milled titanium desk charger for phone, watch, and buds.',
    description:
      'Engineered from a single CNC-milled billet of Grade-5 brushed titanium, the Aether Dock holds your smartphone in effortless floating view while delivering certified Qi2 15W magnetic power to three devices simultaneously.',
    image: '/images/phone-dock.jpg',
    specs: ['Qi2 15W MagSafe', 'Grade-5 Titanium', 'Braided USB-C Cable'],
    colors: [
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Obsidian Matte', hex: '#232428' },
      { name: 'Warm Sand', hex: '#CFC6B8' },
    ],
    rating: 4.9,
    reviewsCount: 314,
    badge: 'Bestseller',
    stock: 28,
    createdAt: 1734750000000,
  },

  // CARS (2)
  {
    id: 'jc-car-coupe-01',
    category: 'cars',
    subcategory: 'Sports Coupes',
    name: 'Veloce GT-E Chalk Coupe',
    brand: 'NORDIC MOTORS',
    price: 84900,
    tagline: 'All-electric grand tourer sculpted for silent, razor-sharp agility.',
    description:
      'Finished in matte Chalk Silver with seamless flush glazing and active aerodynamic shutters. Twin permanent-magnet motors deliver instant torque vectoring across all four wheels, paired with a minimalist Nappa-and-aluminum cockpit.',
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
    createdAt: 1734700000000,
  },
  {
    id: 'jc-car-suv-02',
    category: 'cars',
    subcategory: 'Luxury SUVs',
    name: 'Monolith X9 Obsidian SUV',
    brand: 'AURELIA AUTO',
    price: 94500,
    tagline: 'Flagship electric performance SUV with air-suspended lounge cabin.',
    description:
      'Commanding architectural stance wrapped in deep Obsidian Black clearcoat. Features adaptive dual-chamber air suspension, panoramic electrochromic glass roof, 28-speaker spatial soundstage, and 350kW ultra-fast charging.',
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
    createdAt: 1734650000000,
  },

  // WATCHES (2)
  {
    id: 'jc-watch-luxury-01',
    category: 'watches',
    subcategory: 'Luxury Mechanical',
    name: 'Chronos Ti-01 Mechanical',
    brand: 'VALOUR HOROLOGY',
    price: 6400,
    tagline: 'Brushed titanium Swiss-caliber chronograph with slate dial.',
    description:
      'Hand-assembled automatic column-wheel movement encased in featherlight Grade-5 brushed titanium. Domed anti-reflective sapphire crystal reveals crisp diamond-cut indices against a deep midnight-slate sunburst dial with a 72-hour power reserve.',
    image: '/images/watch-luxury.jpg',
    specs: ['41mm Titanium Case', '72h Power Reserve', 'Sapphire Crystal'],
    colors: [
      { name: 'Midnight Slate', hex: '#2D3542' },
      { name: 'Brushed Steel', hex: '#B4B9BF' },
    ],
    rating: 5.0,
    reviewsCount: 68,
    badge: 'Limited',
    stock: 5,
    createdAt: 1734600000000,
  },
  {
    id: 'jc-watch-smart-02',
    category: 'watches',
    subcategory: 'Smartwatches',
    name: 'Pulse Ultra Titanium Watch',
    brand: 'KOVA WEARABLES',
    price: 799,
    tagline: 'Curved OLED titanium smartwatch built for sport and tailoring.',
    description:
      'Seamlessly merges precision health telemetry, dual-frequency GPS, and 5-day battery endurance inside an ultra-slim titanium housing paired with a breathable warm sand fluoroelastomer strap.',
    image: '/images/watch-smart.jpg',
    specs: ['Curved OLED 2400nt', '5-Day Battery', '100m Water Resistant'],
    colors: [
      { name: 'Warm Sand', hex: '#CFC6B8' },
      { name: 'Obsidian Band', hex: '#22242A' },
    ],
    rating: 4.9,
    reviewsCount: 241,
    badge: 'New Drop',
    stock: 18,
    createdAt: 1734550000000,
  },

  // TELEVISIONS (2)
  {
    id: 'jc-tv-oled-01',
    category: 'televisions',
    subcategory: '8K OLED',
    name: 'Horizon 77" 8K Gallery OLED',
    brand: 'LUME VISION',
    price: 3899,
    tagline: 'Zero-bezel infinite-contrast cinema canvas on an easel stand.',
    description:
      'Self-emissive micro-lens OLED panel delivering infinite blacks and 2,400 nits specular highlights. Mounted flush to a sculptural dark aluminum architectural stand with an invisible single-fiber connection box.',
    image: '/images/tv-oled.jpg',
    specs: ['77" 8K Micro-OLED', '144Hz VRR / HDMI 2.1', 'Dolby Atmos 6.2.2'],
    colors: [{ name: 'Anodized Slate', hex: '#23262C' }],
    rating: 5.0,
    reviewsCount: 94,
    badge: 'Flagship',
    stock: 7,
    createdAt: 1734500000000,
  },
  {
    id: 'jc-tv-qled-02',
    category: 'televisions',
    subcategory: 'Matte QLED',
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
    createdAt: 1734450000000,
  },

  // LAPTOPS (2)
  {
    id: 'jc-laptop-pro-01',
    category: 'laptops',
    subcategory: 'Pro Workstations',
    name: 'Monoblock Pro 16" XDR',
    brand: 'ATELIER COMPUTE',
    price: 2799,
    tagline: 'Space-black anodized workstation built for film, 3D, and code.',
    description:
      'A vapor-cooled flagship chassis milled to 15.2mm thickness housing a reference-calibrated 16.2-inch tandem OLED display at 120Hz. Delivers whisper-quiet sustained performance all day unplugged.',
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
    createdAt: 1734400000000,
  },
  {
    id: 'jc-laptop-air-02',
    category: 'laptops',
    subcategory: 'Ultrabooks',
    name: 'FeatherBook 14" Air',
    brand: 'KOVA LABS',
    price: 1399,
    tagline: 'Sub-kilogram champagne-silver ultrabook with 22-hour endurance.',
    description:
      'Machined from recycled magnesium-aluminum alloy in a serene champagne-silver satin finish. Fanless silent operation, edge-to-edge haptic glass trackpad, and crisp color-accurate IPS Pro display.',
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
    createdAt: 1734350000000,
  },

  // AUDIO (1)
  {
    id: 'jc-audio-earbuds-01',
    category: 'audio',
    subcategory: 'ANC Earbuds',
    name: 'Solace ANC Studio Buds',
    brand: 'SONIC ARCHIVE',
    price: 249,
    tagline: 'Sculpted acoustic earbuds with adaptive cinema noise cancellation.',
    description:
      'Dual-driver planar architecture tuned for astonishing vocal intimacy and deep controlled bass. A satin ceramic charging pebble glides open with calibrated magnetic resistance and delivers 36 hours of combined playback.',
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
    createdAt: 1734300000000,
  },

  // CAMERAS (1)
  {
    id: 'jc-camera-01',
    category: 'cameras',
    subcategory: 'Mirrorless',
    name: 'M-Frame X1 Mirrorless',
    brand: 'OPTIKA STUDIO',
    price: 3290,
    tagline: 'Compact matte-black full-frame rangefinder with prime optics.',
    description:
      'Precision-machined aluminum body pairing a 60MP back-illuminated full-frame sensor with classic tactile exposure dials. Captures luminous still tones and stabilized 8K cinema video in a travel-ready silhouette.',
    image: '/images/camera-mirrorless.jpg',
    specs: ['60MP Full-Frame', '5-Axis IBIS', '35mm f/1.4 Prime'],
    colors: [
      { name: 'Matte Black', hex: '#1E1F23' },
      { name: 'Silver Chrome', hex: '#C6C8CC' },
    ],
    rating: 5.0,
    reviewsCount: 73,
    badge: 'New Drop',
    stock: 9,
    createdAt: 1734200000000,
  },

  // GAMING (1)
  {
    id: 'jc-gaming-01',
    category: 'gaming',
    subcategory: 'Handhelds',
    name: 'Vortex OLED Handheld Pro',
    brand: 'NOVA PLAY',
    price: 699,
    tagline: 'Matte-obsidian 120Hz OLED portable console for AAA play anywhere.',
    description:
      'Engineered with zero-drift Hall-effect thumbsticks, vapor-chamber whisper cooling, and an ultra-bright 7.4-inch 120Hz HDR OLED display powered by next-gen integrated ray-tracing silicon.',
    image: '/images/gaming-handheld.jpg',
    specs: ['7.4" 120Hz HDR OLED', '1TB PCIe 4.0 SSD', 'Hall-Effect Sticks'],
    colors: [{ name: 'Obsidian Matte', hex: '#1B1D22' }],
    rating: 4.9,
    reviewsCount: 312,
    badge: 'Bestseller',
    stock: 25,
    createdAt: 1734150000000,
  },

  // SMART HOME (1)
  {
    id: 'jc-smarthome-01',
    category: 'smart-home',
    subcategory: 'Coffee & Living',
    name: 'Linea Architectural Espresso',
    brand: 'ATELIER HOME',
    price: 1450,
    tagline: 'Dual-boiler brushed steel espresso bar accented in solid walnut.',
    description:
      'Cafe-caliber PID temperature stability crafted for calm morning rituals. Features pre-infusion profiling, whisper rotary pump, instant micro-foam steam wand, and precision walnut portafilter ergonomics.',
    image: '/images/smarthome-espresso.jpg',
    specs: ['Dual-Boiler PID', 'Walnut Portafilter', 'App Pre-Heat Timer'],
    colors: [
      { name: 'Matte Black / Walnut', hex: '#2A2522' },
      { name: 'Brushed Steel', hex: '#BFC2C6' },
    ],
    rating: 4.9,
    reviewsCount: 118,
    badge: 'Flagship',
    stock: 11,
    createdAt: 1734100000000,
  },
]
