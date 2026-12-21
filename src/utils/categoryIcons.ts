import {
  Camera,
  Car,
  Gamepad2,
  Gem,
  Headphones,
  Home,
  Laptop,
  Package,
  Smartphone,
  Sparkles,
  Tv,
  Watch,
  type LucideIcon,
} from 'lucide-react'
import { CategoryIconKey } from '../types/store'

export const CATEGORY_ICON_MAP: Record<CategoryIconKey, LucideIcon> = {
  smartphone: Smartphone,
  car: Car,
  watch: Watch,
  tv: Tv,
  laptop: Laptop,
  headphones: Headphones,
  camera: Camera,
  gamepad: Gamepad2,
  home: Home,
  sparkles: Sparkles,
  package: Package,
  gem: Gem,
}

export const CATEGORY_ICON_OPTIONS: { key: CategoryIconKey; label: string }[] = [
  { key: 'smartphone', label: 'Phone' },
  { key: 'car', label: 'Car' },
  { key: 'watch', label: 'Watch' },
  { key: 'tv', label: 'TV' },
  { key: 'laptop', label: 'Laptop' },
  { key: 'headphones', label: 'Audio' },
  { key: 'camera', label: 'Camera' },
  { key: 'gamepad', label: 'Gaming' },
  { key: 'home', label: 'Home' },
  { key: 'gem', label: 'Luxury' },
  { key: 'sparkles', label: 'Beauty' },
  { key: 'package', label: 'Goods' },
]

export const ACCENT_COLOR_OPTIONS: { name: string; hex: string }[] = [
  { name: 'Steel Blue', hex: '#3B6EA5' },
  { name: 'Saddle Bronze', hex: '#8C6239' },
  { name: 'Deep Slate', hex: '#3A4556' },
  { name: 'Royal Indigo', hex: '#5E5394' },
  { name: 'Forest Teal', hex: '#2F6F65' },
  { name: 'Rose Clay', hex: '#A15660' },
  { name: 'Graphite', hex: '#4B5563' },
  { name: 'Obsidian', hex: '#0E0F13' },
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return [180, 178, 172]
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  return [
    Number.isFinite(r) ? r : 180,
    Number.isFinite(g) ? g : 178,
    Number.isFinite(b) ? b : 172,
  ]
}

export function buildAuraGradient(hex: string): string {
  const [r, g, b] = hexToRgb(hex)
  return `radial-gradient(60% 55% at 72% 38%, rgba(${r}, ${g}, ${b}, 0.24) 0%, rgba(${r}, ${g}, ${b}, 0.09) 48%, rgba(247, 247, 245, 0) 100%)`
}

export function getCategoryIcon(iconKey?: CategoryIconKey): LucideIcon {
  if (!iconKey) return Package
  return CATEGORY_ICON_MAP[iconKey] ?? Package
}

export function slugifyCategoryId(label: string): string {
  const slug = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return slug || `category-${Date.now()}`
}
