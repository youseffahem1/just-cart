import { motion } from 'framer-motion'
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
      className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6 sm:gap-4">
        <div>
          <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45 sm:text-[11px]">
            Explore Worlds
          </p>
          <h2 className="mt-1 text-[25px] font-semibold tracking-[-0.03em] text-[#0E0F13] dark:text-[#F5F5F7] sm:text-[34px]">
            Shop by{' '}
            <span className="font-editorial font-normal italic text-[#0E0F13]/68 dark:text-white/65">
              Category
            </span>
          </h2>
        </div>

        <motion.button
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.96 }}
          onClick={onCreateCategory}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0E0F13] shadow-xs transition-colors hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-[#13151B] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D] sm:px-4 sm:text-[12.5px]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Create Category</span>
        </motion.button>
      </div>

      {/* Horizontal snap-scroll shelf on mobile, responsive bento grid on sm+ */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((cat, idx) => {
          const Icon = getCategoryIcon(cat.iconKey)
          const catProducts = products.filter((p) => p.category === cat.id)
          const thumb = catProducts[0]?.image ?? cat.presetImage
          const isActive = activeCategory === cat.id

          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: Math.min(idx * 0.025, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex w-[156px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[22px] border p-3.5 text-left transition-all duration-300 sm:w-auto ${
                isActive
                  ? 'border-[#0E0F13] bg-[#0E0F13] text-white shadow-[0_18px_36px_-14px_rgba(14,15,19,0.35)] dark:border-white dark:bg-white dark:text-[#090A0D]'
                  : 'border-[#0E0F13]/[0.07] bg-white text-[#0E0F13] shadow-[0_4px_20px_rgba(14,15,19,0.03)] hover:border-[#0E0F13]/20 hover:shadow-[0_16px_32px_-12px_rgba(14,15,19,0.12)] dark:border-white/[0.08] dark:bg-[#13151B] dark:text-[#F5F5F7] dark:shadow-none dark:hover:border-white/22'
              }`}
            >
              {/* Top Icon + Arrow */}
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white dark:bg-[#090A0D]/10 dark:text-[#090A0D]'
                      : 'bg-[#F4F4F1] dark:bg-white/[0.08]'
                  }`}
                  style={isActive ? undefined : { color: cat.accentHex }}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isActive
                      ? 'text-white/75 dark:text-[#090A0D]/70'
                      : 'text-[#0E0F13]/30 group-hover:text-[#0E0F13] dark:text-white/30 dark:group-hover:text-white'
                  }`}
                />
              </div>

              {/* Studio Mini Thumbnail */}
              <div
                className={`mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl ${
                  thumb
                    ? isActive
                      ? 'bg-white/10 dark:bg-[#EAEAE6]'
                      : 'bg-[#F4F4F1] dark:bg-[#EAEAE6]'
                    : isActive
                      ? 'bg-white/10 dark:bg-[#090A0D]/10'
                      : 'bg-[#F4F4F1] dark:bg-white/[0.06]'
                }`}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={cat.label}
                    className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon
                      className={`h-7 w-7 ${
                        isActive
                          ? 'text-white/45 dark:text-[#090A0D]/40'
                          : 'text-[#0E0F13]/22 dark:text-white/28'
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Label + Counts */}
              <div className="mt-3">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-[14px] font-semibold tracking-tight sm:text-[14.5px]">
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
                  {cat.subcategories.length > 0 && (
                    <>
                      {' '}
                      • <span className="font-mono-num">{cat.subcategories.length}</span>{' '}
                      sub
                    </>
                  )}
                </p>
              </div>
            </motion.button>
          )
        })}

        {/* Dashed + New Category Card */}
        <motion.button
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.97 }}
          onClick={onCreateCategory}
          className="group flex min-h-[196px] w-[156px] shrink-0 snap-start flex-col items-center justify-center gap-2.5 rounded-[22px] border-2 border-dashed border-[#0E0F13]/15 bg-white/55 p-4 text-center transition-all hover:border-[#0E0F13]/40 hover:bg-white dark:border-white/15 dark:bg-[#13151B]/60 dark:hover:border-white/35 dark:hover:bg-[#13151B] sm:w-auto"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] transition-colors group-hover:bg-[#0E0F13] group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-[#090A0D]">
            <Plus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold text-[#0E0F13] dark:text-white">
              New Category
            </p>
            <p className="mt-0.5 text-[11px] text-[#0E0F13]/48 dark:text-white/48 sm:text-[11.5px]">
              Perfumes, sneakers &amp; more
            </p>
          </div>
        </motion.button>
      </div>
    </section>
  )
}
