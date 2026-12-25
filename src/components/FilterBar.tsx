import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronDown,
  Globe,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { ALL_CATEGORY_META, getCategoryMeta } from '../data/catalog'
import { COUNTRIES } from '../data/countries'
import { CategoryMeta, SortOption } from '../types/store'

export type PriceRangeFilter = 'all' | 'under-500' | '500-2000' | '2000-plus'

interface FilterBarProps {
  categories: CategoryMeta[]
  activeCategory: string
  onSelectCategory: (id: string) => void
  activeSubcategory: string
  onSelectSubcategory: (sub: string) => void
  priceRange: PriceRangeFilter
  onPriceRangeChange: (range: PriceRangeFilter) => void
  countryCode: string
  onChangeCountry: (code: string) => void
  onResetAll: () => void
  categoryCounts: Record<string, number>
  subcategoryCounts: Record<string, number>
  searchQuery: string
  onSearchChange: (q: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

const PRICE_RANGE_OPTIONS: { id: PriceRangeFilter; label: string }[] = [
  { id: 'all', label: 'Any Price' },
  { id: 'under-500', label: 'Under $500' },
  { id: '500-2000', label: '$500 – $2,000' },
  { id: '2000-plus', label: '$2,000+' },
]

const SEARCH_HINTS = [
  'Search flagship phones...',
  'Search electric cars...',
  'Search titanium watches...',
  'Search 8K televisions...',
  'Search studio laptops...',
]

export function FilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  activeSubcategory,
  onSelectSubcategory,
  priceRange,
  onPriceRangeChange,
  countryCode,
  onChangeCountry,
  onResetAll,
  categoryCounts,
  subcategoryCounts,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [hintIdx, setHintIdx] = useState(0)
  const mobileSearchRef = useRef<HTMLInputElement | null>(null)
  const desktopSearchRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (searchQuery || searchFocused) return
    const timer = window.setInterval(() => {
      setHintIdx((i) => (i + 1) % SEARCH_HINTS.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [searchQuery, searchFocused])

  const allTabs = [ALL_CATEGORY_META, ...categories]
  const currentMeta = getCategoryMeta(categories, activeCategory)
  const showSubcategories =
    activeCategory !== 'all' && currentMeta.subcategories.length > 0

  // Exclude searchQuery so typing in Search never triggers a badge on Filter
  const activeFiltersCount =
    (activeCategory !== 'all' ? 1 : 0) +
    (activeSubcategory !== 'all' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0)

  const handleSearchAction = (ref: React.RefObject<HTMLInputElement | null>) => {
    ref.current?.focus()
  }

  return (
    <div className="space-y-2">
      {/* ===== Mobile SHEIN-style compact header bar ===== */}
      <div className="space-y-2 sm:hidden">
        {/* 1. Sleek Animated Pill Search Bar */}
        <motion.div
          animate={{ scale: searchFocused ? 1.01 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="relative"
        >
          <input
            ref={mobileSearchRef}
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search goods"
            className={`h-10 w-full rounded-full border-[1.5px] bg-white pl-4 pr-20 text-[15px] leading-none text-[#0E0F13] transition-shadow duration-200 focus:outline-none dark:bg-[#13151B] dark:text-white ${
              searchFocused
                ? 'border-[#0E0F13] shadow-[0_0_0_4px_rgba(14,15,19,0.08)] dark:border-white dark:shadow-[0_0_0_4px_rgba(255,255,255,0.1)]'
                : 'border-[#0E0F13]/80 shadow-[0_2px_10px_rgba(14,15,19,0.04)] dark:border-white/60'
            }`}
          />
          {/* Animated rotating placeholder */}
          {!searchQuery && (
            <div className="pointer-events-none absolute inset-y-0 left-4 right-20 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={hintIdx}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate text-[13.5px] text-[#0E0F13]/42 dark:text-white/42"
                >
                  {SEARCH_HINTS[hintIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                type="button"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={() => onSearchChange('')}
                className="absolute right-12 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/50 hover:text-[#0E0F13] dark:text-white/55 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            animate={{ scale: searchFocused ? 1.04 : 1 }}
            onClick={() => handleSearchAction(mobileSearchRef)}
            aria-label="Focus search"
            className="absolute right-1 top-1/2 flex h-8 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]"
          >
            <Search className="h-4 w-4" />
          </motion.button>
        </motion.div>

        {/* 2. Circular Thumbnail Categories Strip */}
        <div className="no-scrollbar flex items-start gap-2.5 overflow-x-auto px-0.5 py-1">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            const thumb = cat.presetImage ?? '/images/phone-flagship.jpg'
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="flex w-[60px] shrink-0 flex-col items-center gap-1 text-center transition-transform active:scale-95"
              >
                <span
                  className={`relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F1] p-1 transition-all dark:bg-[#EAEAE6] ${
                    isActive
                      ? 'ring-2 ring-[#0E0F13] ring-offset-2 ring-offset-[#F7F7F5] shadow-sm dark:ring-white dark:ring-offset-[#090A0D]'
                      : 'ring-1 ring-black/10'
                  }`}
                >
                  <img
                    src={thumb}
                    alt={cat.shortLabel}
                    loading="lazy"
                    decoding="async"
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

        {/* 3. Quick Sort + Working Filter Bar (Recommend | Newest | Price ⇅ | Filter) */}
        <div className="flex items-center justify-between rounded-xl border border-[#0E0F13]/[0.07] bg-white/95 px-2 py-1 text-[12px] shadow-xs dark:border-white/[0.08] dark:bg-[#13151B]">
          <button
            type="button"
            onClick={() => onSortChange('featured')}
            className={`flex items-center gap-1 rounded-lg px-2 py-1.5 transition-colors ${
              sortBy === 'featured'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/60 dark:text-white/60'
            }`}
          >
            <span>Recommend</span>
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          <button
            type="button"
            onClick={() => onSortChange('newest')}
            className={`rounded-lg px-2 py-1.5 transition-colors ${
              sortBy === 'newest'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/60 dark:text-white/60'
            }`}
          >
            Newest
          </button>

          <button
            type="button"
            onClick={() =>
              onSortChange(sortBy === 'price-asc' ? 'price-desc' : 'price-asc')
            }
            className={`flex items-center gap-1 rounded-lg px-2 py-1.5 transition-colors ${
              sortBy === 'price-asc' || sortBy === 'price-desc'
                ? 'font-bold text-[#0E0F13] dark:text-white'
                : 'font-medium text-[#0E0F13]/60 dark:text-white/60'
            }`}
          >
            <span>Price</span>
            {sortBy === 'price-asc' ? (
              <ArrowUp className="h-3 w-3" />
            ) : sortBy === 'price-desc' ? (
              <ArrowDown className="h-3 w-3" />
            ) : (
              <ArrowUpDown className="h-3 w-3 opacity-70" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setFilterDrawerOpen((v) => !v)}
            className={`flex items-center gap-1 rounded-lg px-2 py-1.5 transition-colors ${
              filterDrawerOpen || activeFiltersCount > 0
                ? 'bg-[#0E0F13] font-semibold text-white dark:bg-white dark:text-[#090A0D]'
                : 'font-medium text-[#0E0F13]/75 dark:text-white/75'
            }`}
          >
            <span>Filter</span>
            {activeFiltersCount > 0 ? (
              <span className="font-mono-num flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F0462E] px-1 text-[9.5px] font-bold text-white">
                {activeFiltersCount}
              </span>
            ) : (
              <SlidersHorizontal className="h-3 w-3" />
            )}
          </button>
        </div>

        {/* Mobile Expandable Filter Panel (Category, Price Range, Reset) */}
        <AnimatePresence initial={false}>
          {filterDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-3.5 rounded-2xl border border-[#0E0F13]/[0.08] bg-white p-3.5 shadow-md dark:border-white/[0.1] dark:bg-[#13151B]">
                {/* Currency / Country Switcher inside Mobile Filter Panel */}
                <div>
                  <p className="font-mono-num mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/50 dark:text-white/50">
                    <Globe className="h-3 w-3" />
                    Currency / Country
                  </p>
                  <div className="relative">
                    <select
                      value={countryCode}
                      onChange={(e) => onChangeCountry(e.target.value)}
                      aria-label="Select display currency"
                      className="h-10 w-full appearance-none rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] pl-3.5 pr-9 text-[15px] font-medium text-[#0E0F13] focus:outline-none dark:border-white/14 dark:bg-[#0B0D12] dark:text-white"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} ({c.currencyCode})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
                  </div>
                </div>

                <div>
                  <p className="font-mono-num mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/50 dark:text-white/50">
                    Price Range
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRICE_RANGE_OPTIONS.map((opt) => {
                      const active = priceRange === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onPriceRangeChange(opt.id)}
                          className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                              : 'bg-[#F4F4F1] text-[#0E0F13]/72 dark:bg-white/[0.08] dark:text-white/75'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono-num mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/50 dark:text-white/50">
                    Category
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {allTabs.map((cat) => {
                      const active = activeCategory === cat.id
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => onSelectCategory(cat.id)}
                          className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                              : 'bg-[#F4F4F1] text-[#0E0F13]/72 dark:bg-white/[0.08] dark:text-white/75'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                          <span>{cat.shortLabel === 'All' ? 'All Goods' : cat.label}</span>
                          <span className="font-mono-num text-[10px] opacity-65">
                            ({categoryCounts[cat.id] ?? 0})
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#0E0F13]/[0.06] pt-2.5 dark:border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll()
                      setFilterDrawerOpen(false)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 px-3.5 py-1.5 text-[12px] font-semibold text-[#0E0F13]/75 dark:border-white/14 dark:text-white/75"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset All
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterDrawerOpen(false)}
                    className="rounded-full bg-[#0E0F13] px-5 py-1.5 text-[12px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ===== Desktop / Tablet Glass Filter Bar ===== */}
      <div className="studio-glass hidden flex-col gap-3 rounded-[24px] border border-[#0E0F13]/[0.07] p-3 shadow-[0_6px_24px_rgba(14,15,19,0.035)] dark:border-white/[0.08] dark:shadow-none sm:flex xl:flex-row xl:items-start xl:justify-between xl:p-2.5">
        <div className="isolate flex flex-wrap items-center gap-1">
          {allTabs.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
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
                    className="-ml-1.5 h-6 w-6 shrink-0 rounded-full bg-[#F4F4F1] object-contain ring-1 ring-black/5"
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
              ref={desktopSearchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="h-10 w-full rounded-full border-2 border-[#0E0F13] bg-white pl-4 pr-20 text-[13px] leading-none text-[#0E0F13] placeholder:text-[#0E0F13]/40 focus:outline-none dark:border-white/70 dark:bg-[#0E1016] dark:text-white dark:placeholder:text-white/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-12 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0E0F13]/45 hover:text-[#0E0F13] dark:text-white/50 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => handleSearchAction(desktopSearchRef)}
              aria-label="Focus search"
              className="absolute right-1 top-1/2 flex h-8 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-emerald-600 dark:text-emerald-400" />
            <select
              value={countryCode}
              onChange={(e) => onChangeCountry(e.target.value)}
              aria-label="Select currency"
              className="h-10 appearance-none rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] py-0 pl-8 pr-8 text-[12.5px] font-semibold leading-[38px] text-[#0E0F13] transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0E1016] dark:text-white dark:focus:border-white/30 dark:focus:bg-[#171A22]"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.currencyCode}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 appearance-none rounded-full border border-[#0E0F13]/10 bg-[#F7F7F5] py-0 pl-9 pr-9 text-[13px] font-medium leading-[38px] text-[#0E0F13] transition-colors focus:border-[#0E0F13]/30 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0E1016] dark:text-white dark:focus:border-white/30 dark:focus:bg-[#171A22]"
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
                type="button"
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
                    type="button"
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
