import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, Plus, Sparkles, Star } from 'lucide-react'
import { getCategoryMeta, HERO_SPOTLIGHT_CATEGORIES } from '../data/catalog'
import { CategoryMeta, CountryInfo, Product } from '../types/store'
import { formatLocalPrice, formatPrice } from '../utils/format'

interface HeroSpotlightProps {
  categories: CategoryMeta[]
  products: Product[]
  activeCategory: string
  country?: CountryInfo | null
  onExplore: () => void
  onOpenUpload: () => void
  onQuickAdd: (product: Product, sourceEl: HTMLElement | null) => void
  onOpenProduct: (product: Product) => void
}

const MARQUEE_ITEMS = [
  'PHONES & ACCESSORIES',
  'ELECTRIC CARS',
  'LUXURY & SMART WATCHES',
  'GALLERY TELEVISIONS',
  'FLAGSHIP LAPTOPS',
  'STUDIO AUDIO',
  'MIRRORLESS CAMERAS',
  'NEXT-GEN GAMING',
  'SMART HOME',
  'CUSTOM CATEGORIES',
]

export function HeroSpotlight({
  categories,
  products,
  activeCategory,
  country,
  onExplore,
  onOpenUpload,
  onQuickAdd,
  onOpenProduct,
}: HeroSpotlightProps) {
  const stageCategories = HERO_SPOTLIGHT_CATEGORIES.filter((id) =>
    categories.some((c) => c.id === id),
  )
  const fallbackTabs =
    stageCategories.length > 0 ? stageCategories : categories.slice(0, 4).map((c) => c.id)

  const [spotlightCat, setSpotlightCat] = useState<string>(fallbackTabs[0] ?? 'phones')
  const [isHoveringStage, setIsHoveringStage] = useState(false)
  const [isFinePointer, setIsFinePointer] = useState(false)
  const stageImgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsFinePointer(window.matchMedia('(pointer: fine)').matches)
    }
  }, [])

  useEffect(() => {
    if (activeCategory !== 'all' && products.some((p) => p.category === activeCategory)) {
      setSpotlightCat(activeCategory)
    }
  }, [activeCategory, products])

  useEffect(() => {
    if (isHoveringStage || activeCategory !== 'all' || fallbackTabs.length < 2) return
    const timer = window.setInterval(() => {
      setSpotlightCat((prev) => {
        const idx = fallbackTabs.indexOf(prev)
        return fallbackTabs[(idx + 1) % fallbackTabs.length]
      })
    }, 5200)
    return () => window.clearInterval(timer)
  }, [isHoveringStage, activeCategory, fallbackTabs])

  const featuredProduct =
    products.find((p) => p.category === spotlightCat) ?? products[0]

  const spotlightMeta = getCategoryMeta(categories, spotlightCat)
  const auraMeta =
    activeCategory === 'all'
      ? spotlightMeta
      : getCategoryMeta(categories, activeCategory)

  // 3D mouse-driven tilt stage (only fires on fine desktop pointers)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5])
  const imgX = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-6, 6])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    if (!isFinePointer) return
    setIsHoveringStage(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section className="relative overflow-x-clip pb-0 pt-5 sm:pt-12 lg:pt-14">
      {/* Category-Reactive Ambient Aura */}
      <motion.div
        key={auraMeta.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: auraMeta.auraGradient }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="min-w-0 md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#0E0F13]/10 bg-white/90 px-3 py-1.5 shadow-sm dark:border-white/12 dark:bg-white/[0.06] sm:mb-6 sm:px-3.5"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8C6239] dark:text-amber-300" />
              <span className="font-mono-num truncate text-[10px] font-medium uppercase tracking-[0.14em] text-[#0E0F13]/75 dark:text-white/80 sm:text-[10.5px]">
                Just Cart — {categories.length} Curated Worlds
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="text-[32px] font-semibold leading-[1.06] tracking-[-0.036em] text-[#0E0F13] dark:text-[#F5F5F7] sm:text-[48px] md:text-[44px] lg:text-[60px]"
            >
              One cart for{' '}
              <span className="font-editorial text-[1.12em] font-normal italic tracking-[-0.015em]">
                everything
              </span>{' '}
              worth owning.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-lg text-[14px] leading-[1.6] text-[#0E0F13]/62 dark:text-white/62 sm:mt-5 sm:text-[16px]"
            >
              Explore flagship{' '}
              <span className="font-medium text-[#0E0F13] dark:text-white">phones</span>,{' '}
              <span className="font-medium text-[#0E0F13] dark:text-white">electric cars</span>,{' '}
              <span className="font-medium text-[#0E0F13] dark:text-white">watches</span>,{' '}
              <span className="font-medium text-[#0E0F13] dark:text-white">televisions</span>,{' '}
              <span className="font-medium text-[#0E0F13] dark:text-white">laptops</span>, and
              more — or build your own categories live.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <button
                onClick={onExplore}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13] px-3.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(14,15,19,0.16)] transition-transform duration-150 hover:bg-[#1E2027] active:scale-95 dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:h-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[14px]"
              >
                <span className="whitespace-nowrap">Explore</span>
                <span className="hidden whitespace-nowrap sm:inline">Catalog</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                onClick={onOpenUpload}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-3.5 text-[13px] font-semibold text-[#0E0F13] shadow-sm transition-transform duration-150 hover:border-[#0E0F13]/30 active:scale-95 dark:border-white/14 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/12 sm:h-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[14px]"
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">Upload Goods</span>
              </button>
            </motion.div>

            {/* Quiet Metrics Row */}
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#0E0F13]/[0.08] pt-4 dark:border-white/[0.08] sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4 sm:pt-6">
              <div>
                <p className="font-mono-num text-[19px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[22px]">
                  {categories.length}
                </p>
                <p className="text-[11px] text-[#0E0F13]/52 dark:text-white/50 sm:text-[12px]">
                  Categories
                </p>
              </div>
              <div>
                <p className="font-mono-num text-[19px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[22px]">
                  {products.length}
                </p>
                <p className="text-[11px] text-[#0E0F13]/52 dark:text-white/50 sm:text-[12px]">
                  Listings
                </p>
              </div>
              <div>
                <p className="font-mono-num text-[19px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[22px]">
                  Custom
                </p>
                <p className="text-[11px] text-[#0E0F13]/52 dark:text-white/50 sm:text-[12px]">
                  Builder Ready
                </p>
              </div>
            </div>
          </div>

          {/* Right Spatial 3D Stage */}
          <div className="min-w-0 md:col-span-6">
            <div
              onMouseEnter={() => isFinePointer && setIsHoveringStage(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={isFinePointer ? { perspective: 1200 } : undefined}
              className="relative"
            >
              <motion.div
                style={
                  isFinePointer
                    ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
                    : undefined
                }
                className="relative overflow-hidden rounded-[24px] border border-white/80 bg-[#F4F4F1] p-3 shadow-[0_24px_60px_-20px_rgba(14,15,19,0.14)] dark:border-white/[0.08] dark:bg-[#13151B] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.7)] sm:rounded-[28px] sm:p-5"
              >
                {/* Top floating meta pills */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#0E0F13] shadow-sm dark:bg-[#1C1F28]/95 dark:text-white sm:px-3">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: spotlightMeta.accentHex }}
                    />
                    <span className="truncate">{spotlightMeta.label}</span>
                  </span>

                  {featuredProduct && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#0E0F13] shadow-sm dark:bg-[#1C1F28]/95 dark:text-white">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span className="font-mono-num">{featuredProduct.rating.toFixed(1)}</span>
                    </span>
                  )}
                </div>

                {/* Animated Product Visual */}
                <button
                  onClick={() => featuredProduct && onOpenProduct(featuredProduct)}
                  className="group relative mt-2 block aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#F4F4F1] focus:outline-none dark:bg-[#EAEAE6] sm:mt-2.5 sm:aspect-[4/3] sm:rounded-[20px]"
                  aria-label={`View ${featuredProduct?.name}`}
                >
                  <AnimatePresence mode="wait">
                    {featuredProduct && (
                      <motion.img
                        key={featuredProduct.id}
                        ref={stageImgRef}
                        src={featuredProduct.image}
                        alt={featuredProduct.name}
                        decoding="async"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={isFinePointer ? { x: imgX, y: imgY } : undefined}
                        className="h-full w-full object-contain transition-transform duration-500 sm:group-hover:scale-[1.03]"
                      />
                    )}
                  </AnimatePresence>
                </button>

                {/* Bottom Product Caption + Instant Add */}
                {featuredProduct && (
                  <div className="mt-2.5 flex items-center justify-between gap-2.5 rounded-[16px] bg-white/95 p-2.5 shadow-[0_6px_20px_rgba(14,15,19,0.06)] dark:bg-[#1A1D24] dark:shadow-none sm:mt-3 sm:gap-3 sm:rounded-[20px] sm:p-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono-num truncate text-[9.5px] uppercase tracking-[0.12em] text-[#0E0F13]/48 dark:text-white/48 sm:text-[10px]">
                        {featuredProduct.brand}
                      </p>
                      <h2 className="truncate text-[13.5px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[16px]">
                        {featuredProduct.name}
                      </h2>
                      <p className="font-mono-num mt-0.5 text-[13px] font-semibold text-[#0E0F13]/85 dark:text-white/88 sm:text-[14px]">
                        {formatPrice(featuredProduct.price)}
                        {formatLocalPrice(featuredProduct.price, country) && (
                          <span className="ml-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            ≈ {formatLocalPrice(featuredProduct.price, country)}
                          </span>
                        )}
                      </p>
                    </div>

                    <button
                      onClick={() => onQuickAdd(featuredProduct, stageImgRef.current)}
                      className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#0E0F13] px-3 text-[12px] font-semibold text-white shadow-sm transition-transform duration-150 hover:bg-[#1E2027] active:scale-95 dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:h-auto sm:gap-1.5 sm:px-4 sm:py-2.5 sm:text-[12.5px]"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span className="sm:hidden">Add</span>
                      <span className="hidden sm:inline">Quick Add</span>
                    </button>
                  </div>
                )}

                {/* 4-World Switcher Pills */}
                <div className="mt-2.5 grid grid-cols-4 gap-1 rounded-full bg-[#0E0F13]/[0.045] p-1 dark:bg-white/[0.06] sm:mt-3 sm:gap-1.5">
                  {fallbackTabs.map((catId) => {
                    const meta = getCategoryMeta(categories, catId)
                    const isSelected = spotlightCat === catId
                    return (
                      <button
                        key={catId}
                        onClick={() => setSpotlightCat(catId)}
                        className={`relative truncate rounded-full px-1 py-2 text-[11px] font-semibold transition-colors sm:text-[12px] ${
                          isSelected
                            ? 'text-[#0E0F13] dark:text-[#090A0D]'
                            : 'text-[#0E0F13]/52 hover:text-[#0E0F13]/85 dark:text-white/55 dark:hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="heroWorldPill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_8px_rgba(14,15,19,0.08)]"
                          />
                        )}
                        {meta.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight GPU Marquee Strip (no blur) */}
      <div className="mt-9 overflow-hidden border-y border-[#0E0F13]/[0.06] bg-white/70 py-3 dark:border-white/[0.07] dark:bg-white/[0.02] sm:mt-12 sm:py-3.5">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="flex items-center gap-10 whitespace-nowrap font-mono-num text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#0E0F13]/52 dark:text-white/45 sm:text-[11px]"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#0E0F13]/25 dark:bg-white/25" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
