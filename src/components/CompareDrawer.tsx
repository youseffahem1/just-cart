import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Star, X } from 'lucide-react'
import { getCategoryMeta } from '../data/catalog'
import { CategoryMeta, Product } from '../types/store'
import { formatPrice } from '../utils/format'

interface CompareDrawerProps {
  isOpen: boolean
  onClose: () => void
  categories: CategoryMeta[]
  products: Product[]
  onRemove: (productId: string) => void
  onAddToCart: (product: Product, sourceEl: HTMLElement | null) => void
}

export function CompareDrawer({
  isOpen,
  onClose,
  categories,
  products,
  onRemove,
  onAddToCart,
}: CompareDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Compare products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/50 backdrop-blur-sm dark:bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] bg-white p-5 pb-[max(20px,env(safe-area-inset-bottom))] shadow-[0_40px_100px_-20px_rgba(14,15,19,0.4)] dark:border dark:border-white/10 dark:bg-[#13151B] sm:max-h-[88vh] sm:rounded-[28px] sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between sm:mb-6">
              <div>
                <h2 className="text-[19px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[20px]">
                  Side-by-Side Comparison
                </h2>
                <p className="text-[12.5px] text-[#0E0F13]/52 dark:text-white/52">
                  Comparing {products.length} of 3 max selected items
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/12 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
                aria-label="Close comparison"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {products.length === 0 ? (
              <p className="py-12 text-center text-[14px] text-[#0E0F13]/55 dark:text-white/55">
                Tap the compare icon on any product card to add it here.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((item) => {
                  const catMeta = getCategoryMeta(categories, item.category)
                  return (
                    <div
                      key={item.id}
                      className="relative flex flex-col rounded-2xl border border-[#0E0F13]/[0.08] bg-[#F7F7F5]/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.04]"
                    >
                      <button
                        onClick={() => onRemove(item.id)}
                        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0E0F13]/55 shadow-xs hover:bg-rose-600 hover:text-white"
                        aria-label={`Remove ${item.name} from compare`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>

                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F4F1] dark:bg-[#EAEAE6]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain p-2"
                        />
                      </div>

                      <p className="font-mono-num mt-3 text-[10px] uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                        {catMeta.shortLabel} • {item.brand}
                      </p>
                      <h3 className="mt-1 text-[15px] font-semibold text-[#0E0F13] dark:text-white">
                        {item.name}
                      </h3>

                      <div className="mt-3 space-y-2 border-t border-[#0E0F13]/[0.07] pt-3 text-[12.5px] dark:border-white/[0.08]">
                        <div className="flex justify-between">
                          <span className="text-[#0E0F13]/52 dark:text-white/52">Price</span>
                          <span className="font-mono-num font-semibold text-[#0E0F13] dark:text-white">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0E0F13]/52 dark:text-white/52">Rating</span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#0E0F13] dark:text-white">
                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0E0F13]/52 dark:text-white/52">Stock</span>
                          <span className="font-mono-num text-[#0E0F13] dark:text-white">
                            {item.stock} units
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.specs.map((spec, idx) => (
                          <span
                            key={idx}
                            className="rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#0E0F13]/75 dark:bg-white/[0.08] dark:text-white/78"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => onAddToCart(item, null)}
                        className="mt-auto flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#0E0F13] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                        style={{ marginTop: 16 }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Cart
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
