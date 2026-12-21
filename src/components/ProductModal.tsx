import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react'
import { CATEGORY_MAP } from '../data/catalog'
import { Product, ProductColor } from '../types/store'
import { formatPrice } from '../utils/format'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (
    product: Product,
    color: ProductColor,
    quantity: number,
    sourceEl: HTMLElement | null,
  ) => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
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

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0E0F13]/45 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[30px] border border-white/60 bg-white shadow-[0_40px_100px_-20px_rgba(14,15,19,0.4)] md:grid-cols-12 md:overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0E0F13] shadow-sm backdrop-blur-md transition-colors hover:bg-[#0E0F13] hover:text-white"
              aria-label="Close quick view"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Interactive Studio Stage */}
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
              className="relative flex min-h-[280px] flex-col justify-between bg-[#F4F4F1] p-6 md:col-span-6 md:min-h-[480px]"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13] shadow-sm">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_MAP[product.category].accentHex }}
                  />
                  {CATEGORY_MAP[product.category].label}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-[#0E0F13] px-2.5 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    {product.badge}
                  </span>
                )}
              </div>

              <motion.div
                style={{ rotateX, rotateY }}
                className="my-4 flex flex-1 items-center justify-center"
              >
                <img
                  ref={imgRef}
                  src={product.image}
                  alt={product.name}
                  className="max-h-[300px] w-full object-contain drop-shadow-[0_24px_30px_rgba(14,15,19,0.12)]"
                />
              </motion.div>

              <p className="font-mono-num text-center text-[10px] uppercase tracking-[0.16em] text-[#0E0F13]/38">
                Move cursor to inspect angle
              </p>
            </div>

            {/* Right Product Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6 md:max-h-[90vh] md:overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono-num font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/48">
                    {product.brand}
                  </span>
                  <span className="text-[#0E0F13]/20">•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#0E0F13]">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="font-mono-num">{product.rating.toFixed(1)}</span>
                    <span className="text-[#0E0F13]/45">({product.reviewsCount})</span>
                  </span>
                </div>

                <h2 className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0E0F13]">
                  {product.name}
                </h2>

                <p className="font-mono-num mt-2 text-[24px] font-semibold tracking-tight text-[#0E0F13]">
                  {formatPrice(product.price)}
                </p>

                <p className="mt-4 text-[14px] leading-[1.65] text-[#0E0F13]/65">
                  {product.description}
                </p>

                {/* Color / Finish Picker */}
                {product.colors.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/48">
                      Finish:{' '}
                      <span className="text-[#0E0F13]">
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
                                ? 'border-[#0E0F13] bg-[#0E0F13]/[0.04] text-[#0E0F13]'
                                : 'border-[#0E0F13]/12 text-[#0E0F13]/65 hover:border-[#0E0F13]/30'
                            }`}
                          >
                            <span
                              className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#0E0F13]/20"
                              style={{ backgroundColor: color.hex }}
                            >
                              {isSelected && (
                                <Check
                                  className={`h-2.5 w-2.5 ${
                                    color.hex.toLowerCase() === '#eceae4' ||
                                    color.hex.toLowerCase() === '#d3d5d2' ||
                                    color.hex.toLowerCase() === '#d6ccbe' ||
                                    color.hex.toLowerCase() === '#c8ccd0' ||
                                    color.hex.toLowerCase() === '#c2c5c9'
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

                {/* Specs Grid */}
                {product.specs.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/48">
                      Highlights
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.specs.map((spec, idx) => (
                        <span
                          key={idx}
                          className="rounded-xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5] px-3 py-1.5 text-[12.5px] font-medium text-[#0E0F13]/82"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Delivery Promise */}
                <div className="mt-6 rounded-2xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5]/80 p-3.5">
                  <div className="flex items-start gap-2.5">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0E0F13]/75" />
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#0E0F13]">
                        {CATEGORY_MAP[product.category].deliveryPromise}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#0E0F13]/58">
                        {CATEGORY_MAP[product.category].deliveryDetail}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 border-t border-[#0E0F13]/[0.06] pt-2.5 text-[11.5px] text-[#0E0F13]/60">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>
                      Authentic verified item • {product.stock} available in showroom
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity & Magnetic CTA */}
              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 items-center rounded-full border border-[#0E0F13]/12 bg-[#F7F7F5] px-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num w-8 text-center text-[14px] font-semibold text-[#0E0F13]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#0E0F13] transition-colors hover:bg-white"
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
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0E0F13] px-6 text-[13.5px] font-semibold text-white shadow-[0_12px_28px_rgba(14,15,19,0.22)] transition-colors hover:bg-[#1E2027]"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  <span>Add to Cart — {formatPrice(product.price * quantity)}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
