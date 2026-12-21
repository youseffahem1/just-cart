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
import { CategoryMeta, Product } from '../types/store'
import { formatPrice } from '../utils/format'

interface HeroSpotlightProps {
  categories: CategoryMeta[]
  products: Product[]
  activeCategory: string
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
  onExplore,
  onOpenUpload,
  onQuickAdd,
  onOpenProduct,
}: HeroSpotlightProps) {
  const stageCategories = HERO_SPOTLIGHT_CATEGORIES.filter((id) =>
    categories.some((c) => c.id === id),
  )
  const fallbackTabs = stageCategories.length > 0 ? stageCategories : categories.slice(0, 4).map((c) => c.id)

  const [spotlightCat, setSpotlightCat] = useState<string>(fallbackTabs[0] ?? 'phones')
  const [isHoveringStage, setIsHoveringStage] = useState(false)
  const stageImgRef = useRef<HTMLImageElement | null>(null)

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

  // 3D mouse-driven tilt stage
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6])
  const imgX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setIsHoveringStage(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section className="relative overflow-hidden pb-0 pt-10 sm:pt-12 lg:pt-14">
      {/* Category-Reactive Ambient Aura */}
      <motion.div
        key={auraMeta.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: auraMeta.auraGradient }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0E0F13]/10 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8C6239]" />
              <span className="font-mono-num text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#0E0F13]/75">
                Just Cart — {categories.length} Curated Worlds
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[40px] font-semibold leading-[1.03] tracking-[-0.038em] text-[#0E0F13] sm:text-[48px] md:text-[44px] lg:text-[60px]"
            >
              One cart for{' '}
              <span className="font-editorial text-[1.12em] font-normal italic tracking-[-0.015em]">
                everything
              </span>{' '}
              worth owning.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-lg text-[15.5px] leading-[1.65] text-[#0E0F13]/62 sm:text-[16.5px]"
            >
              Explore flagship{' '}
              <span className="font-medium text-[#0E0F13]">phones</span>,{' '}
              <span className="font-medium text-[#0E0F13]">electric cars</span>,{' '}
              <span className="font-medium text-[#0E0F13]">watches</span>,{' '}
              <span className="font-medium text-[#0E0F13]">televisions</span>,{' '}
              <span className="font-medium text-[#0E0F13]">laptops</span>,{' '}
              <span className="font-medium text-[#0E0F13]">audio</span>, and more — or
              create your own categories live.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                onClick={onExplore}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E0F13] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(14,15,19,0.18)] transition-colors hover:bg-[#1E2027]"
              >
                <span>Explore Catalog</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                onClick={onOpenUpload}
                className="inline-flex items-center gap-2 rounded-full border border-[#0E0F13]/14 bg-white/85 px-6 py-3.5 text-[14px] font-semibold text-[#0E0F13] shadow-sm backdrop-blur-md transition-colors hover:border-[#0E0F13]/30 hover:bg-white"
              >
                <Plus className="h-4 w-4" />
                <span>Upload Goods</span>
              </motion.button>
            </motion.div>

            {/* Quiet Metrics Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#0E0F13]/[0.08] pt-6"
            >
              <div>
                <p className="font-mono-num text-[22px] font-semibold tracking-tight text-[#0E0F13]">
                  {categories.length}
                </p>
                <p className="text-[12px] text-[#0E0F13]/52">Live Product Categories</p>
              </div>
              <div>
                <p className="font-mono-num text-[22px] font-semibold tracking-tight text-[#0E0F13]">
                  {products.length}
                </p>
                <p className="text-[12px] text-[#0E0F13]/52">Studio Listings</p>
              </div>
              <div>
                <p className="font-mono-num text-[22px] font-semibold tracking-tight text-[#0E0F13]">
                  Custom
                </p>
                <p className="text-[12px] text-[#0E0F13]/52">Category Builder</p>
              </div>
            </motion.div>
          </div>

          {/* Right Spatial 3D Stage */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setIsHoveringStage(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1200 }}
              className="relative"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[#F4F4F1] p-4 shadow-[0_32px_70px_-20px_rgba(14,15,19,0.16)] sm:p-5"
              >
                {/* Top floating meta pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#0E0F13] shadow-sm backdrop-blur-md">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: spotlightMeta.accentHex }}
                    />
                    {spotlightMeta.label}
                  </span>

                  {featuredProduct && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#0E0F13] shadow-sm backdrop-blur-md">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span className="font-mono-num">{featuredProduct.rating.toFixed(1)}</span>
                    </span>
                  )}
                </div>

                {/* Animated Product Visual */}
                <button
                  onClick={() => featuredProduct && onOpenProduct(featuredProduct)}
                  className="group relative mt-2 block aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#F4F4F1] focus:outline-none"
                  aria-label={`View ${featuredProduct?.name}`}
                >
                  <AnimatePresence mode="wait">
                    {featuredProduct && (
                      <motion.img
                        key={featuredProduct.id}
                        ref={stageImgRef}
                        src={featuredProduct.image}
                        alt={featuredProduct.name}
                        initial={{ opacity: 0, scale: 0.94, y: 14 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.04, y: -10 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ x: imgX, y: imgY }}
                        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </AnimatePresence>
                </button>

                {/* Bottom Product Caption + Instant Add */}
                {featuredProduct && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-[20px] bg-white/90 p-3.5 shadow-[0_8px_24px_rgba(14,15,19,0.06)] backdrop-blur-xl">
                    <div className="min-w-0">
                      <p className="font-mono-num truncate text-[10px] uppercase tracking-[0.14em] text-[#0E0F13]/48">
                        {featuredProduct.brand}
                        {featuredProduct.subcategory ? ` • ${featuredProduct.subcategory}` : ''}
                      </p>
                      <h2 className="truncate text-[15px] font-semibold tracking-tight text-[#0E0F13] sm:text-[16px]">
                        {featuredProduct.name}
                      </h2>
                      <p className="font-mono-num mt-0.5 text-[14px] font-semibold text-[#0E0F13]/85">
                        {formatPrice(featuredProduct.price)}
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      onClick={() => onQuickAdd(featuredProduct, stageImgRef.current)}
                      className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#0E0F13] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1E2027]"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>Quick Add</span>
                    </motion.button>
                  </div>
                )}

                {/* 4-World Switcher Pills */}
                <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-full bg-[#0E0F13]/[0.045] p-1">
                  {fallbackTabs.map((catId) => {
                    const meta = getCategoryMeta(categories, catId)
                    const isSelected = spotlightCat === catId
                    return (
                      <button
                        key={catId}
                        onClick={() => setSpotlightCat(catId)}
                        className={`relative rounded-full py-2 text-[12px] font-semibold transition-colors ${
                          isSelected
                            ? 'text-[#0E0F13]'
                            : 'text-[#0E0F13]/52 hover:text-[#0E0F13]/85'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="heroWorldPill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_8px_rgba(14,15,19,0.08)]"
                          />
                        )}
                        {meta.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Infinite Marquee Strip */}
      <div className="mt-12 overflow-hidden border-y border-[#0E0F13]/[0.06] bg-white/50 py-3.5 backdrop-blur-sm">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="flex items-center gap-10 whitespace-nowrap font-mono-num text-[11px] font-medium uppercase tracking-[0.18em] text-[#0E0F13]/52"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#0E0F13]/25" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
