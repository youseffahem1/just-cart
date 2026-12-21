import { ArrowUpRight, Plus } from 'lucide-react'
import { CategoryMeta, Product } from '../types/store'
import { getCategoryIcon } from '../utils/categoryIcons'

interface CategoryWorldsProps {
  categories: CategoryMeta[]
  products: Product[]
  activeCategory: string
  onSelectCategory: (id: string) => void
  onCreateCategory: () => void
}

export function CategoryWorlds({
  categories,
  products,
  activeCategory,
  onSelectCategory,
  onCreateCategory,
}: CategoryWorldsProps) {
  return (
    <section
      id="worlds"
      className="mx-auto max-w-7xl px-4 pt-9 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div className="mb-4 flex items-end justify-between gap-3 sm:mb-6 sm:gap-4">
        <div className="min-w-0">
          <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45 sm:text-[11px]">
            Explore Worlds
          </p>
          <h2 className="mt-1 truncate text-[24px] font-semibold tracking-[-0.03em] text-[#0E0F13] dark:text-[#F5F5F7] sm:text-[34px]">
            Shop by{' '}
            <span className="font-editorial font-normal italic text-[#0E0F13]/68 dark:text-white/65">
              Category
            </span>
          </h2>
        </div>

        <button
          onClick={onCreateCategory}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-3 py-2 text-[12px] font-semibold text-[#0E0F13] shadow-xs transition-colors hover:bg-[#0E0F13] hover:text-white active:scale-95 dark:border-white/14 dark:bg-[#13151B] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D] sm:px-4 sm:text-[12.5px]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="sm:hidden">New</span>
          <span className="hidden sm:inline">Create Category</span>
        </button>
      </div>

      {/* Horizontal snap-scroll shelf contained strictly inside px-4 (zero negative margin bleed!) */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.iconKey)
          const catProducts = products.filter((p) => p.category === cat.id)
          const thumb = catProducts[0]?.image ?? cat.presetImage
          const isActive = activeCategory === cat.id

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex w-[144px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[20px] border p-3 text-left transition-transform duration-200 active:scale-95 sm:w-auto sm:rounded-[22px] sm:p-3.5 sm:hover:-translate-y-1 ${
                isActive
                  ? 'border-[#0E0F13] bg-[#0E0F13] text-white shadow-[0_14px_30px_-14px_rgba(14,15,19,0.35)] dark:border-white dark:bg-white dark:text-[#090A0D]'
                  : 'border-[#0E0F13]/[0.07] bg-white text-[#0E0F13] shadow-[0_4px_18px_rgba(14,15,19,0.03)] hover:border-[#0E0F13]/20 dark:border-white/[0.08] dark:bg-[#13151B] dark:text-[#F5F5F7] dark:shadow-none dark:hover:border-white/22'
              }`}
            >
              {/* Top Icon + Arrow */}
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9 ${
                    isActive
                      ? 'bg-white/15 text-white dark:bg-[#090A0D]/10 dark:text-[#090A0D]'
                      : 'bg-[#F4F4F1] dark:bg-white/[0.08]'
                  }`}
                  style={isActive ? undefined : { color: cat.accentHex }}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isActive
                      ? 'text-white/75 dark:text-[#090A0D]/70'
                      : 'text-[#0E0F13]/30 group-hover:text-[#0E0F13] dark:text-white/30 dark:group-hover:text-white'
                  }`}
                />
              </div>

              {/* Studio Mini Thumbnail */}
              <div
                className={`mt-2.5 aspect-[16/10] w-full overflow-hidden rounded-xl sm:mt-3 ${
                  thumb
                    ? 'bg-[#F4F4F1] dark:bg-[#EAEAE6]'
                    : isActive
                      ? 'bg-white/10 dark:bg-[#090A0D]/10'
                      : 'bg-[#F4F4F1] dark:bg-white/[0.06]'
                }`}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={cat.label}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-1 transition-transform duration-300 sm:group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon
                      className={`h-6 w-6 sm:h-7 sm:w-7 ${
                        isActive
                          ? 'text-white/45 dark:text-[#090A0D]/40'
                          : 'text-[#0E0F13]/22 dark:text-white/28'
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Label + Counts */}
              <div className="mt-2.5 sm:mt-3">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-[13.5px] font-semibold tracking-tight sm:text-[14.5px]">
                    {cat.label}
                  </h3>
                  {cat.isCustom && (
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono-num text-[8px] font-semibold uppercase tracking-wider ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-[#090A0D]/15 dark:text-[#090A0D]'
                          : 'bg-[#0E0F13]/[0.07] text-[#0E0F13]/65 dark:bg-white/12 dark:text-white/75'
                      }`}
                    >
                      New
                    </span>
                  )}
                </div>
                <p
                  className={`mt-0.5 text-[11px] sm:text-[11.5px] ${
                    isActive
                      ? 'text-white/65 dark:text-[#090A0D]/62'
                      : 'text-[#0E0F13]/50 dark:text-white/50'
                  }`}
                >
                  <span className="font-mono-num">{catProducts.length}</span>{' '}
                  {catProducts.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            </button>
          )
        })}

        {/* Dashed + New Category Card */}
        <button
          onClick={onCreateCategory}
          className="group flex min-h-[172px] w-[144px] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-[#0E0F13]/15 bg-white/60 p-3 text-center transition-all hover:border-[#0E0F13]/40 hover:bg-white active:scale-95 dark:border-white/15 dark:bg-[#13151B]/60 dark:hover:border-white/35 dark:hover:bg-[#13151B] sm:min-h-[196px] sm:w-auto sm:gap-2.5 sm:rounded-[22px] sm:p-4 sm:hover:-translate-y-1"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] transition-colors group-hover:bg-[#0E0F13] group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-[#090A0D] sm:h-11 sm:w-11">
            <Plus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-[#0E0F13] dark:text-white sm:text-[13.5px]">
              New Category
            </p>
            <p className="mt-0.5 text-[10.5px] text-[#0E0F13]/48 dark:text-white/48 sm:text-[11.5px]">
              Add anything
            </p>
          </div>
        </button>
      </div>
    </section>
  )
}
