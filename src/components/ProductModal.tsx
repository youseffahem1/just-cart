import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react'
import { getCategoryMeta } from '../data/catalog'
import { CategoryMeta, CountryInfo, Product, ProductColor } from '../types/store'
import { formatLocalPrice, formatPrice } from '../utils/format'

interface ProductModalProps {
  product: Product | null
  categories: CategoryMeta[]
  country?: CountryInfo | null
  onClose: () => void
  onAddToCart: (
    product: Product,
    color: ProductColor,
    quantity: number,
    sourceEl: HTMLElement | null,
  ) => void
}

export function ProductModal({
  product,
  categories,
  country,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null)
  const [quantity, setQuantity] = useState(1)
  const imgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] ?? { name: 'Standard', hex: '#0E0F13' })
      setQuantity(1)
    }
  }, [product])

  useEffect(() => {
    if (!product) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [product, onClose])

  const catMeta = product ? getCategoryMeta(categories, product.category) : null
  const localPrice = product ? formatLocalPrice(product.price, country) : null

  return (
    <AnimatePresence>
      {product && catMeta && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/55 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[24px] bg-white shadow-[0_32px_90px_-16px_rgba(14,15,19,0.45)] dark:border dark:border-white/10 dark:bg-[#13151B] sm:max-h-[88vh] sm:rounded-[28px] md:grid md:grid-cols-12"
          >
            {/* Floating Close Button */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0E0F13] shadow-md transition-colors hover:bg-[#0E0F13] hover:text-white active:scale-90 sm:right-4 sm:top-4"
              aria-label="Close quick view"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Scrollable Body on mobile, Grid Left+Right on desktop */}
            <div className="flex-1 overscroll-contain overflow-y-auto md:col-span-6 md:flex md:flex-col md:overflow-hidden">
              {/* Full-bleed clean gallery image */}
              <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-[#F4F4F1] dark:bg-[#EAEAE6] md:h-full md:aspect-auto md:p-6">
                <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5 pr-12 sm:left-4 sm:top-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#0E0F13] shadow-xs">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: catMeta.accentHex }}
                    />
                    {catMeta.shortLabel}
                    {product.subcategory ? ` / ${product.subcategory}` : ''}
                  </span>
                  {product.badge && (
                    <span className="rounded-full bg-[#F0462E] px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white shadow-xs">
                      {product.badge}
                    </span>
                  )}
                </div>

                <img
                  ref={imgRef}
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-5 sm:p-6 md:max-h-[340px]"
                />
              </div>

              {/* Mobile-only compact details directly below image */}
              <div className="space-y-4 p-4 md:hidden">
                {/* Price + Rating + Brand row */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-num text-[26px] font-bold tracking-tight text-[#0E0F13] dark:text-white">
                        {formatPrice(product.price)}
                      </span>
                      {localPrice && (
                        <span className="font-mono-num text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
                          ≈ {localPrice}
                        </span>
                      )}
                      <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                        In Stock ({product.stock})
                      </span>
                    </div>
                    <h2 className="mt-1 text-[17px] font-semibold leading-snug text-[#0E0F13] dark:text-white">
                      {product.name}
                    </h2>
                    <p className="font-mono-num mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-[#0E0F13]/48 dark:text-white/48">
                      {product.brand}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F4F4F1] px-2.5 py-1 text-[11.5px] font-semibold text-[#0E0F13] dark:bg-white/10 dark:text-white">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="font-mono-num">{product.rating.toFixed(1)}</span>
                  </span>
                </div>

                {/* Color / Finish Swatches */}
                {product.colors.length > 0 && (
                  <div className="border-t border-[#0E0F13]/[0.06] pt-3 dark:border-white/[0.08]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0E0F13]/52 dark:text-white/52">
                      Color:{' '}
                      <span className="text-[#0E0F13] dark:text-white">
                        {selectedColor?.name ?? product.colors[0].name}
                      </span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.colors.map((color) => {
                        const isSelected = selectedColor?.name === color.name
                        return (
                          <button
                            key={color.name}
                            onClick={() => setSelectedColor(color)}
                            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all ${
                              isSelected
                                ? 'border-[#0E0F13] bg-[#0E0F13] text-white dark:border-white dark:bg-white dark:text-[#090A0D]'
                                : 'border-[#0E0F13]/14 bg-[#F7F7F5] text-[#0E0F13]/75 dark:border-white/14 dark:bg-white/[0.06] dark:text-white/75'
                            }`}
                          >
                            <span
                              className="h-3 w-3 rounded-full border border-black/15"
                              style={{ backgroundColor: color.hex }}
                            />
                            {color.name}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Specs Chips */}
                {product.specs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {product.specs.map((spec, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-[#F4F4F1] px-2.5 py-1 text-[11.5px] font-medium text-[#0E0F13]/80 dark:bg-white/[0.07] dark:text-white/80"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                )}

                {/* Description */}
                <p className="text-[13px] leading-[1.6] text-[#0E0F13]/65 dark:text-white/65">
                  {product.description}
                </p>

                {/* Delivery Strip */}
                <div className="flex items-center gap-2.5 rounded-xl bg-[#F7F7F5] p-3 text-[12px] dark:bg-white/[0.05]">
                  <Truck className="h-4 w-4 shrink-0 text-[#0E0F13]/75 dark:text-white/80" />
                  <div>
                    <span className="font-semibold text-[#0E0F13] dark:text-white">
                      {catMeta.deliveryPromise}
                    </span>{' '}
                    <span className="text-[#0E0F13]/58 dark:text-white/58">
                      • {catMeta.deliveryDetail}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Right Column */}
            <div className="hidden md:col-span-6 md:flex md:max-h-[88vh] md:flex-col md:justify-between md:overflow-y-auto md:p-8">
              <div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono-num font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/48 dark:text-white/48">
                    {product.brand}
                  </span>
                  <span className="text-[#0E0F13]/20 dark:text-white/25">•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#0E0F13] dark:text-white">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="font-mono-num">{product.rating.toFixed(1)}</span>
                    <span className="text-[#0E0F13]/45 dark:text-white/45">
                      ({product.reviewsCount})
                    </span>
                  </span>
                </div>

                <h2 className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0E0F13] dark:text-white">
                  {product.name}
                </h2>

                <p className="font-mono-num mt-2 text-[24px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                  {formatPrice(product.price)}
                  {localPrice && (
                    <span className="ml-2 text-[14px] font-semibold text-emerald-700 dark:text-emerald-400">
                      ≈ {localPrice}
                    </span>
                  )}
                </p>

                <p className="mt-4 text-[14px] leading-[1.65] text-[#0E0F13]/65 dark:text-white/65">
                  {product.description}
                </p>

                {product.colors.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/48 dark:text-white/48">
                      Finish:{' '}
                      <span className="text-[#0E0F13] dark:text-white">
                        {selectedColor?.name ?? product.colors[0].name}
                      </span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.colors.map((color) => {
                        const isSelected = selectedColor?.name === color.name
                        return (
                          <button
                            key={color.name}
                            onClick={() => setSelectedColor(color)}
                            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all ${
                              isSelected
                                ? 'border-[#0E0F13] bg-[#0E0F13]/[0.04] text-[#0E0F13] dark:border-white dark:bg-white/10 dark:text-white'
                                : 'border-[#0E0F13]/12 text-[#0E0F13]/65 hover:border-[#0E0F13]/30 dark:border-white/12 dark:text-white/65'
                            }`}
                          >
                            <span
                              className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#0E0F13]/20 dark:border-white/25"
                              style={{ backgroundColor: color.hex }}
                            >
                              {isSelected && (
                                <Check
                                  className={`h-2.5 w-2.5 ${
                                    ['#eceae4', '#d3d5d2', '#d6ccbe', '#c8ccd0', '#c2c5c9', '#cfc6b8'].includes(
                                      color.hex.toLowerCase(),
                                    )
                                      ? 'text-[#0E0F13]'
                                      : 'text-white'
                                  }`}
                                />
                              )}
                            </span>
                            {color.name}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {product.specs.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/48 dark:text-white/48">
                      Highlights
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.specs.map((spec, idx) => (
                        <span
                          key={idx}
                          className="rounded-xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5] px-3 py-1.5 text-[12.5px] font-medium text-[#0E0F13]/82 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-white/82"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 rounded-2xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5]/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
                  <div className="flex items-start gap-2.5">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0E0F13]/75 dark:text-white/80" />
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#0E0F13] dark:text-white">
                        {catMeta.deliveryPromise}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#0E0F13]/58 dark:text-white/58">
                        {catMeta.deliveryDetail}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 border-t border-[#0E0F13]/[0.06] pt-2.5 text-[11.5px] text-[#0E0F13]/60 dark:border-white/[0.07] dark:text-white/60">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      Authentic verified item • {product.stock} available in showroom
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 items-center rounded-full border border-[#0E0F13]/12 bg-[#F7F7F5] px-1 dark:border-white/12 dark:bg-white/[0.06]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/12"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num w-8 text-center text-[14px] font-semibold text-[#0E0F13] dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/12"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(
                      product,
                      selectedColor ?? product.colors[0] ?? { name: 'Standard', hex: '#0E0F13' },
                      quantity,
                      imgRef.current,
                    )
                    onClose()
                  }}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0E0F13] px-6 text-[13.5px] font-semibold text-white shadow-[0_12px_28px_rgba(14,15,19,0.22)] transition-transform hover:bg-[#1E2027] active:scale-95 dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart — {formatPrice(product.price * quantity)}</span>
                </button>
              </div>
            </div>

            {/* Sticky Mobile Bottom Action Bar (never scrolls out of sight!) */}
            <div className="flex items-center gap-2.5 border-t border-[#0E0F13]/[0.08] bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 dark:border-white/[0.08] dark:bg-[#13151B] md:hidden">
              <div className="flex h-11 items-center rounded-full border border-[#0E0F13]/14 bg-[#F7F7F5] px-1 dark:border-white/14 dark:bg-white/[0.07]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#0E0F13] dark:text-white"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-num w-6 text-center text-[13.5px] font-semibold text-[#0E0F13] dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#0E0F13] dark:text-white"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  onAddToCart(
                    product,
                    selectedColor ?? product.colors[0] ?? { name: 'Standard', hex: '#0E0F13' },
                    quantity,
                    imgRef.current,
                  )
                  onClose()
                }}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0E0F13] px-4 text-[13.5px] font-bold text-white shadow-md active:scale-95 dark:bg-white dark:text-[#090A0D]"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart • {formatPrice(product.price * quantity)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
