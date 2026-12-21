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
        initial={isPreview ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[#0E0F13]/[0.06] bg-white p-3 shadow-[0_4px_20px_rgba(14,15,19,0.035)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-14px_rgba(14,15,19,0.12)] dark:border-white/[0.08] dark:bg-[#13151B] dark:shadow-none dark:hover:border-white/18 sm:rounded-[26px] sm:p-3.5"
      >
        {/* Studio Image Pedestal */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#F4F4F1] dark:bg-[#EAEAE6] sm:aspect-[4/3] sm:rounded-[20px]">
          {/* Subtle sheen sweep — desktop hover only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full sm:block"
          />

          {/* Badges (no nested blur for 60-120fps scroll) */}
          <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap items-center gap-1.5 sm:left-3 sm:top-3">
            {product.isUserUploaded && (
              <span className="rounded-full bg-[#0E0F13] px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm">
                Uploaded
              </span>
            )}
            {product.badge && !product.isUserUploaded && (
              <span className="rounded-full bg-white/95 px-2.5 py-1 font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13] shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          {/* Quick-Action Icons */}
          {!isPreview && (
            <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5 opacity-100 transition-opacity duration-200 sm:right-3 sm:top-3 sm:opacity-0 sm:group-hover:opacity-100">
              <button
                onClick={() => onQuickView(product)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#0E0F13] shadow-sm transition-colors hover:bg-[#0E0F13] hover:text-white active:scale-90"
                aria-label={`Quick view ${product.name}`}
                title="Quick View"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              {onToggleCompare && (
                <button
                  onClick={() => onToggleCompare(product)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors active:scale-90 ${
                    isCompared
                      ? 'bg-[#0E0F13] text-white'
                      : 'bg-white/95 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white'
                  }`}
                  aria-label={`Compare ${product.name}`}
                  title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
                >
                  {isCompared ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
            </div>
          )}

          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onClick={() => !isPreview && onQuickView(product)}
            className={`h-full w-full object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isPreview ? '' : 'cursor-pointer sm:group-hover:scale-[1.05]'
            }`}
          />

          {/* Floating Quick-Add Bar — desktop hover only */}
          {!isPreview && (
            <button
              onClick={() => onAddToCart(product, imgRef.current)}
              className="absolute bottom-3 left-3 right-3 z-10 hidden translate-y-2 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13]/95 py-2.5 text-[12.5px] font-semibold text-white opacity-0 shadow-lg transition-all duration-200 hover:bg-[#0E0F13] active:scale-95 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Add to Just Cart</span>
            </button>
          )}
        </div>

        {/* Product Copy & Specs */}
        <div className="flex flex-1 flex-col px-1 pb-0.5 pt-3 sm:px-1.5 sm:pb-1 sm:pt-4">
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
            className={`mt-1 line-clamp-1 text-[16px] font-semibold tracking-[-0.02em] text-[#0E0F13] dark:text-[#F5F5F7] sm:mt-1.5 sm:text-[16.5px] ${
              isPreview
                ? ''
                : 'cursor-pointer decoration-[#0E0F13]/25 underline-offset-4 hover:underline dark:decoration-white/30'
            }`}
          >
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-[13px] leading-[1.48] text-[#0E0F13]/56 dark:text-white/56">
            {product.tagline}
          </p>

          {/* Spec Chips */}
          {product.specs.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">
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
          <div className="mt-auto flex items-center justify-between gap-2 pt-3.5 sm:pt-4">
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

            <button
              onClick={() => !isPreview && onAddToCart(product, imgRef.current)}
              disabled={isPreview}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0E0F13] text-white transition-transform duration-150 hover:bg-[#1E2027] active:scale-90 disabled:cursor-default dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:h-10 sm:w-10 sm:bg-[#F4F4F1] sm:text-[#0E0F13] sm:hover:bg-[#0E0F13] sm:hover:text-white sm:dark:bg-white/10 sm:dark:text-white sm:dark:hover:bg-white sm:dark:hover:text-[#090A0D]"
              aria-label={`Add ${product.name} to cart`}
            >
              <Plus className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>
        </div>
      </motion.article>
    )
  },
)
