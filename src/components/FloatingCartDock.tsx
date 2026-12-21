import { forwardRef, useEffect } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { ArrowLeftRight, ArrowRight, Plus, ShoppingBag } from 'lucide-react'
import { CartItem } from '../types/store'
import { formatPrice } from '../utils/format'

interface FloatingCartDockProps {
  items: CartItem[]
  totalCount: number
  subtotal: number
  compareCount: number
  pulseSignal: number
  onOpenCart: () => void
  onOpenUpload: () => void
  onOpenCompare: () => void
}

export const FloatingCartDock = forwardRef<HTMLDivElement, FloatingCartDockProps>(
  function FloatingCartDock(
    {
      items,
      totalCount,
      subtotal,
      compareCount,
      pulseSignal,
      onOpenCart,
      onOpenUpload,
      onOpenCompare,
    },
    ref,
  ) {
    const controls = useAnimationControls()

    useEffect(() => {
      if (pulseSignal === 0) return
      controls.start({
        scale: [1, 1.07, 0.97, 1],
        y: [0, -5, 0],
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      })
    }, [pulseSignal, controls])

    const visibleThumbs = items.slice(0, 4)
    const overflowCount = Math.max(0, items.length - 4)

    return (
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-40 w-[calc(100%-24px)] max-w-fit -translate-x-1/2">
        <motion.div
          ref={ref}
          animate={controls}
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="carbon-glass pointer-events-auto flex items-center gap-2 rounded-full border border-white/12 p-1.5 pl-2.5 text-white shadow-[0_24px_55px_-12px_rgba(14,15,19,0.55)] sm:gap-3 sm:pl-3"
        >
          {/* Thumbnails Stack or Bag Icon */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="Open Just Cart"
          >
            {visibleThumbs.length > 0 ? (
              <div className="flex items-center -space-x-2.5">
                <AnimatePresence mode="popLayout">
                  {visibleThumbs.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedColor.name}`}
                      initial={{ scale: 0, opacity: 0, x: -8 }}
                      animate={{ scale: 1, opacity: 1, x: 0 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="h-9 w-9 overflow-hidden rounded-full border-2 border-[#0E0F13] bg-[#F4F4F1] shadow-sm"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-contain p-0.5"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
                {overflowCount > 0 && (
                  <span className="font-mono-num flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0E0F13] bg-white/15 text-[11px] font-semibold">
                    +{overflowCount}
                  </span>
                )}
              </div>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/90">
                <ShoppingBag className="h-4 w-4" />
              </span>
            )}

            <div className="pr-1 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-semibold tracking-tight text-white">
                  Just Cart
                </span>
                <span className="font-mono-num rounded-full bg-white/12 px-1.5 py-0.5 text-[10px] font-semibold text-white/90">
                  {totalCount}
                </span>
              </div>
              <p className="font-mono-num text-[11px] text-white/60">
                {totalCount > 0 ? formatPrice(subtotal) : 'Ready to shop'}
              </p>
            </div>
          </button>

          {/* Optional Compare Pill */}
          <AnimatePresence>
            {compareCount > 0 && (
              <motion.button
                initial={{ width: 0, opacity: 0, scale: 0.85 }}
                animate={{ width: 'auto', opacity: 1, scale: 1 }}
                exit={{ width: 0, opacity: 0, scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                onClick={onOpenCompare}
                className="flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">Compare ({compareCount})</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Divider */}
          <span className="hidden h-6 w-px bg-white/12 sm:block" />

          {/* Quick Upload Button */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenUpload}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            title="Upload Goods"
            aria-label="Upload new product"
          >
            <Plus className="h-4 w-4 stroke-[2.2]" />
          </motion.button>

          {/* Open Cart CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] shadow-sm transition-colors hover:bg-[#F0EFEA]"
          >
            <span className="whitespace-nowrap">Open Cart</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </motion.div>
      </div>
    )
  },
)
