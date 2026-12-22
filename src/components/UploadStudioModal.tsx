import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  FolderPlus,
  ImagePlus,
  Link2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { getCategoryMeta, STUDIO_PRESETS } from '../data/catalog'
import { CategoryIconKey, CategoryMeta, Product } from '../types/store'
import {
  ACCENT_COLOR_OPTIONS,
  buildAuraGradient,
  CATEGORY_ICON_OPTIONS,
  getCategoryIcon,
  slugifyCategoryId,
} from '../utils/categoryIcons'
import { formatPrice, parseSpecsInput } from '../utils/format'
import { compressImageFile } from '../utils/imageCompress'
import { ProductCard } from './ProductCard'

export type StudioTab = 'upload' | 'categories' | 'manage'

interface UploadStudioModalProps {
  isOpen: boolean
  initialTab?: StudioTab
  onClose: () => void
  categories: CategoryMeta[]
  products: Product[]
  onPublishProduct: (product: Product) => void
  onDeleteProduct: (productId: string) => void
  onResetCatalog: () => void
  onCreateCategory: (cat: CategoryMeta) => void
  onAddSubcategory: (categoryId: string, subName: string) => void
  onDeleteCategory: (categoryId: string) => void
}

const BADGE_OPTIONS = ['New Drop', 'Featured', 'Limited', 'In Stock']
const DELIVERY_OPTIONS = [
  'Express 24h Dispatch',
  'Insured 48h Air',
  'White-Glove Handover',
  'Scheduled Delivery',
]

export function UploadStudioModal({
  isOpen,
  initialTab = 'upload',
  onClose,
  categories,
  products,
  onPublishProduct,
  onDeleteProduct,
  onResetCatalog,
  onCreateCategory,
  onAddSubcategory,
  onDeleteCategory,
}: UploadStudioModalProps) {
  const [tab, setTab] = useState<StudioTab>(initialTab)
  const [onlyUploaded, setOnlyUploaded] = useState(false)
  const [imageMode, setImageMode] = useState<'file' | 'url'>('file')
  const [isDragging, setIsDragging] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Product Form state
  const [category, setCategory] = useState<string>(categories[0]?.id ?? 'phones')
  const [subcategory, setSubcategory] = useState<string>('')
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState('')
  const [tagline, setTagline] = useState('')
  const [description, setDescription] = useState('')
  const [specsText, setSpecsText] = useState('')
  const [badge, setBadge] = useState('New Drop')
  const [stock, setStock] = useState('10')
  const [image, setImage] = useState(STUDIO_PRESETS[0].image)

  // New Category Form state
  const [catLabel, setCatLabel] = useState('')
  const [catDesc, setCatDesc] = useState('')
  const [catSubsText, setCatSubsText] = useState('')
  const [catIcon, setCatIcon] = useState<CategoryIconKey>('gem')
  const [catColor, setCatColor] = useState(ACCENT_COLOR_OPTIONS[5].hex)
  const [catDelivery, setCatDelivery] = useState(DELIVERY_OPTIONS[0])
  const [catError, setCatError] = useState('')
  const [subInputs, setSubInputs] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab)
    }
  }, [isOpen, initialTab])

  const selectedCatMeta = getCategoryMeta(categories, category)

  useEffect(() => {
    if (
      selectedCatMeta.subcategories.length > 0 &&
      !selectedCatMeta.subcategories.includes(subcategory)
    ) {
      setSubcategory(selectedCatMeta.subcategories[0])
    } else if (selectedCatMeta.subcategories.length === 0) {
      setSubcategory('')
    }
  }, [category, selectedCatMeta.subcategories, subcategory])

  const handleFilePick = async (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP).')
      return
    }
    setErrorMsg('')
    setUploadingImage(true)
    try {
      const compressed = await compressImageFile(file)
      setImage(compressed)
    } catch {
      setErrorMsg('Could not process that image. Try another photo or preset.')
    } finally {
      setUploadingImage(false)
    }
  }

  const previewProduct: Product = {
    id: 'preview-item',
    category,
    subcategory: subcategory.trim() || undefined,
    name: name.trim() || 'Your Product Name',
    brand: brand.trim().toUpperCase() || 'JUST CART SELLER',
    price: Number(price) > 0 ? Number(price) : 0,
    tagline:
      tagline.trim() || 'Live preview updates instantly as you describe your item.',
    description:
      description.trim() ||
      'Crafted listing uploaded directly through the Just Cart Studio.',
    image: image.trim() || selectedCatMeta.presetImage || STUDIO_PRESETS[0].image,
    specs:
      parseSpecsInput(specsText).length > 0
        ? parseSpecsInput(specsText)
        : selectedCatMeta.specPlaceholder.split(',').map((s) => s.trim()),
    colors: [
      { name: 'Signature', hex: '#0E0F13' },
      { name: 'Warm Sand', hex: '#CFC6B8' },
    ],
    rating: 5.0,
    reviewsCount: 1,
    badge,
    stock: Math.max(1, Number(stock) || 10),
    isUserUploaded: true,
    createdAt: Date.now(),
  }

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setErrorMsg('Please enter a product title.')
      return
    }
    const parsedPrice = Number(price)
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setErrorMsg('Please enter a valid price greater than 0.')
      return
    }
    setErrorMsg('')
    const newProduct: Product = {
      ...previewProduct,
      id: `jc-upload-${Date.now()}`,
      price: Math.round(parsedPrice),
      specs: parseSpecsInput(specsText),
      createdAt: Date.now(),
    }
    onPublishProduct(newProduct)
    setName('')
    setBrand('')
    setPrice('')
    setTagline('')
    setDescription('')
    setSpecsText('')
    setStock('10')
    onClose()
  }

  const handleSubmitCategory = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanLabel = catLabel.trim()
    if (!cleanLabel) {
      setCatError('Please enter a category name (e.g., Perfumes, Sneakers, Furniture).')
      return
    }
    let id = slugifyCategoryId(cleanLabel)
    if (id === 'all' || categories.some((c) => c.id === id)) {
      id = `${id}-${Math.floor(10 + Math.random() * 89)}`
    }
    const subs = catSubsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const newCat: CategoryMeta = {
      id,
      label: cleanLabel,
      shortLabel: cleanLabel.length > 10 ? cleanLabel.split(' ')[0] : cleanLabel,
      description:
        catDesc.trim() || `Curated ${cleanLabel.toLowerCase()} uploaded straight to Just Cart.`,
      iconKey: catIcon,
      accentHex: catColor,
      auraGradient: buildAuraGradient(catColor),
      deliveryPromise: catDelivery,
      deliveryDetail: `Verified ${cleanLabel.toLowerCase()} logistics with insured delivery.`,
      specPlaceholder: 'Feature 1, Material, Edition',
      subcategories: subs,
      isCustom: true,
    }
    onCreateCategory(newCat)
    setCategory(id)
    setCatLabel('')
    setCatDesc('')
    setCatSubsText('')
    setCatError('')
  }

  const managedProducts = onlyUploaded
    ? products.filter((p) => p.isUserUploaded)
    : products
  const uploadedCount = products.filter((p) => p.isUserUploaded).length

  const inputClass =
    'h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 sm:text-[13.5px]'
  const selectClass =
    'h-11 w-full appearance-none rounded-xl border border-[#0E0F13]/12 bg-white py-0 pl-3.5 pr-9 text-[16px] leading-[42px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:focus:border-white/30 sm:text-[13.5px]'
  const labelClass =
    'mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55 dark:text-white/55'

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Upload Goods Studio"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/50 backdrop-blur-sm dark:bg-black/72"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] border border-white/60 bg-[#F7F7F5] shadow-[0_40px_100px_-20px_rgba(14,15,19,0.42)] dark:border-white/10 dark:bg-[#0E1015] dark:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] sm:max-h-[92vh] sm:rounded-[30px]"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 border-b border-[#0E0F13]/[0.07] bg-white/85 px-4 py-3.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#13151B]/95 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D] sm:h-10 sm:w-10">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-[16.5px] font-semibold tracking-tight text-[#0E0F13] dark:text-white sm:text-[18px]">
                      Just Cart Studio
                    </h2>
                    <p className="hidden text-[12px] text-[#0E0F13]/52 dark:text-white/52 sm:block">
                      Upload goods, create custom categories &amp; manage inventory
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-white/[0.07] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D] sm:hidden"
                  aria-label="Close studio"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="no-scrollbar flex w-full overflow-x-auto rounded-full bg-[#F4F4F1] p-1 dark:bg-white/[0.07] sm:w-auto">
                  <button
                    onClick={() => setTab('upload')}
                    className={`flex-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold transition-all sm:flex-initial sm:px-3.5 sm:text-[12px] ${
                      tab === 'upload'
                        ? 'bg-white text-[#0E0F13] shadow-sm dark:bg-white dark:text-[#090A0D]'
                        : 'text-[#0E0F13]/58 hover:text-[#0E0F13] dark:text-white/60 dark:hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">Upload</span>
                    <span className="hidden sm:inline">Upload Good</span>
                  </button>
                  <button
                    onClick={() => setTab('categories')}
                    className={`flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold transition-all sm:flex-initial sm:px-3.5 sm:text-[12px] ${
                      tab === 'categories'
                        ? 'bg-white text-[#0E0F13] shadow-sm dark:bg-white dark:text-[#090A0D]'
                        : 'text-[#0E0F13]/58 hover:text-[#0E0F13] dark:text-white/60 dark:hover:text-white'
                    }`}
                  >
                    <span>Categories</span>
                    <span className="font-mono-num rounded-full bg-[#0E0F13]/[0.08] px-1.5 py-0.5 text-[10px] dark:bg-black/15">
                      {categories.length}
                    </span>
                  </button>
                  <button
                    onClick={() => setTab('manage')}
                    className={`flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold transition-all sm:flex-initial sm:px-3.5 sm:text-[12px] ${
                      tab === 'manage'
                        ? 'bg-white text-[#0E0F13] shadow-sm dark:bg-white dark:text-[#090A0D]'
                        : 'text-[#0E0F13]/58 hover:text-[#0E0F13] dark:text-white/60 dark:hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">Stock</span>
                    <span className="hidden sm:inline">Inventory</span>
                    <span className="font-mono-num rounded-full bg-[#0E0F13]/[0.08] px-1.5 py-0.5 text-[10px] dark:bg-black/15">
                      {products.length}
                    </span>
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-white/[0.07] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D] sm:flex"
                  aria-label="Close studio"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:p-7">
              <AnimatePresence mode="wait">
                {tab === 'upload' && (
                  <motion.form
                    key="upload-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmitProduct}
                    className="grid gap-7 lg:grid-cols-12"
                  >
                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55 dark:text-white/55">
                            Category
                          </label>
                          <button
                            type="button"
                            onClick={() => setTab('categories')}
                            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0E0F13]/70 hover:text-[#0E0F13] dark:text-white/70 dark:hover:text-white"
                          >
                            <FolderPlus className="h-3.5 w-3.5" />
                            + New Category
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                          {categories.map((cat) => {
                            const Icon = getCategoryIcon(cat.iconKey)
                            const isSelected = category === cat.id
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setCategory(cat.id)
                                  if (
                                    cat.presetImage &&
                                    STUDIO_PRESETS.some((p) => p.image === image)
                                  ) {
                                    setImage(cat.presetImage)
                                  }
                                }}
                                className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-[11.5px] font-semibold transition-all ${
                                  isSelected
                                    ? 'border-[#0E0F13] bg-[#0E0F13] text-white shadow-sm dark:border-white dark:bg-white dark:text-[#090A0D]'
                                    : 'border-[#0E0F13]/10 bg-white text-[#0E0F13]/70 hover:border-[#0E0F13]/28 dark:border-white/10 dark:bg-[#13151B] dark:text-white/72 dark:hover:border-white/25'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                                <span className="truncate">{cat.shortLabel}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {selectedCatMeta.subcategories.length > 0 && (
                        <div>
                          <label className={labelClass}>
                            Sub-category ({selectedCatMeta.label})
                          </label>
                          <div className="relative">
                            <select
                              value={subcategory}
                              onChange={(e) => setSubcategory(e.target.value)}
                              className={selectClass}
                            >
                              {selectedCatMeta.subcategories.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
                          </div>
                        </div>
                      )}

                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55 dark:text-white/55">
                            Product Visual
                          </label>
                          <div className="flex items-center gap-1 rounded-full bg-white p-0.5 text-[11px] shadow-xs dark:bg-[#13151B]">
                            <button
                              type="button"
                              onClick={() => setImageMode('file')}
                              className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                                imageMode === 'file'
                                  ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                                  : 'text-[#0E0F13]/60 dark:text-white/60'
                              }`}
                            >
                              <Upload className="h-3 w-3" />
                              File
                            </button>
                            <button
                              type="button"
                              onClick={() => setImageMode('url')}
                              className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                                imageMode === 'url'
                                  ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                                  : 'text-[#0E0F13]/60 dark:text-white/60'
                              }`}
                            >
                              <Link2 className="h-3 w-3" />
                              URL
                            </button>
                          </div>
                        </div>

                        {imageMode === 'file' ? (
                          <div
                            onDragOver={(e) => {
                              e.preventDefault()
                              setIsDragging(true)
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                              e.preventDefault()
                              setIsDragging(false)
                              handleFilePick(e.dataTransfer.files?.[0])
                            }}
                            onClick={() => fileInputRef.current?.click()}
                            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-white px-4 py-5 text-center transition-colors dark:bg-[#13151B] ${
                              isDragging
                                ? 'border-[#0E0F13] bg-[#0E0F13]/[0.03] dark:border-white'
                                : 'border-[#0E0F13]/15 hover:border-[#0E0F13]/35 dark:border-white/15 dark:hover:border-white/35'
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFilePick(e.target.files?.[0])}
                            />
                            <ImagePlus className="h-6 w-6 text-[#0E0F13]/55 dark:text-white/55" />
                            <p className="mt-2 text-[13px] font-semibold text-[#0E0F13] dark:text-white">
                              {uploadingImage
                                ? 'Optimizing image...'
                                : 'Drop a photo here or tap to browse'}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-[#0E0F13]/48 dark:text-white/48">
                              Auto-compressed cleanly for instant storefront loading
                            </p>
                          </div>
                        ) : (
                          <input
                            type="url"
                            value={image.startsWith('data:') ? '' : image}
                            onChange={(e) => setImage(e.target.value)}
                            placeholder="https://example.com/product-photo.jpg"
                            className={inputClass}
                          />
                        )}

                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-[#0E0F13]/48 dark:text-white/48">
                            Studio presets:
                          </span>
                          {STUDIO_PRESETS.slice(0, 5).map((preset) => (
                            <button
                              key={preset.image}
                              type="button"
                              onClick={() => {
                                setImage(preset.image)
                                if (categories.some((c) => c.id === preset.category)) {
                                  setCategory(preset.category)
                                }
                              }}
                              className={`flex items-center gap-1 rounded-full border bg-white py-0.5 pl-0.5 pr-2 text-[10.5px] font-medium transition-all dark:bg-[#13151B] ${
                                image === preset.image
                                  ? 'border-[#0E0F13] text-[#0E0F13] shadow-xs dark:border-white dark:text-white'
                                  : 'border-[#0E0F13]/10 text-[#0E0F13]/60 hover:border-[#0E0F13]/30 dark:border-white/12 dark:text-white/62 dark:hover:border-white/30'
                              }`}
                            >
                              <img
                                src={preset.image}
                                alt={preset.label}
                                className="h-5 w-5 rounded-full bg-[#F4F4F1] object-contain"
                              />
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>Product Title *</label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Titanium 16 Ultra"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Brand</label>
                          <input
                            type="text"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            placeholder="e.g. KOVA LABS"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-3">
                        <div>
                          <label className={labelClass}>Price (USD) *</label>
                          <input
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="1299"
                            className={`font-mono-num ${inputClass}`}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Stock Qty</label>
                          <input
                            type="number"
                            inputMode="numeric"
                            min="1"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            className={`font-mono-num ${inputClass}`}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Badge</label>
                          <div className="relative">
                            <select
                              value={badge}
                              onChange={(e) => setBadge(e.target.value)}
                              className={selectClass}
                            >
                              {BADGE_OPTIONS.map((b) => (
                                <option key={b} value={b}>
                                  {b}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>Short Tagline</label>
                        <input
                          type="text"
                          value={tagline}
                          onChange={(e) => setTagline(e.target.value)}
                          placeholder="One crisp line explaining why buyers will love this."
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Specs (comma-separated)</label>
                        <input
                          type="text"
                          value={specsText}
                          onChange={(e) => setSpecsText(e.target.value)}
                          placeholder={selectedCatMeta.specPlaceholder}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Full Description</label>
                        <textarea
                          rows={2}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Materials, warranty, dimensions, or special notes..."
                          className="w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 py-2.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 sm:text-[13.5px]"
                        />
                      </div>

                      {errorMsg && (
                        <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                          {errorMsg}
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(14,15,19,0.2)] transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>Publish to Just Cart Storefront</span>
                      </motion.button>
                    </div>

                    <div className="hidden lg:col-span-5 lg:block">
                      <div className="sticky top-0 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/50 dark:text-white/50">
                            Live Storefront Preview
                          </span>
                          <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                            Real-time
                          </span>
                        </div>
                        <ProductCard
                          product={previewProduct}
                          categories={categories}
                          onAddToCart={() => {}}
                          onQuickView={() => {}}
                          isPreview
                        />
                      </div>
                    </div>
                  </motion.form>
                )}

                {tab === 'categories' && (
                  <motion.div
                    key="categories-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-7 lg:grid-cols-12"
                  >
                    <form
                      onSubmit={handleSubmitCategory}
                      className="space-y-4 rounded-3xl border border-[#0E0F13]/[0.07] bg-white p-5 shadow-xs dark:border-white/[0.08] dark:bg-[#13151B] lg:col-span-5"
                    >
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#0E0F13] dark:text-white">
                          Create New Category
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#0E0F13]/55 dark:text-white/55">
                          Add perfumes, sneakers, furniture, drones — anything.
                        </p>
                      </div>

                      <div>
                        <label className={labelClass}>Category Name *</label>
                        <input
                          type="text"
                          value={catLabel}
                          onChange={(e) => setCatLabel(e.target.value)}
                          placeholder="e.g. Perfumes"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Description</label>
                        <input
                          type="text"
                          value={catDesc}
                          onChange={(e) => setCatDesc(e.target.value)}
                          placeholder="Short line shown above the catalog grid."
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Sub-categories (comma-separated)</label>
                        <input
                          type="text"
                          value={catSubsText}
                          onChange={(e) => setCatSubsText(e.target.value)}
                          placeholder="e.g. Oud, Fresh, Gift Sets"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Icon</label>
                        <div className="grid grid-cols-6 gap-1.5">
                          {CATEGORY_ICON_OPTIONS.map((opt) => {
                            const Icon = getCategoryIcon(opt.key)
                            const active = catIcon === opt.key
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                title={opt.label}
                                onClick={() => setCatIcon(opt.key)}
                                className={`flex h-9 items-center justify-center rounded-xl border transition-all ${
                                  active
                                    ? 'border-[#0E0F13] bg-[#0E0F13] text-white dark:border-white dark:bg-white dark:text-[#090A0D]'
                                    : 'border-[#0E0F13]/10 bg-[#F7F7F5] text-[#0E0F13]/70 hover:border-[#0E0F13]/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/70'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>Accent Mood</label>
                        <div className="flex flex-wrap gap-2">
                          {ACCENT_COLOR_OPTIONS.map((c) => {
                            const active = catColor === c.hex
                            return (
                              <button
                                key={c.hex}
                                type="button"
                                title={c.name}
                                onClick={() => setCatColor(c.hex)}
                                className={`h-7 w-7 rounded-full border-2 transition-transform ${
                                  active
                                    ? 'scale-110 border-[#0E0F13] ring-2 ring-[#0E0F13]/15 dark:border-white dark:ring-white/25'
                                    : 'border-white shadow-sm dark:border-white/20'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>Delivery Promise</label>
                        <div className="relative">
                          <select
                            value={catDelivery}
                            onChange={(e) => setCatDelivery(e.target.value)}
                            className={selectClass}
                          >
                            {DELIVERY_OPTIONS.map((d) => (
                              <option key={d} value={d}>
                                {d}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
                        </div>
                      </div>

                      {catError && (
                        <p className="rounded-xl bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                          {catError}
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add Category to Store</span>
                      </motion.button>
                    </form>

                    <div className="space-y-3 lg:col-span-7">
                      <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                        Active Categories ({categories.length})
                      </p>
                      <div className="space-y-2.5">
                        {categories.map((cat) => {
                          const Icon = getCategoryIcon(cat.iconKey)
                          const itemCount = products.filter((p) => p.category === cat.id).length
                          const subVal = subInputs[cat.id] ?? ''
                          return (
                            <div
                              key={cat.id}
                              className="rounded-2xl border border-[#0E0F13]/[0.06] bg-white p-3.5 shadow-xs dark:border-white/[0.08] dark:bg-[#13151B]"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F4F1] dark:bg-white/[0.08]"
                                  style={{ color: cat.accentHex }}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="truncate text-[14px] font-semibold text-[#0E0F13] dark:text-white">
                                      {cat.label}
                                    </h4>
                                    {cat.isCustom && (
                                      <span className="rounded-full bg-[#0E0F13] px-2 py-0.5 font-mono-num text-[8.5px] font-semibold uppercase tracking-wider text-white dark:bg-white dark:text-[#090A0D]">
                                        Custom
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11.5px] text-[#0E0F13]/50 dark:text-white/50">
                                    {itemCount} {itemCount === 1 ? 'item' : 'items'} •{' '}
                                    {cat.deliveryPromise}
                                  </p>
                                </div>
                                {cat.isCustom && (
                                  <button
                                    type="button"
                                    onClick={() => onDeleteCategory(cat.id)}
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white dark:bg-rose-500/15 dark:text-rose-400"
                                    title={`Delete ${cat.label}`}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>

                              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                {cat.subcategories.map((sub) => (
                                  <span
                                    key={sub}
                                    className="rounded-full bg-[#F4F4F1] px-2.5 py-0.5 text-[11px] font-medium text-[#0E0F13]/72 dark:bg-white/[0.08] dark:text-white/75"
                                  >
                                    {sub}
                                  </span>
                                ))}
                                <div className="flex items-center gap-1">
                                  <input
                                    type="text"
                                    value={subVal}
                                    onChange={(e) =>
                                      setSubInputs((prev) => ({
                                        ...prev,
                                        [cat.id]: e.target.value,
                                      }))
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' && subVal.trim()) {
                                        e.preventDefault()
                                        onAddSubcategory(cat.id, subVal.trim())
                                        setSubInputs((prev) => ({ ...prev, [cat.id]: '' }))
                                      }
                                    }}
                                    placeholder="+ sub-category"
                                    className="h-6 w-28 rounded-full border border-dashed border-[#0E0F13]/20 bg-transparent px-2.5 text-[11px] focus:border-[#0E0F13]/50 focus:outline-none dark:border-white/25 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/50"
                                  />
                                  {subVal.trim() && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onAddSubcategory(cat.id, subVal.trim())
                                        setSubInputs((prev) => ({ ...prev, [cat.id]: '' }))
                                      }}
                                      className="rounded-full bg-[#0E0F13] px-2 py-0.5 text-[10px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                                    >
                                      Add
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {tab === 'manage' && (
                  <motion.div
                    key="manage-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setOnlyUploaded(false)}
                          className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                            !onlyUploaded
                              ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                              : 'bg-white text-[#0E0F13]/65 dark:bg-[#13151B] dark:text-white/65'
                          }`}
                        >
                          All ({products.length})
                        </button>
                        <button
                          onClick={() => setOnlyUploaded(true)}
                          className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                            onlyUploaded
                              ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                              : 'bg-white text-[#0E0F13]/65 dark:bg-[#13151B] dark:text-white/65'
                          }`}
                        >
                          Uploaded ({uploadedCount})
                        </button>
                      </div>

                      <button
                        onClick={onResetCatalog}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/12 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0E0F13]/75 transition-colors hover:border-[#0E0F13]/30 hover:text-[#0E0F13] dark:border-white/14 dark:bg-[#13151B] dark:text-white/75 dark:hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset Demo Catalog
                      </button>
                    </div>

                    {managedProducts.length === 0 ? (
                      <div className="rounded-3xl border border-dashed border-[#0E0F13]/15 bg-white py-14 text-center dark:border-white/15 dark:bg-[#13151B]">
                        <p className="text-[14px] font-medium text-[#0E0F13]/65 dark:text-white/65">
                          No uploaded goods yet. Switch to &ldquo;Upload Good&rdquo; to publish one.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <AnimatePresence>
                          {managedProducts.map((item) => (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="flex items-center gap-3.5 rounded-2xl border border-[#0E0F13]/[0.06] bg-white p-3 shadow-xs dark:border-white/[0.08] dark:bg-[#13151B] sm:gap-4"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-14 w-16 shrink-0 rounded-xl bg-[#F4F4F1] object-contain p-1 dark:bg-[#EAEAE6]"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="truncate text-[14px] font-semibold text-[#0E0F13] dark:text-white">
                                    {item.name}
                                  </h4>
                                  {item.isUserUploaded && (
                                    <span className="shrink-0 rounded-full bg-[#0E0F13] px-2 py-0.5 font-mono-num text-[9px] font-semibold uppercase tracking-wider text-white dark:bg-white dark:text-[#090A0D]">
                                      Uploaded
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 truncate text-[12px] text-[#0E0F13]/52 dark:text-white/52">
                                  {getCategoryMeta(categories, item.category).label}
                                  {item.subcategory ? ` / ${item.subcategory}` : ''} •{' '}
                                  {item.brand} •{' '}
                                  <span className="font-mono-num font-semibold text-[#0E0F13]/80 dark:text-white/85">
                                    {formatPrice(item.price)}
                                  </span>
                                </p>
                              </div>
                              <button
                                onClick={() => onDeleteProduct(item.id)}
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white dark:bg-rose-500/15 dark:text-rose-400"
                                aria-label={`Delete ${item.name}`}
                                title="Delete listing"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
