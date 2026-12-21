import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Car,
  ChevronDown,
  ImagePlus,
  Laptop,
  Link2,
  RotateCcw,
  Smartphone,
  Sparkles,
  Trash2,
  Tv,
  Upload,
  X,
} from 'lucide-react'
import { CATEGORY_MAP, STUDIO_PRESETS } from '../data/catalog'
import { Product, ProductCategory } from '../types/store'
import { formatPrice, parseSpecsInput } from '../utils/format'
import { compressImageFile } from '../utils/imageCompress'
import { ProductCard } from './ProductCard'

interface UploadStudioModalProps {
  isOpen: boolean
  onClose: () => void
  products: Product[]
  onPublishProduct: (product: Product) => void
  onDeleteProduct: (productId: string) => void
  onResetCatalog: () => void
}

const CATEGORY_OPTIONS: {
  id: ProductCategory
  label: string
  icon: typeof Smartphone
}[] = [
  { id: 'phones-accessories', label: 'Phones & Acc.', icon: Smartphone },
  { id: 'cars', label: 'Cars', icon: Car },
  { id: 'laptops', label: 'Laptops', icon: Laptop },
  { id: 'televisions', label: 'Televisions', icon: Tv },
]

const BADGE_OPTIONS = ['New Drop', 'Featured', 'Limited', 'In Stock']

export function UploadStudioModal({
  isOpen,
  onClose,
  products,
  onPublishProduct,
  onDeleteProduct,
  onResetCatalog,
}: UploadStudioModalProps) {
  const [tab, setTab] = useState<'upload' | 'manage'>('upload')
  const [onlyUploaded, setOnlyUploaded] = useState(false)
  const [imageMode, setImageMode] = useState<'file' | 'url'>('file')
  const [isDragging, setIsDragging] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Form state
  const [category, setCategory] = useState<ProductCategory>('laptops')
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState('')
  const [tagline, setTagline] = useState('')
  const [description, setDescription] = useState('')
  const [specsText, setSpecsText] = useState('')
  const [badge, setBadge] = useState('New Drop')
  const [stock, setStock] = useState('10')
  const [image, setImage] = useState(STUDIO_PRESETS[2].image)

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
    name: name.trim() || 'Your Product Name',
    brand: brand.trim().toUpperCase() || 'JUST CART SELLER',
    price: Number(price) > 0 ? Number(price) : 0,
    tagline:
      tagline.trim() || 'Live preview updates instantly as you describe your item.',
    description:
      description.trim() ||
      'Crafted listing uploaded directly through the Just Cart Studio.',
    image: image.trim() || CATEGORY_MAP[category].presetImage || STUDIO_PRESETS[0].image,
    specs:
      parseSpecsInput(specsText).length > 0
        ? parseSpecsInput(specsText)
        : CATEGORY_MAP[category].specPlaceholder.split(',').map((s) => s.trim()),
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

  const handleSubmit = (e: React.FormEvent) => {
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
    // Reset form smoothly
    setName('')
    setBrand('')
    setPrice('')
    setTagline('')
    setDescription('')
    setSpecsText('')
    setStock('10')
    onClose()
  }

  const managedProducts = onlyUploaded
    ? products.filter((p) => p.isUserUploaded)
    : products

  const uploadedCount = products.filter((p) => p.isUserUploaded).length

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Upload Goods Studio"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0E0F13]/45 backdrop-blur-md"
          />

          {/* Studio Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[30px] border border-white/60 bg-[#F7F7F5] shadow-[0_40px_100px_-20px_rgba(14,15,19,0.42)]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0F13]/[0.07] bg-white/85 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0E0F13] text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-[18px] font-semibold tracking-tight text-[#0E0F13]">
                    Upload Goods Studio
                  </h2>
                  <p className="text-[12px] text-[#0E0F13]/52">
                    Publish items straight to Just Cart with instant live preview
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-full bg-[#F4F4F1] p-1">
                  <button
                    onClick={() => setTab('upload')}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                      tab === 'upload'
                        ? 'bg-white text-[#0E0F13] shadow-sm'
                        : 'text-[#0E0F13]/58 hover:text-[#0E0F13]'
                    }`}
                  >
                    Upload New Good
                  </button>
                  <button
                    onClick={() => setTab('manage')}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                      tab === 'manage'
                        ? 'bg-white text-[#0E0F13] shadow-sm'
                        : 'text-[#0E0F13]/58 hover:text-[#0E0F13]'
                    }`}
                  >
                    <span>Manage Inventory</span>
                    <span className="font-mono-num rounded-full bg-[#0E0F13]/[0.08] px-1.5 py-0.5 text-[10px]">
                      {products.length}
                    </span>
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/10 bg-white text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white"
                  aria-label="Close studio"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {tab === 'upload' ? (
                  <motion.form
                    key="upload-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="grid gap-7 lg:grid-cols-12"
                  >
                    {/* Left Form Column */}
                    <div className="space-y-5 lg:col-span-7">
                      {/* 1. Category Selector */}
                      <div>
                        <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                          Category
                        </label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {CATEGORY_OPTIONS.map((opt) => {
                            const Icon = opt.icon
                            const isSelected = category === opt.id
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setCategory(opt.id)
                                  // Only auto-switch photo if using one of the stock presets
                                  if (STUDIO_PRESETS.some((p) => p.image === image)) {
                                    const match = STUDIO_PRESETS.find(
                                      (p) => p.category === opt.id,
                                    )
                                    if (match) setImage(match.image)
                                  }
                                }}
                                className={`flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-3 text-[12px] font-semibold transition-all ${
                                  isSelected
                                    ? 'border-[#0E0F13] bg-[#0E0F13] text-white shadow-sm'
                                    : 'border-[#0E0F13]/10 bg-white text-[#0E0F13]/70 hover:border-[#0E0F13]/28'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                                <span className="truncate">{opt.label}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* 2. Image Upload / URL / Studio Presets */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Product Visual
                          </label>
                          <div className="flex items-center gap-1 rounded-full bg-white p-0.5 text-[11px] shadow-xs">
                            <button
                              type="button"
                              onClick={() => setImageMode('file')}
                              className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                                imageMode === 'file'
                                  ? 'bg-[#0E0F13] text-white'
                                  : 'text-[#0E0F13]/60'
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
                                  ? 'bg-[#0E0F13] text-white'
                                  : 'text-[#0E0F13]/60'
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
                            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-white px-4 py-5 text-center transition-colors ${
                              isDragging
                                ? 'border-[#0E0F13] bg-[#0E0F13]/[0.03]'
                                : 'border-[#0E0F13]/15 hover:border-[#0E0F13]/35'
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFilePick(e.target.files?.[0])}
                            />
                            <ImagePlus className="h-6 w-6 text-[#0E0F13]/55" />
                            <p className="mt-2 text-[13px] font-semibold text-[#0E0F13]">
                              {uploadingImage
                                ? 'Optimizing image...'
                                : 'Drop a photo here or click to browse'}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-[#0E0F13]/48">
                              Auto-compressed cleanly for instant storefront loading
                            </p>
                          </div>
                        ) : (
                          <input
                            type="url"
                            value={image.startsWith('data:') ? '' : image}
                            onChange={(e) => setImage(e.target.value)}
                            placeholder="https://example.com/product-photo.jpg"
                            className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                          />
                        )}

                        {/* One-Click Studio Presets */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-medium text-[#0E0F13]/48">
                            Quick presets:
                          </span>
                          {STUDIO_PRESETS.map((preset) => (
                            <button
                              key={preset.image}
                              type="button"
                              onClick={() => {
                                setImage(preset.image)
                                setCategory(preset.category)
                              }}
                              className={`flex items-center gap-1.5 rounded-full border bg-white py-1 pl-1 pr-2.5 text-[11px] font-medium transition-all ${
                                image === preset.image
                                  ? 'border-[#0E0F13] text-[#0E0F13] shadow-xs'
                                  : 'border-[#0E0F13]/10 text-[#0E0F13]/60 hover:border-[#0E0F13]/30'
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

                      {/* 3. Product Core Fields */}
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Product Title *
                          </label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Titanium MagDock Pro"
                            className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Brand
                          </label>
                          <input
                            type="text"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            placeholder="e.g. KOVA LABS"
                            className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-3">
                        <div>
                          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Price (USD) *
                          </label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="1299"
                            className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Stock Qty
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                            Badge
                          </label>
                          <div className="relative">
                            <select
                              value={badge}
                              onChange={(e) => setBadge(e.target.value)}
                              className="h-11 w-full appearance-none rounded-xl border border-[#0E0F13]/12 bg-white py-0 pl-3.5 pr-9 text-[13.5px] leading-[42px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                            >
                              {BADGE_OPTIONS.map((b) => (
                                <option key={b} value={b}>
                                  {b}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                          Short Tagline
                        </label>
                        <input
                          type="text"
                          value={tagline}
                          onChange={(e) => setTagline(e.target.value)}
                          placeholder="One crisp line explaining why buyers will love this."
                          className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                          Specs (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={specsText}
                          onChange={(e) => setSpecsText(e.target.value)}
                          placeholder={CATEGORY_MAP[category].specPlaceholder}
                          className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/55">
                          Full Description
                        </label>
                        <textarea
                          rows={2}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Materials, warranty, dimensions, or special notes..."
                          className="w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 py-2.5 text-[13.5px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none"
                        />
                      </div>

                      {errorMsg && (
                        <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700">
                          {errorMsg}
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(14,15,19,0.2)] transition-colors hover:bg-[#1E2027]"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>Publish to Just Cart Storefront</span>
                      </motion.button>
                    </div>

                    {/* Right Real-Time Preview Column */}
                    <div className="lg:col-span-5">
                      <div className="sticky top-0 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/50">
                            Live Storefront Preview
                          </span>
                          <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                            Real-time
                          </span>
                        </div>
                        <ProductCard
                          product={previewProduct}
                          onAddToCart={() => {}}
                          onQuickView={() => {}}
                          isPreview
                        />
                      </div>
                    </div>
                  </motion.form>
                ) : (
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
                              ? 'bg-[#0E0F13] text-white'
                              : 'bg-white text-[#0E0F13]/65'
                          }`}
                        >
                          All ({products.length})
                        </button>
                        <button
                          onClick={() => setOnlyUploaded(true)}
                          className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                            onlyUploaded
                              ? 'bg-[#0E0F13] text-white'
                              : 'bg-white text-[#0E0F13]/65'
                          }`}
                        >
                          Uploaded ({uploadedCount})
                        </button>
                      </div>

                      <button
                        onClick={onResetCatalog}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/12 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0E0F13]/75 transition-colors hover:border-[#0E0F13]/30 hover:text-[#0E0F13]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset Demo Catalog
                      </button>
                    </div>

                    {managedProducts.length === 0 ? (
                      <div className="rounded-3xl border border-dashed border-[#0E0F13]/15 bg-white py-14 text-center">
                        <p className="text-[14px] font-medium text-[#0E0F13]/65">
                          No uploaded goods yet. Switch to &ldquo;Upload New Good&rdquo; to publish one.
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
                              className="flex items-center gap-4 rounded-2xl border border-[#0E0F13]/[0.06] bg-white p-3 shadow-xs"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-14 w-16 shrink-0 rounded-xl bg-[#F4F4F1] object-contain p-1"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="truncate text-[14px] font-semibold text-[#0E0F13]">
                                    {item.name}
                                  </h4>
                                  {item.isUserUploaded && (
                                    <span className="shrink-0 rounded-full bg-[#0E0F13] px-2 py-0.5 font-mono-num text-[9px] font-semibold uppercase tracking-wider text-white">
                                      Uploaded
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-[12px] text-[#0E0F13]/52">
                                  {CATEGORY_MAP[item.category].label} • {item.brand} •{' '}
                                  <span className="font-mono-num font-semibold text-[#0E0F13]/80">
                                    {formatPrice(item.price)}
                                  </span>
                                </p>
                              </div>
                              <button
                                onClick={() => onDeleteProduct(item.id)}
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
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
