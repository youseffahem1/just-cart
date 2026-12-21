import { motion } from 'framer-motion'
import { Plus, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '../data/catalog'
import { CategoryId } from '../types/store'

interface NavbarProps {
  activeCategory: CategoryId
  onSelectCategory: (id: CategoryId, scrollToCatalog?: boolean) => void
  cartCount: number
  onOpenCart: () => void
  onOpenUpload: () => void
}

export function Navbar({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenUpload,
}: NavbarProps) {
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
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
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
                {cat.label === 'Phones & Accessories' ? 'Phones & Acc.' : cat.label}
              </button>
            )
          })}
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
