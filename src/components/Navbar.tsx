import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Plus, ShoppingBag } from 'lucide-react'
import { CategoryMeta } from '../types/store'
import { getCategoryIcon } from '../utils/categoryIcons'

interface NavbarProps {
  categories: CategoryMeta[]
  activeCategory: string
  onSelectCategory: (id: string, scrollToCatalog?: boolean) => void
  cartCount: number
  onOpenCart: () => void
  onOpenUpload: () => void
  onOpenCreateCategory: () => void
}

export function Navbar({
  categories,
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenUpload,
  onOpenCreateCategory,
}: NavbarProps) {
  const [moreOpen, setMoreOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const primaryCats = categories.slice(0, 4)
  const extraCats = categories.slice(4)
  const isExtraActive = extraCats.some((c) => c.id === activeCategory)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-[#0E0F13]/[0.06] bg-[#F7F7F5]/82 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <button
          onClick={() => {
            onSelectCategory('all', false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Just Cart home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0F13] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <ShoppingBag className="h-4 w-4 stroke-[2.2]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-bold tracking-[-0.03em] text-[#0E0F13]">
              Just Cart
            </span>
            <span className="font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-[#0E0F13]/45">
              Showroom &amp; Market
            </span>
          </div>
        </button>

        {/* Center Category Links (Desktop) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Categories">
          {primaryCats.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id, true)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-[#0E0F13]' : 'text-[#0E0F13]/58 hover:text-[#0E0F13]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_4px_rgba(14,15,19,0.08)]"
                  />
                )}
                {cat.label}
              </button>
            )
          })}

          {/* More Categories Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`relative flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                isExtraActive || moreOpen
                  ? 'text-[#0E0F13]'
                  : 'text-[#0E0F13]/58 hover:text-[#0E0F13]'
              }`}
              aria-expanded={moreOpen}
            >
              {isExtraActive && (
                <motion.span
                  layoutId="navActivePill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_4px_rgba(14,15,19,0.08)]"
                />
              )}
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-[#0E0F13]/[0.08] bg-white/95 p-1.5 shadow-[0_24px_50px_-14px_rgba(14,15,19,0.22)] backdrop-blur-xl"
                >
                  <p className="font-mono-num px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/42">
                    More Categories
                  </p>
                  {extraCats.map((cat) => {
                    const Icon = getCategoryIcon(cat.iconKey)
                    const active = activeCategory === cat.id
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory(cat.id, true)
                          setMoreOpen(false)
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                          active
                            ? 'bg-[#0E0F13] text-white'
                            : 'text-[#0E0F13]/78 hover:bg-[#F4F4F1] hover:text-[#0E0F13]'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1 truncate">{cat.label}</span>
                        {cat.isCustom && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono-num text-[8.5px] uppercase ${
                              active ? 'bg-white/20 text-white' : 'bg-[#0E0F13]/[0.07]'
                            }`}
                          >
                            New
                          </span>
                        )}
                      </button>
                    )
                  })}
                  <div className="my-1 h-px bg-[#0E0F13]/[0.06]" />
                  <button
                    onClick={() => {
                      setMoreOpen(false)
                      onOpenCreateCategory()
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-semibold text-[#0E0F13] transition-colors hover:bg-[#F4F4F1]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Create New Category</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={onOpenUpload}
            className="flex items-center gap-1.5 rounded-full bg-[#0E0F13] px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_4px_14px_rgba(14,15,19,0.16)] transition-colors hover:bg-[#1E2027]"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Upload Goods</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={onOpenCart}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] shadow-sm transition-colors hover:border-[#0E0F13]/25"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 480, damping: 22 }}
                className="font-mono-num absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0E0F13] px-1 text-[10px] font-semibold text-white ring-2 ring-[#F7F7F5]"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  )
}
