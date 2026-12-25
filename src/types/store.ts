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

export interface CountryInfo {
  code: string
  name: string
  flag: string
  currencyCode: string
  currencySymbol: string
  rateFromUsd: number
}

export interface SavedCard {
  id: string
  brand: string
  last4: string
  expiry: string
  cardholder: string
  linkedEmail: string
  addedAt: number
}

export type UsdtNetwork = 'TRC-20' | 'ERC-20' | 'BEP-20'

export interface UsdtDeposit {
  id: string
  userId: string
  userEmail: string
  username: string
  network: UsdtNetwork
  amountUsdt: number
  txHash: string
  status: 'credited' | 'pending' | 'rejected'
  createdAt: number
}

export interface AppUser {
  id: string
  username: string
  email: string
  countryCode: string
  verified: boolean
  usdtBalance: number
  savedCards: SavedCard[]
  createdAt: number
}

export interface ChatMessage {
  id: string
  threadEmail: string
  sender: 'user' | 'admin'
  senderName: string
  text: string
  createdAt: number
}
