import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown, ChevronDown, Search, X } from 'lucide-react'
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
    <div className="space-y-2.5">
      <div className="studio-glass flex flex-col gap-2.5 rounded-[20px] border border-[#0E0F13]/[0.07] p-2.5 shadow-[0_6px_24px_rgba(14,15,19,0.035)] dark:border-white/[0.08] dark:shadow-none sm:gap-3 sm:rounded-[24px] sm:p-3 xl:flex-row xl:items-start xl:justify-between xl:p-2.5">
        {/* Category Tabs — single swipeable row on mobile, wraps cleanly on sm+ */}
        <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors sm:px-3.5 sm:py-2 sm:text-[12.5px] ${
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

        {/* Search + Sort side-by-side in ONE compact row on mobile */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="relative min-w-0 flex-1 sm:w-52">
            <span className="pointer-events-none absolute right-1 top-1/2 flex h-8 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="h-10 w-full rounded-full border-2 border-[#0E0F13] bg-white pl-4 pr-20 text-[16px] leading-none text-[#0E0F13] placeholder:text-[#0E0F13]/40 focus:outline-none dark:border-white/70 dark:bg-[#0E1016] dark:text-white dark:placeholder:text-white/40 sm:text-[13px]"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-12 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/45 hover:bg-[#0E0F13]/10 hover:text-[#0E0F13] dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex w-[124px] shrink-0 items-center sm:w-auto">
            <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45 sm:left-3.5" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 w-full appearance-none rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] py-0 pl-8 pr-7 text-[13px] font-medium leading-[38px] text-[#0E0F13] transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0E1016] dark:text-white dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:w-auto sm:pl-9 sm:pr-9"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Low → High</option>
              <option value="price-desc">High → Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45 sm:right-3" />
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#0E0F13]/[0.06] bg-white/85 px-3 py-2 dark:border-white/[0.08] dark:bg-[#13151B]/90 sm:flex-wrap sm:overflow-visible">
              <span className="font-mono-num mr-1 shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/42 dark:text-white/45">
                {currentMeta.shortLabel}:
              </span>

              <button
                onClick={() => onSelectSubcategory('all')}
                className={`relative shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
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
                    className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      isSelected
                        ? 'font-semibold text-white'
                        : 'text-[#0E0F13]/65 hover:bg-[#0E0F13]/[0.05] hover:text-[#0E0F13] dark:text-white/65 dark:hover:bg-white/[0.07] dark:hover:text-white'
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
