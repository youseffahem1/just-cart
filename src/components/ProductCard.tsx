import { forwardRef, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeftRight, Check, Eye, Plus, ShoppingCart, Star } from 'lucide-react'
import { getCategoryMeta } from '../data/catalog'
import { CategoryMeta, CountryInfo, Product } from '../types/store'
import { formatLocalPrice } from '../utils/format'

interface ProductCardProps {
  product: Product
  categories: CategoryMeta[]
  country?: CountryInfo | null
  index?: number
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
      country,
      index = 0,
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
    const localPrice = formatLocalPrice(product.price, country)

    return (
      <motion.article
        ref={ref}
        initial={
          isPreview
            ? false
            : { opacity: 0, y: 28, scale: 0.86 }
        }
        whileInView={
          isPreview
            ? undefined
            : { opacity: 1, y: 0, scale: 1 }
        }
        animate={isPreview ? { opacity: 1, y: 0, scale: 1 } : undefined}
        viewport={isPreview ? undefined : { once: true, amount: 0.08 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{
          duration: 0.52,
          delay: isPreview ? 0 : Math.min((index % 4) * 0.045, 0.14),
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ willChange: 'transform, opacity' }}
        className="group relative flex flex-col overflow-hidden rounded-[10px] border border-[#0E0F13]/[0.06] bg-white shadow-[0_1px_6px_rgba(14,15,19,0.04)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-14px_rgba(14,15,19,0.12)] dark:border-white/[0.08] dark:bg-[#13151B] dark:shadow-none sm:rounded-[26px] sm:p-3.5"
      >
        {/* Image */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#F4F4F1] dark:bg-[#EAEAE6] sm:aspect-[4/3] sm:rounded-[20px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full sm:block"
          />

          <div className="absolute left-2 top-2 z-10 flex flex-wrap items-center gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
            {product.isUserUploaded ? (
              <span className="rounded-md bg-[#0E0F13] px-1.5 py-0.5 font-mono-num text-[8.5px] font-semibold uppercase tracking-[0.08em] text-white sm:rounded-full sm:px-2.5 sm:py-1 sm:text-[9.5px]">
                Uploaded
              </span>
            ) : (
              product.badge && (
                <span className="rounded-md bg-[#F0462E] px-1.5 py-0.5 font-mono-num text-[8.5px] font-semibold uppercase tracking-[0.08em] text-white sm:rounded-full sm:bg-white/95 sm:px-2.5 sm:py-1 sm:text-[9.5px] sm:text-[#0E0F13]">
                  {product.badge}
                </span>
              )
            )}
          </div>

          {/* Mobile vertical color-dots pill (like SHEIN) */}
          {product.colors.length > 0 && (
            <div className="absolute bottom-2 right-2 z-10 flex flex-col gap-1 rounded-full bg-white/90 p-1 shadow-xs sm:hidden">
              {product.colors.slice(0, 3).map((color, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          )}

          {!isPreview && (
            <div className="absolute right-3 top-3 z-10 hidden flex-col gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:flex">
              <button
                onClick={() => onQuickView(product)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#0E0F13] shadow-sm transition-colors hover:bg-[#0E0F13] hover:text-white"
                aria-label={`Quick view ${product.name}`}
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              {onToggleCompare && (
                <button
                  onClick={() => onToggleCompare(product)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
                    isCompared
                      ? 'bg-[#0E0F13] text-white'
                      : 'bg-white/95 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white'
                  }`}
                  aria-label={`Compare ${product.name}`}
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
            className={`h-full w-full object-contain p-1.5 transition-transform duration-500 sm:p-2 ${
              isPreview ? '' : 'cursor-pointer sm:group-hover:scale-[1.05]'
            }`}
          />

          {/* Mobile vertical color-dots pill (like SHEIN) */}
          {product.colors.length > 0 && (
            <div className="absolute bottom-2 right-2 z-10 flex flex-col gap-1 rounded-full bg-white/90 p-1 shadow-xs sm:hidden">
              {product.colors.slice(0, 3).map((color, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          )}

          {!isPreview && (
            <button
              onClick={() => onAddToCart(product, imgRef.current)}
              className="absolute bottom-3 left-3 right-3 z-10 hidden translate-y-2 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13]/95 py-2.5 text-[12.5px] font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Add to Just Cart</span>
            </button>
          )}
        </div>

        {/* Mobile collection strip (like the reference) */}
        <div
          className="truncate px-2 py-1 text-[10.5px] font-semibold text-white sm:hidden"
          style={{
            background: `linear-gradient(90deg, ${catMeta.accentHex}, ${catMeta.accentHex}bb)`,
          }}
        >
          {product.subcategory || catMeta.label}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col px-2 pb-2 pt-1.5 sm:px-1.5 sm:pb-1 sm:pt-4">
          <div className="hidden items-center justify-between gap-2 sm:flex">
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

          <p className="truncate font-mono-num text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#0E0F13]/45 dark:text-white/45 sm:hidden">
            {product.brand}
          </p>

          <h3
            onClick={() => !isPreview && onQuickView(product)}
            className="mt-0.5 line-clamp-1 cursor-pointer text-[13px] font-semibold tracking-[-0.01em] text-[#0E0F13] dark:text-[#F5F5F7] sm:mt-1.5 sm:text-[16.5px]"
          >
            {product.name}
          </h3>

          <p className="mt-1 hidden line-clamp-2 text-[13px] leading-[1.48] text-[#0E0F13]/56 dark:text-white/56 sm:block">
            {product.tagline}
          </p>

          {product.specs.length > 0 && (
            <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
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

          {/* Price + Add to cart */}
          <div className="mt-auto flex items-center justify-between gap-1.5 pt-1.5 sm:pt-4">
            <div className="min-w-0">
              <p className="font-mono-num truncate font-bold tracking-tight text-[#0E0F13] dark:text-white">
                <span className="align-top text-[11px] sm:text-[13px]">$</span>
                <span className="text-[17px] sm:text-[19px]">
                  {product.price.toLocaleString('en-US')}
                </span>
              </p>
              {localPrice && (
                <p className="font-mono-num truncate text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 sm:text-[11px]">
                  ≈ {localPrice}
                </p>
              )}
              <div className="mt-1 hidden items-center gap-1 sm:flex">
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0E0F13]/15 bg-[#F4F4F1] text-[#0E0F13] transition-transform duration-150 active:scale-90 disabled:cursor-default dark:border-white/15 dark:bg-white/10 dark:text-white sm:h-10 sm:w-10 sm:rounded-full sm:border-0 sm:hover:bg-[#0E0F13] sm:hover:text-white sm:dark:hover:bg-white sm:dark:hover:text-[#090A0D]"
              aria-label={`Add ${product.name} to cart`}
            >
              <span className="relative sm:hidden">
                <ShoppingCart className="h-[18px] w-[18px]" />
                <Plus className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 stroke-[3.5]" />
              </span>
              <Plus className="hidden h-4 w-4 stroke-[2.2] sm:block" />
            </button>
          </div>
        </div>
      </motion.article>
    )
  },
)
