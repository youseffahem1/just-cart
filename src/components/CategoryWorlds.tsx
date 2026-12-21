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
      className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45">
            Explore Worlds
          </p>
          <h2 className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-[#0E0F13] sm:text-[34px]">
            Shop by{' '}
            <span className="font-editorial font-normal italic text-[#0E0F13]/68">
              Category
            </span>
          </h2>
        </div>

        <motion.button
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.96 }}
          onClick={onCreateCategory}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] shadow-xs transition-colors hover:bg-[#0E0F13] hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Create Category</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((cat, idx) => {
          const Icon = getCategoryIcon(cat.iconKey)
          const catProducts = products.filter((p) => p.category === cat.id)
          const thumb = catProducts[0]?.image ?? cat.presetImage
          const isActive = activeCategory === cat.id

          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.03, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] border p-3.5 text-left transition-all duration-300 ${
                isActive
                  ? 'border-[#0E0F13] bg-[#0E0F13] text-white shadow-[0_18px_36px_-14px_rgba(14,15,19,0.35)]'
                  : 'border-[#0E0F13]/[0.07] bg-white text-[#0E0F13] shadow-[0_4px_20px_rgba(14,15,19,0.03)] hover:border-[#0E0F13]/20 hover:shadow-[0_16px_32px_-12px_rgba(14,15,19,0.12)]'
              }`}
            >
              {/* Top Icon + Arrow */}
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive ? 'bg-white/15 text-white' : 'bg-[#F4F4F1]'
                  }`}
                  style={isActive ? undefined : { color: cat.accentHex }}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isActive ? 'text-white/75' : 'text-[#0E0F13]/30 group-hover:text-[#0E0F13]'
                  }`}
                />
              </div>

              {/* Studio Mini Thumbnail */}
              <div
                className={`mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl ${
                  isActive ? 'bg-white/10' : 'bg-[#F4F4F1]'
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
                        isActive ? 'text-white/40' : 'text-[#0E0F13]/20'
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Label + Counts */}
              <div className="mt-3">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-[14.5px] font-semibold tracking-tight">
                    {cat.label}
                  </h3>
                  {cat.isCustom && (
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono-num text-[8px] font-semibold uppercase tracking-wider ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#0E0F13]/[0.07] text-[#0E0F13]/65'
                      }`}
                    >
                      New
                    </span>
                  )}
                </div>
                <p
                  className={`mt-0.5 text-[11.5px] ${
                    isActive ? 'text-white/65' : 'text-[#0E0F13]/50'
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
          className="group flex min-h-[196px] flex-col items-center justify-center gap-2.5 rounded-[22px] border-2 border-dashed border-[#0E0F13]/15 bg-white/55 p-4 text-center transition-all hover:border-[#0E0F13]/40 hover:bg-white"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] transition-colors group-hover:bg-[#0E0F13] group-hover:text-white">
            <Plus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold text-[#0E0F13]">
              New Category
            </p>
            <p className="mt-0.5 text-[11.5px] text-[#0E0F13]/48">
              Add perfumes, sneakers &amp; more
            </p>
          </div>
        </motion.button>
      </div>
    </section>
  )
}
