export type CategoryId =
  | 'all'
  | 'phones-accessories'
  | 'cars'
  | 'laptops'
  | 'televisions'

export type ProductCategory = Exclude<CategoryId, 'all'>

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  category: ProductCategory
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
  id: CategoryId
  label: string
  shortLabel: string
  description: string
  accentHex: string
  auraGradient: string
  deliveryPromise: string
  deliveryDetail: string
  specPlaceholder: string
  presetImage?: string
}
