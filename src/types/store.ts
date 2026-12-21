export type CategoryId = string

export type CategoryIconKey =
  | 'smartphone'
  | 'car'
  | 'watch'
  | 'tv'
  | 'laptop'
  | 'headphones'
  | 'camera'
  | 'gamepad'
  | 'home'
  | 'sparkles'
  | 'package'
  | 'gem'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  category: string
  subcategory?: string
  name: string
  brand: string
  price: number
  tagline: string
  description: string
  image: string
  specs: string[]
  colors: ProductColor[]
  rating: number
  reviewsCount: number
  badge?: string
  stock: number
  isUserUploaded?: boolean
  createdAt: number
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor: ProductColor
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest'

export interface FlyingItem {
  id: string
  image: string
  startX: number
  startY: number
  endX: number
  endY: number
}

export interface CategoryMeta {
  id: string
  label: string
  shortLabel: string
  description: string
  iconKey: CategoryIconKey
  accentHex: string
  auraGradient: string
  deliveryPromise: string
  deliveryDetail: string
  specPlaceholder: string
  subcategories: string[]
  presetImage?: string
  isCustom?: boolean
}
