import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { ALL_CATEGORY_META, getCategoryMeta } from '../data/catalog'
import { CategoryMeta, SortOption } from '../types/store'

interface FilterBarProps {
  categories: CategoryMeta[]
  activeCategory: string
  onSelectCategory: (id: string) => void
  activeSubcategory: string
  onSelectSubcategory: (sub: string) => void
  categoryCounts: Record<string, number>
  subcategoryCounts: Record<string, number>
  searchQuery: string
  onSearchChange: (q: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

export function FilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  activeSubcategory,
  onSelectSubcategory,
  categoryCounts,
  subcategoryCounts,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  const allTabs = [ALL_CATEGORY_META, ...categories]
  const currentMeta = getCategoryMeta(categories, activeCategory)
  const showSubcategories =
    activeCategory !== 'all' && currentMeta.subcategories.length > 0

  return (
    <div className="space-y-2">
      {/* ===== Mobile SHEIN-style compact header bar ===== */}
      <div className="space-y-2 sm:hidden">
        {/* 1. Search bar */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search phones, cars, watches, TVs..."
            className="h-10 w-full rounded-full border-[1.5px] border-[#0E0F13] bg-white pl-4 pr-20 text-[15px] leading-none text-[#0E0F13] placeholder:text-[#0E0F13]/42 focus:outline-none dark:border-white/75 dark:bg-[#13151B] dark:text-white dark:placeholder:text-white/42"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-12 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/50 dark:text-white/55"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <span className="pointer-events-none absolute right-1 top-1/2 flex h-8 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
            <Search className="h-4 w-4" />
          </span>
        </div>

        {/* 2. Circular thumbnail categories strip (like SHEIN) */}
        <div className="no-scrollbar flex items-start gap-3 overflow-x-auto px-0.5 py-1">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            const thumb = cat.presetImage ?? '/images/phone-flagship.jpg'
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="flex w-[60px] shrink-0 flex-col items-center gap-1 text-center"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F1] p-0.5 transition-all dark:bg-[#EAEAE6] ${
                    isActive
                      ? 'ring-2 ring-[#0E0F13] ring-offset-2 ring-offset-[#F7F7F5] dark:ring-white dark:ring-offset-[#090A0D]'
                      : 'ring-1 ring-black/10'
                  }`}
                >
                  <img
                    src={thumb}
                    alt={cat.shortLabel}
                    loading="lazy"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <span
                  className={`w-full truncate text-[10.5px] leading-tight ${
                    isActive
                      ? 'font-bold text-[#0E0F13] dark:text-white'
                      : 'font-medium text-[#0E0F13]/68 dark:text-white/65'
                  }`}
                >
                  {cat.shortLabel === 'All' ? 'All' : cat.shortLabel}
                </span>
              </button>
            )
          })}
        </div>

        {/* 3. Quick Sort Strip (Recommend ▾ | Newest | Price ⇅ | Filter) */}
        <div className="flex items-center justify-between border-y border-[#0E0F13]/[0.07] bg-white/80 px-1 py-1.5 text-[12px] dark:border-white/[0.08] dark:bg-[#13151B]/90">
          <button
            onClick={() => onSortChange('featured')}
            className={`flex items-center gap-1 px-1.5 py-1 ${
              sortBy === 'featured'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/62 dark:text-white/62'
            }`}
          >
            <span>Recommend</span>
            <ChevronDown className="h-3 w-3" />
          </button>

          <button
            onClick={() => onSortChange('newest')}
            className={`px-1.5 py-1 ${
              sortBy === 'newest'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/62 dark:text-white/62'
            }`}
          >
            Newest
          </button>

          <button
            onClick={() =>
              onSortChange(sortBy === 'price-asc' ? 'price-desc' : 'price-asc')
            }
            className={`flex items-center gap-1 px-1.5 py-1 ${
              sortBy === 'price-asc' || sortBy === 'price-desc'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/62 dark:text-white/62'
            }`}
          >
            <span>Price</span>
            <ArrowUpDown className="h-3 w-3" />
          </button>

          <button
            onClick={() => {
              if (activeCategory !== 'all') onSelectCategory('all')
              else if (searchQuery) onSearchChange('')
            }}
            className="flex items-center gap-1 px-1.5 py-1 font-medium text-[#0E0F13]/72 dark:text-white/72"
          >
            <span>{activeCategory === 'all' ? 'All' : 'Reset'}</span>
            <SlidersHorizontal className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* ===== Desktop / Tablet Glass Filter Bar ===== */}
      <div className="studio-glass hidden flex-col gap-3 rounded-[24px] border border-[#0E0F13]/[0.07] p-3 shadow-[0_6px_24px_rgba(14,15,19,0.035)] dark:border-white/[0.08] dark:shadow-none sm:flex xl:flex-row xl:items-start xl:justify-between xl:p-2.5">
        <div className="flex flex-wrap items-center gap-1">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                  isActive
                    ? 'text-white dark:text-[#090A0D]'
                    : 'text-[#0E0F13]/62 hover:text-[#0E0F13] dark:text-white/62 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="categoryPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0E0F13] shadow-sm dark:bg-white"
                  />
                )}
                {cat.presetImage && (
                  <img
                    src={cat.presetImage}
                    alt=""
                    loading="lazy"
                    className="-ml-1.5 h-6 w-6 shrink-0 rounded-full bg-[#F4F4F1] object-cover ring-1 ring-black/5"
                  />
                )}
                <span>{cat.shortLabel === 'All' ? 'All Goods' : cat.label}</span>
                <span
                  className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-[#090A0D]/15 dark:text-[#090A0D]'
                      : 'bg-[#0E0F13]/[0.06] text-[#0E0F13]/55 dark:bg-white/[0.09] dark:text-white/55'
                  }`}
                >
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="relative w-52">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="h-10 w-full rounded-full border-2 border-[#0E0F13] bg-white pl-4 pr-20 text-[13px] leading-none text-[#0E0F13] placeholder:text-[#0E0F13]/40 focus:outline-none dark:border-white/70 dark:bg-[#0E1016] dark:text-white dark:placeholder:text-white/40"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-12 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/45 hover:text-[#0E0F13] dark:text-white/50 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <span className="pointer-events-none absolute right-1 top-1/2 flex h-8 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
              <Search className="h-4 w-4" />
            </span>
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 appearance-none rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] py-0 pl-9 pr-9 text-[13px] font-medium leading-[38px] text-[#0E0F13] transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0E1016] dark:text-white"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Low → High</option>
              <option value="price-desc">High → Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
          </div>
        </div>
      </div>

      {/* Dynamic Sub-Category Ribbon */}
      <AnimatePresence initial={false}>
        {showSubcategories && (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="no-scrollbar isolate flex flex-nowrap items-center gap-1.5 overflow-x-auto rounded-xl border border-[#0E0F13]/[0.06] bg-white/85 px-2.5 py-1.5 dark:border-white/[0.08] dark:bg-[#13151B]/90 sm:flex-wrap sm:overflow-visible sm:rounded-2xl sm:px-3 sm:py-2">
              <button
                onClick={() => onSelectSubcategory('all')}
                className={`relative shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors sm:px-3 sm:text-[12px] ${
                  activeSubcategory === 'all'
                    ? 'text-white'
                    : 'text-[#0E0F13]/62 hover:text-[#0E0F13] dark:text-white/62 dark:hover:text-white'
                }`}
              >
                {activeSubcategory === 'all' && (
                  <motion.span
                    layoutId="subcatPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ backgroundColor: currentMeta.accentHex }}
                  />
                )}
                All {currentMeta.shortLabel}
              </button>

              {currentMeta.subcategories.map((sub) => {
                const isSelected = activeSubcategory === sub
                const count = subcategoryCounts[sub] ?? 0
                return (
                  <button
                    key={sub}
                    onClick={() => onSelectSubcategory(sub)}
                    className={`relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors sm:px-3 sm:text-[12px] ${
                      isSelected
                        ? 'font-semibold text-white'
                        : 'text-[#0E0F13]/65 hover:bg-[#0E0F13]/[0.05] dark:text-white/65 dark:hover:bg-white/[0.07]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="subcatPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ backgroundColor: currentMeta.accentHex }}
                      />
                    )}
                    <span>{sub}</span>
                    {count > 0 && (
                      <span
                        className={`font-mono-num text-[10px] ${
                          isSelected ? 'text-white/80' : 'text-[#0E0F13]/40 dark:text-white/40'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
