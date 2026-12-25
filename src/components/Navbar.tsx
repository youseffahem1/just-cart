import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle, Moon, Plus, Shield, ShoppingBag, Sun, User, Wallet } from 'lucide-react'
import { AppUser, CategoryMeta } from '../types/store'
import { getCountryByCode } from '../data/countries'
import { getCategoryIcon } from '../utils/categoryIcons'
import { formatPrice } from '../utils/format'

interface NavbarProps {
  categories: CategoryMeta[]
  activeCategory: string
  onSelectCategory: (id: string, scrollToCatalog?: boolean) => void
  cartCount: number
  onOpenCart: () => void
  onOpenUpload: () => void
  onOpenCreateCategory: () => void
  theme: 'light' | 'dark'
  onToggleTheme: (e: React.MouseEvent<HTMLButtonElement>) => void
  user: AppUser | null
  onOpenAuth: () => void
  onOpenWallet: () => void
  onOpenChat: () => void
  onOpenAdmin: () => void
}

export function Navbar({
  categories,
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenUpload,
  onOpenCreateCategory,
  theme,
  onToggleTheme,
  user,
  onOpenAuth,
  onOpenWallet,
  onOpenChat,
  onOpenAdmin,
}: NavbarProps) {
  const [moreOpen, setMoreOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const country = user ? getCountryByCode(user.countryCode) : null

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
    <header className="sticky top-0 z-30 border-b border-[#0E0F13]/[0.06] bg-[#F7F7F5]/86 backdrop-blur-md transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#090A0D]/86" style={{ transform: 'translateZ(0)' }}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-3 sm:h-16 sm:gap-2 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <button
          onClick={() => {
            onSelectCategory('all', false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="group flex min-w-0 shrink-0 items-center gap-1.5 text-left focus:outline-none sm:gap-2.5"
          aria-label="Just Cart home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0E0F13] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-white dark:text-[#090A0D] sm:h-9 sm:w-9">
            <ShoppingBag className="h-3.5 w-3.5 stroke-[2.2] sm:h-4 sm:w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[14.5px] font-bold tracking-[-0.03em] text-[#0E0F13] dark:text-white sm:text-[16px]">
              Just Cart
            </span>
            <span className="font-mono-num hidden text-[9.5px] uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45 sm:block">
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
                  isActive
                    ? 'text-[#0E0F13] dark:text-white'
                    : 'text-[#0E0F13]/58 hover:text-[#0E0F13] dark:text-white/58 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_4px_rgba(14,15,19,0.08)] dark:bg-white/12 dark:shadow-none"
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
                  ? 'text-[#0E0F13] dark:text-white'
                  : 'text-[#0E0F13]/58 hover:text-[#0E0F13] dark:text-white/58 dark:hover:text-white'
              }`}
              aria-expanded={moreOpen}
            >
              {isExtraActive && (
                <motion.span
                  layoutId="navActivePill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_4px_rgba(14,15,19,0.08)] dark:bg-white/12 dark:shadow-none"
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
                  className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-[#0E0F13]/[0.08] bg-white/95 p-1.5 shadow-[0_24px_50px_-14px_rgba(14,15,19,0.22)] backdrop-blur-xl dark:border-white/10 dark:bg-[#13151B]/95 dark:shadow-[0_24px_50px_-14px_rgba(0,0,0,0.65)]"
                >
                  <p className="font-mono-num px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/42 dark:text-white/42">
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
                            ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                            : 'text-[#0E0F13]/78 hover:bg-[#F4F4F1] hover:text-[#0E0F13] dark:text-white/78 dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1 truncate">{cat.label}</span>
                        {cat.isCustom && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono-num text-[8.5px] uppercase ${
                              active
                                ? 'bg-white/20 text-white dark:bg-[#090A0D]/15 dark:text-[#090A0D]'
                                : 'bg-[#0E0F13]/[0.07] dark:bg-white/12'
                            }`}
                          >
                            New
                          </span>
                        )}
                      </button>
                    )
                  })}
                  <div className="my-1 h-px bg-[#0E0F13]/[0.06] dark:bg-white/[0.08]" />
                  <button
                    onClick={() => {
                      setMoreOpen(false)
                      onOpenCreateCategory()
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-semibold text-[#0E0F13] transition-colors hover:bg-[#F4F4F1] dark:text-white dark:hover:bg-white/10"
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
        <div className="flex min-w-0 shrink-0 items-center gap-1 sm:gap-1.5">
          {/* Hi BanQ / App Card Wallet OR Sign In */}
          {user ? (
            <button
              onClick={onOpenWallet}
              className="flex h-8 min-w-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 text-[11px] font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-[12px]"
              title="Open Just Cart App Card (USDT Wallet) & Change Currency"
            >
              <Wallet className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[58px] truncate min-[400px]:max-w-[82px] sm:max-w-none">
                Hi {user.username}
              </span>
              <span className="hidden font-mono-num opacity-80 md:inline">
                • {formatPrice(user.usdtBalance)}
              </span>
              <span className="hidden sm:inline">{country?.flag}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex h-8 items-center gap-1 rounded-full border border-[#0E0F13]/12 bg-white px-2 text-[11px] font-semibold text-[#0E0F13] shadow-sm hover:border-[#0E0F13]/30 dark:border-white/14 dark:bg-[#13151B] dark:text-white sm:h-9 sm:px-3 sm:text-[12px]"
              aria-label="Register or Sign In"
            >
              <User className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden min-[390px]:inline">Sign In</span>
            </button>
          )}

          {/* Chat with Admin */}
          <button
            onClick={onOpenChat}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] shadow-sm transition-colors hover:border-[#0E0F13]/25 dark:border-white/12 dark:bg-[#13151B] dark:text-white sm:h-9 sm:w-9"
            aria-label="Chat with Admin"
            title="Chat with Admin"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          {/* Admin Console (desktop) */}
          <button
            onClick={onOpenAdmin}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] shadow-sm transition-colors hover:border-[#0E0F13]/25 dark:border-white/12 dark:bg-[#13151B] dark:text-white sm:flex"
            aria-label="Admin Console"
            title="Admin Console"
          >
            <Shield className="h-4 w-4" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            onClick={(e) => onToggleTheme(e)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] shadow-sm transition-colors hover:border-[#0E0F13]/25 dark:border-white/12 dark:bg-[#13151B] dark:text-amber-300 dark:hover:border-white/28 sm:h-9 sm:w-9"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={onOpenUpload}
            className="flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0E0F13] text-[12px] font-semibold text-white shadow-[0_4px_14px_rgba(14,15,19,0.16)] transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6] sm:h-9 sm:w-auto sm:px-4 sm:text-[12.5px]"
            aria-label="Upload Goods"
            title="Upload Goods"
          >
            <Plus className="h-4 w-4 stroke-[2.5] sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">Upload Goods</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={onOpenCart}
            className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] shadow-sm transition-colors hover:border-[#0E0F13]/25 dark:border-white/12 dark:bg-[#13151B] dark:text-white dark:hover:border-white/28 sm:h-9 sm:w-9"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 480, damping: 22 }}
                className="font-mono-num absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0E0F13] px-1 text-[10px] font-semibold text-white ring-2 ring-[#F7F7F5] dark:bg-white dark:text-[#090A0D] dark:ring-[#090A0D]"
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
