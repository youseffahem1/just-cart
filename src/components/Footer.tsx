import { ShoppingBag, Plus } from 'lucide-react'
import { CATEGORIES } from '../data/catalog'
import { CategoryId } from '../types/store'

interface FooterProps {
  onSelectCategory: (id: CategoryId, scrollToCatalog?: boolean) => void
  onOpenUpload: () => void
}

export function Footer({ onSelectCategory, onOpenUpload }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#0E0F13]/[0.08] bg-white/60 pb-28 pt-14 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0F13] text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="text-[17px] font-bold tracking-[-0.03em] text-[#0E0F13]">
                Just Cart
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[#0E0F13]/58">
              A modern multi-category showroom built for seamless discovery and instant
              seller uploads — from titanium accessories to flagship electric vehicles.
            </p>
            <button
              onClick={onOpenUpload}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0E0F13] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1E2027]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Upload Goods</span>
            </button>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45">
              Product Worlds
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id, true)}
                    className="text-[13.5px] font-medium text-[#0E0F13]/68 transition-colors hover:text-[#0E0F13]"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45">
              Experience
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#0E0F13]/65">
              <li>Live Upload Studio</li>
              <li>Side-by-Side Compare</li>
              <li>Dynamic Island Cart</li>
              <li>Promo Code: JUST10</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#0E0F13]/[0.06] pt-6 text-[12px] text-[#0E0F13]/45">
          <p>&copy; {new Date().getFullYear()} Just Cart Showroom. Crafted for effortless shopping.</p>
          <p className="font-mono-num uppercase tracking-[0.12em]">
            Phones • Cars • Laptops • Televisions
          </p>
        </div>
      </div>
    </footer>
  )
}
