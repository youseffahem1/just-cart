import { MessageCircle, Plus, Shield, ShoppingBag, Wallet } from 'lucide-react'
import { CategoryMeta } from '../types/store'

interface FooterProps {
  categories: CategoryMeta[]
  onSelectCategory: (id: string, scrollToCatalog?: boolean) => void
  onOpenUpload: () => void
  onOpenCreateCategory: () => void
  onOpenWallet: () => void
  onOpenChat: () => void
  onOpenAdmin: () => void
}

export function Footer({
  categories,
  onSelectCategory,
  onOpenUpload,
  onOpenCreateCategory,
  onOpenWallet,
  onOpenChat,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#0E0F13]/[0.08] bg-white/85 pb-24 pt-12 transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0D0F14] sm:mt-20 sm:pb-28 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="text-[17px] font-bold tracking-[-0.03em] text-[#0E0F13] dark:text-white">
                Just Cart
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#0E0F13]/58 dark:text-white/55">
              A multi-category showroom built for effortless discovery, live seller
              uploads, and unlimited custom categories.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={onOpenUpload}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0F13] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Upload Goods</span>
              </button>
              <button
                onClick={onOpenCreateCategory}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] transition-colors hover:bg-[#F4F4F1] dark:border-white/14 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/12"
              >
                <span>+ Category</span>
              </button>
              <button
                onClick={onOpenWallet}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-[12.5px] font-semibold text-emerald-800 dark:text-emerald-300"
              >
                <Wallet className="h-3.5 w-3.5" />
                <span>App Card (USDT)</span>
              </button>
              <button
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] dark:border-white/14 dark:bg-white/[0.06] dark:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat Admin</span>
              </button>
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] dark:border-white/14 dark:bg-white/[0.06] dark:text-white"
              >
                <Shield className="h-3.5 w-3.5" />
                <span>Admin Panel</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45">
              Categories ({categories.length})
            </p>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id, true)}
                    className="text-left text-[13.5px] font-medium text-[#0E0F13]/68 transition-colors hover:text-[#0E0F13] dark:text-white/62 dark:hover:text-white"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45">
              Experience
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#0E0F13]/65 dark:text-white/60">
              <li>Light &amp; Dark Modes</li>
              <li>Card + PIN Checkout</li>
              <li>Custom Category Builder</li>
              <li>Promo Code: JUST10</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#0E0F13]/[0.06] pt-6 text-[12px] text-[#0E0F13]/45 dark:border-white/[0.08] dark:text-white/42">
          <p>&copy; {new Date().getFullYear()} Just Cart Showroom. Crafted for effortless shopping.</p>
          <p className="font-mono-num uppercase tracking-[0.12em]">
            Phones • Cars • Watches • TVs • More
          </p>
        </div>
      </div>
    </footer>
  )
}
