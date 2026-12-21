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
      <div className="flex flex-col gap-3 rounded-[24px] border border-[#0E0F13]/[0.07] bg-white/75 p-3 shadow-[0_8px_30px_rgba(14,15,19,0.04)] backdrop-blur-xl xl:flex-row xl:items-start xl:justify-between xl:p-2.5">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-[#0E0F13]/62 hover:text-[#0E0F13]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="categoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0E0F13] shadow-sm"
                  />
                )}
                <span>{cat.shortLabel === 'All' ? 'All Goods' : cat.label}</span>
                <span
                  className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#0E0F13]/[0.06] text-[#0E0F13]/55'
                  }`}
                >
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            )
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-52">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search goods, specs..."
              className="h-10 w-full rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] pl-10 pr-9 text-[13px] leading-none text-[#0E0F13] placeholder:text-[#0E0F13]/40 transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/45 hover:bg-[#0E0F13]/10 hover:text-[#0E0F13]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex shrink-0 items-center">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 appearance-none rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] py-0 pl-9 pr-9 text-[13px] font-medium leading-[38px] text-[#0E0F13] transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Drops</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45" />
          </div>
        </div>
      </div>

      {/* Dynamic Sub-Category Ribbon */}
      <AnimatePresence initial={false}>
        {showSubcategories && (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#0E0F13]/[0.06] bg-white/65 px-3 py-2 backdrop-blur-md">
              <span className="font-mono-num mr-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/42">
                {currentMeta.shortLabel} Sub-categories:
              </span>

              <button
                onClick={() => onSelectSubcategory('all')}
                className={`relative rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                  activeSubcategory === 'all'
                    ? 'text-white'
                    : 'text-[#0E0F13]/62 hover:text-[#0E0F13]'
                }`}
              >
                {activeSubcategory === 'all' && (
                  <motion.span
                    layoutId="subcatPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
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
                    className={`relative flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      isSelected
                        ? 'font-semibold text-white'
                        : 'text-[#0E0F13]/65 hover:bg-[#0E0F13]/[0.05] hover:text-[#0E0F13]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="subcatPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ backgroundColor: currentMeta.accentHex }}
                      />
                    )}
                    <span>{sub}</span>
                    {count > 0 && (
                      <span
                        className={`font-mono-num text-[10px] ${
                          isSelected ? 'text-white/80' : 'text-[#0E0F13]/40'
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
