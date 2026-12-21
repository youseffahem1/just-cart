import { forwardRef, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeftRight, Check, Eye, Plus, Star } from 'lucide-react'
import { getCategoryMeta } from '../data/catalog'
import { CategoryMeta, Product } from '../types/store'
import { formatPrice } from '../utils/format'

interface ProductCardProps {
  product: Product
  categories: CategoryMeta[]
  onAddToCart: (product: Product, sourceEl: HTMLElement | null) => void
  onQuickView: (product: Product) => void
  isCompared?: boolean
  onToggleCompare?: (product: Product) => void
  isPreview?: boolean
}

export const ProductCard = forwardRef<HTMLElement, ProductCardProps>(
  function ProductCard(
    {
      product,
      categories,
      onAddToCart,
      onQuickView,
      isCompared = false,
      onToggleCompare,
      isPreview = false,
    },
    ref,
  ) {
    const imgRef = useRef<HTMLImageElement | null>(null)
    const catMeta = getCategoryMeta(categories, product.category)

    return (
      <motion.article
        ref={ref}
        layout={!isPreview}
        initial={isPreview ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#0E0F13]/[0.06] bg-white p-3 shadow-[0_6px_26px_rgba(14,15,19,0.035)] transition-all duration-500 hover:shadow-[0_22px_50px_-14px_rgba(14,15,19,0.12)] dark:border-white/[0.08] dark:bg-[#13151B] dark:shadow-none dark:hover:border-white/18 dark:hover:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.6)] sm:rounded-[26px] sm:p-3.5"
      >
        {/* Studio Image Pedestal (stays warm alabaster gallery frame in dark mode) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#F4F4F1] dark:bg-[#EAEAE6] sm:rounded-[20px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
          />

          {/* Badges */}
          <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap items-center gap-1.5 sm:left-3 sm:top-3">
            {product.isUserUploaded && (
              <span className="rounded-full bg-[#0E0F13] px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm">
                Uploaded
              </span>
            )}
            {product.badge && !product.isUserUploaded && (
              <span className="rounded-full bg-white/92 px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13] shadow-sm backdrop-blur-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Quick-Action Icons — always visible on mobile touch, hover-reveal on desktop */}
          {!isPreview && (
            <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5 opacity-100 transition-all duration-300 sm:right-3 sm:top-3 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => onQuickView(product)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#0E0F13] shadow-md backdrop-blur-md transition-colors hover:bg-[#0E0F13] hover:text-white"
                aria-label={`Quick view ${product.name}`}
                title="Quick View"
              >
                <Eye className="h-3.5 w-3.5" />
              </motion.button>
              {onToggleCompare && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onToggleCompare(product)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-colors ${
                    isCompared
                      ? 'bg-[#0E0F13] text-white'
                      : 'bg-white/92 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white'
                  }`}
                  aria-label={`Compare ${product.name}`}
                  title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
                >
                  {isCompared ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                  )}
                </motion.button>
              )}
            </div>
          )}

          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            onClick={() => !isPreview && onQuickView(product)}
            className={`h-full w-full object-contain p-2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isPreview ? '' : 'cursor-pointer group-hover:scale-[1.06]'
            }`}
          />

          {/* Floating Quick-Add Bar — desktop hover only so touch photos stay uncluttered */}
          {!isPreview && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAddToCart(product, imgRef.current)}
              className="absolute bottom-3 left-3 right-3 z-10 hidden translate-y-2 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13]/92 py-2.5 text-[12.5px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-[#0E0F13] group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Add to Just Cart</span>
            </motion.button>
          )}
        </div>

        {/* Product Copy & Specs */}
        <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5 sm:pt-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 truncate">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: catMeta.accentHex }}
              />
              <span className="font-mono-num truncate text-[10px] font-medium uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                {product.subcategory || product.brand || catMeta.shortLabel}
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#0E0F13]/65 dark:text-white/70">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              <span className="font-mono-num">{product.rating.toFixed(1)}</span>
            </span>
          </div>

          <h3
            onClick={() => !isPreview && onQuickView(product)}
            className={`mt-1.5 line-clamp-1 text-[16px] font-semibold tracking-[-0.02em] text-[#0E0F13] dark:text-[#F5F5F7] sm:text-[16.5px] ${
              isPreview
                ? ''
                : 'cursor-pointer decoration-[#0E0F13]/25 underline-offset-4 hover:underline dark:decoration-white/30'
            }`}
          >
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-[#0E0F13]/56 dark:text-white/56">
            {product.tagline}
          </p>

          {/* Spec Chips */}
          {product.specs.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.specs.slice(0, 3).map((spec, idx) => (
                <span
                  key={idx}
                  className="rounded-full bg-[#F4F4F1] px-2.5 py-1 text-[10.5px] font-medium text-[#0E0F13]/70 dark:bg-white/[0.07] dark:text-white/75"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}

          {/* Footer Price + Colors + Tactile Add */}
          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <div className="flex flex-col">
              <span className="font-mono-num text-[18px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                {formatPrice(product.price)}
              </span>
              <div className="mt-1 flex items-center gap-1">
                {product.colors.slice(0, 4).map((color, idx) => (
                  <span
                    key={idx}
                    title={color.name}
                    className="h-2.5 w-2.5 rounded-full border border-[#0E0F13]/15 dark:border-white/25"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              onClick={() => !isPreview && onAddToCart(product, imgRef.current)}
              disabled={isPreview}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0E0F13] text-white transition-colors hover:bg-[#1E2027] disabled:cursor-default dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:h-10 sm:w-10 sm:bg-[#F4F4F1] sm:text-[#0E0F13] sm:hover:bg-[#0E0F13] sm:hover:text-white sm:dark:bg-white/10 sm:dark:text-white sm:dark:hover:bg-white sm:dark:hover:text-[#090A0D]"
              aria-label={`Add ${product.name} to cart`}
            >
              <Plus className="h-4 w-4 stroke-[2.2]" />
            </motion.button>
          </div>
        </div>
      </motion.article>
    )
  },
)
