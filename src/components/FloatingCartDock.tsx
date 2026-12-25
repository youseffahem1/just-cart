import { forwardRef, useEffect } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { ArrowLeftRight, ArrowRight, Plus, ShoppingBag, ShoppingCart } from 'lucide-react'
import { CartItem, CountryInfo } from '../types/store'
import { formatLocalPrice, formatPrice } from '../utils/format'

interface FloatingCartDockProps {
  items: CartItem[]
  totalCount: number
  subtotal: number
  country?: CountryInfo | null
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
      country,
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
        scale: [1, 1.12, 0.96, 1],
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      })
    }, [pulseSignal, controls])

    const visibleThumbs = items.slice(0, 4)
    const overflowCount = Math.max(0, items.length - 4)

    return (
      <>
        {/* ===== Mobile: round floating cart button + live total (like reference) ===== */}
        <div className="fixed bottom-[max(18px,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2 sm:hidden">
          <AnimatePresence>
            {totalCount > 0 && (
              <motion.button
                key="mobile-total"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
                onClick={onOpenCart}
                className="flex flex-col items-end rounded-2xl bg-[#0E0F13] px-3 py-1.5 text-right text-white shadow-lg active:scale-95 dark:bg-white dark:text-[#090A0D]"
              >
                <span className="text-[9.5px] font-medium uppercase tracking-[0.1em] opacity-70">
                  Total
                </span>
                <span className="font-mono-num text-[14px] font-bold leading-tight">
                  {formatPrice(subtotal)}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            id="jc-mobile-cart"
            animate={controls}
            onClick={onOpenCart}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0E0F13] bg-white text-[#0E0F13] shadow-[0_10px_28px_rgba(14,15,19,0.25)] active:scale-90 dark:border-white dark:bg-[#13151B] dark:text-white"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-6 w-6" />
            {totalCount > 0 && (
              <span className="font-mono-num absolute -right-1.5 -top-1.5 flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#F0462E] px-1.5 text-[11px] font-bold text-white ring-2 ring-white dark:ring-[#090A0D]">
                {totalCount > 99 ? '99+' : totalCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* ===== Desktop / tablet: Dynamic Island dock ===== */}
        <div className="pointer-events-none fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 z-40 hidden w-fit -translate-x-1/2 sm:block">
          <motion.div
            ref={ref}
            animate={controls}
            className="carbon-glass pointer-events-auto flex items-center gap-3 rounded-full border border-white/14 p-1.5 pl-3 text-white shadow-[0_20px_50px_-12px_rgba(14,15,19,0.55)] dark:border-white/18"
          >
            <button
              onClick={onOpenCart}
              className="flex min-w-0 items-center gap-2.5 text-left focus:outline-none"
              aria-label="Open Just Cart"
            >
              {visibleThumbs.length > 0 ? (
                <div className="flex shrink-0 items-center -space-x-2.5">
                  {visibleThumbs.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedColor.name}`}
                      className="h-9 w-9 overflow-hidden rounded-full border-2 border-[#0E0F13] bg-[#F4F4F1] dark:border-[#171921]"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-contain p-0.5"
                      />
                    </div>
                  ))}
                  {overflowCount > 0 && (
                    <span className="font-mono-num flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0E0F13] bg-white/15 text-[11px] font-semibold dark:border-[#171921]">
                      +{overflowCount}
                    </span>
                  )}
                </div>
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <ShoppingBag className="h-4 w-4" />
                </span>
              )}

              <div className="pr-1 leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12.5px] font-semibold">Just Cart</span>
                  <span className="font-mono-num rounded-full bg-white/14 px-1.5 py-0.5 text-[10px] font-semibold">
                    {totalCount}
                  </span>
                </div>
                <p className="font-mono-num text-[11px] text-white/65">
                  {totalCount > 0
                    ? `Total ${formatPrice(subtotal)}${formatLocalPrice(subtotal, country) ? ` ≈ ${formatLocalPrice(subtotal, country)}` : ''}`
                    : 'Ready to shop'}
                </p>
              </div>
            </button>

            <AnimatePresence>
              {compareCount > 0 && (
                <motion.button
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={onOpenCompare}
                  className="flex shrink-0 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[12px] font-medium hover:bg-white/20"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
                  Compare ({compareCount})
                </motion.button>
              )}
            </AnimatePresence>

            <span className="h-6 w-px bg-white/12" />

            <button
              onClick={onOpenUpload}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 hover:bg-white/20"
              aria-label="Upload new product"
            >
              <Plus className="h-4 w-4 stroke-[2.2]" />
            </button>

            <button
              onClick={onOpenCart}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] hover:bg-[#F0EFEA] active:scale-95"
            >
              <span className="whitespace-nowrap">Open Cart</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>
      </>
    )
  },
)
