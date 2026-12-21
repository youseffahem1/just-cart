import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Check, Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react'
import { getCategoryMeta } from '../data/catalog'
import { CategoryMeta, Product, ProductColor } from '../types/store'
import { formatPrice } from '../utils/format'

interface ProductModalProps {
  product: Product | null
  categories: CategoryMeta[]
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
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null)
  const [quantity, setQuantity] = useState(1)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7])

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
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0E0F13]/50 backdrop-blur-md dark:bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 grid max-h-[93dvh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] border border-white/60 bg-white shadow-[0_40px_100px_-20px_rgba(14,15,19,0.4)] dark:border-white/10 dark:bg-[#13151B] dark:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] sm:max-h-[90vh] sm:rounded-[30px] md:grid-cols-12 md:overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#0E0F13] shadow-sm backdrop-blur-md transition-colors hover:bg-[#0E0F13] hover:text-white sm:right-4 sm:top-4"
              aria-label="Close quick view"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                mouseX.set((e.clientX - r.left) / r.width - 0.5)
                mouseY.set((e.clientY - r.top) / r.height - 0.5)
              }}
              onMouseLeave={() => {
                mouseX.set(0)
                mouseY.set(0)
              }}
              style={{ perspective: 1000 }}
              className="relative flex min-h-[250px] flex-col justify-between bg-[#F4F4F1] p-5 dark:bg-[#EAEAE6] sm:min-h-[300px] sm:p-6 md:col-span-6 md:min-h-[480px]"
            >
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13] shadow-sm">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: catMeta.accentHex }}
                  />
                  {catMeta.label}
                  {product.subcategory ? ` / ${product.subcategory}` : ''}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-[#0E0F13] px-2.5 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    {product.badge}
                  </span>
                )}
              </div>

              <motion.div
                style={{ rotateX, rotateY }}
                className="my-3 flex flex-1 items-center justify-center sm:my-4"
              >
                <img
                  ref={imgRef}
                  src={product.image}
                  alt={product.name}
                  className="max-h-[240px] w-full object-contain drop-shadow-[0_24px_30px_rgba(14,15,19,0.12)] sm:max-h-[300px]"
                />
              </motion.div>

              <p className="font-mono-num hidden text-center text-[10px] uppercase tracking-[0.16em] text-[#0E0F13]/38 sm:block">
                Move cursor to inspect angle
              </p>
            </div>

            <div className="flex flex-col justify-between p-5 pb-[max(20px,env(safe-area-inset-bottom))] sm:p-8 md:col-span-6 md:max-h-[90vh] md:overflow-y-auto">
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

                <h2 className="mt-2 text-[23px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0E0F13] dark:text-white sm:text-[26px]">
                  {product.name}
                </h2>

                <p className="font-mono-num mt-2 text-[22px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[24px]">
                  {formatPrice(product.price)}
                </p>

                <p className="mt-3.5 text-[14px] leading-[1.65] text-[#0E0F13]/65 dark:text-white/65 sm:mt-4">
                  {product.description}
                </p>

                {product.colors.length > 0 && (
                  <div className="mt-5 sm:mt-6">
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
                                : 'border-[#0E0F13]/12 text-[#0E0F13]/65 hover:border-[#0E0F13]/30 dark:border-white/12 dark:text-white/65 dark:hover:border-white/30'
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
                  <div className="mt-5 sm:mt-6">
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

                <div className="mt-5 rounded-2xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5]/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.04] sm:mt-6">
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

              <div className="mt-6 flex items-center gap-2.5 sm:mt-7 sm:gap-3">
                <div className="flex h-12 items-center rounded-full border border-[#0E0F13]/12 bg-[#F7F7F5] px-1 dark:border-white/12 dark:bg-white/[0.06]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-9 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/12 sm:w-10"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num w-7 text-center text-[14px] font-semibold text-[#0E0F13] dark:text-white sm:w-8">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                    className="flex h-10 w-9 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/12 sm:w-10"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  onClick={() => {
                    onAddToCart(
                      product,
                      selectedColor ?? product.colors[0] ?? { name: 'Standard', hex: '#0E0F13' },
                      quantity,
                      imgRef.current,
                    )
                    onClose()
                  }}
                  className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13] px-4 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(14,15,19,0.22)] transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:gap-2 sm:px-6 sm:text-[13.5px]"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  <span>Add — {formatPrice(product.price * quantity)}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
