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
      <div className="pointer-events-none fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 z-40 w-fit max-w-[calc(100vw-20px)] -translate-x-1/2">
        <motion.div
          ref={ref}
          animate={controls}
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="carbon-glass pointer-events-auto flex items-center gap-2 rounded-full border border-white/12 p-1.5 pl-2 text-white shadow-[0_24px_55px_-12px_rgba(14,15,19,0.55)] dark:border-white/18 dark:shadow-[0_24px_60px_-10px_rgba(0,0,0,0.85)] sm:gap-3 sm:pl-3"
        >
          {/* Thumbnails Stack or Bag Icon */}
          <button
            onClick={onOpenCart}
            className="flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-2.5"
            aria-label="Open Just Cart"
          >
            {visibleThumbs.length > 0 ? (
              <div className="flex shrink-0 items-center -space-x-2.5">
                <AnimatePresence mode="popLayout">
                  {visibleThumbs.map((item, idx) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedColor.name}`}
                      initial={{ scale: 0, opacity: 0, x: -8 }}
                      animate={{ scale: 1, opacity: 1, x: 0 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className={`h-8 w-8 overflow-hidden rounded-full border-2 border-[#0E0F13] bg-[#F4F4F1] shadow-sm dark:border-[#171921] sm:h-9 sm:w-9 ${
                        idx >= 2 ? 'hidden sm:block' : 'block'
                      }`}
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
                  <span className="font-mono-num hidden h-9 w-9 items-center justify-center rounded-full border-2 border-[#0E0F13] bg-white/15 text-[11px] font-semibold dark:border-[#171921] sm:flex">
                    +{overflowCount}
                  </span>
                )}
              </div>
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/90 sm:h-9 sm:w-9">
                <ShoppingBag className="h-4 w-4" />
              </span>
            )}

            <div className="min-w-0 pr-0.5 leading-tight sm:pr-1">
              <div className="flex items-center gap-1.5">
                <span className="whitespace-nowrap text-[12px] font-semibold tracking-tight text-white sm:text-[12.5px]">
                  Just Cart
                </span>
                <span className="font-mono-num rounded-full bg-white/14 px-1.5 py-0.5 text-[10px] font-semibold text-white/95">
                  {totalCount}
                </span>
              </div>
              <p className="font-mono-num truncate text-[10.5px] text-white/62 sm:text-[11px]">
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
                className="flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-white/15 bg-white/10 px-2.5 py-2 text-[11.5px] font-medium text-white transition-colors hover:bg-white/20 sm:px-3 sm:text-[12px]"
                aria-label={`Compare ${compareCount} items`}
              >
                <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden whitespace-nowrap sm:inline">
                  Compare ({compareCount})
                </span>
                <span className="font-mono-num sm:hidden">{compareCount}</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Divider */}
          <span className="hidden h-6 w-px bg-white/12 sm:block" />

          {/* Quick Upload Button (hidden on narrow mobile since Navbar has Upload) */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenUpload}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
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
            className="flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0E0F13] shadow-sm transition-colors hover:bg-[#F0EFEA] sm:gap-1.5 sm:px-4 sm:text-[12.5px]"
          >
            <span className="whitespace-nowrap sm:hidden">Cart</span>
            <span className="hidden whitespace-nowrap sm:inline">Open Cart</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </motion.div>
      </div>
    )
  },
)
