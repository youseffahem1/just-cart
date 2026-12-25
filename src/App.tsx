import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { CheckCircle2, PackageSearch, Plus } from 'lucide-react'
import { getCategoryMeta, INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './data/catalog'
import { getCountryByCode } from './data/countries'
import {
  AppUser,
  CartItem,
  CategoryMeta,
  ChatMessage,
  FlyingItem,
  Product,
  ProductColor,
  SavedCard,
  SortOption,
  UsdtDeposit,
  UsdtNetwork,
} from './types/store'
import { Navbar } from './components/Navbar'
import { HeroSpotlight } from './components/HeroSpotlight'
import { CategoryWorlds } from './components/CategoryWorlds'
import { FilterBar } from './components/FilterBar'
import { ProductCard } from './components/ProductCard'
import { FlyingItemOverlay } from './components/FlyingItemOverlay'
import { FloatingCartDock } from './components/FloatingCartDock'
import { ProductModal } from './components/ProductModal'
import { StudioTab, UploadStudioModal } from './components/UploadStudioModal'
import { CartDrawer } from './components/CartDrawer'
import { CompareDrawer } from './components/CompareDrawer'
import { Footer } from './components/Footer'
import { AuthModal } from './components/AuthModal'
import { WalletModal } from './components/WalletModal'
import { ChatModal } from './components/ChatModal'
import { AdminDrawer } from './components/AdminDrawer'
import { formatPrice } from './utils/format'

const CATEGORIES_STORAGE_KEY = 'just_cart_categories_v1'
const PRODUCTS_STORAGE_KEY = 'just_cart_products_v2'
const LEGACY_PRODUCTS_KEY = 'just_cart_products_v1'
const CART_STORAGE_KEY = 'just_cart_bag_v1'
const THEME_STORAGE_KEY = 'just_cart_theme_v1'
const USERS_STORAGE_KEY = 'just_cart_users_v1'
const CURRENT_USER_KEY = 'just_cart_current_user_v1'
const DEPOSITS_STORAGE_KEY = 'just_cart_deposits_v1'
const CHATS_STORAGE_KEY = 'just_cart_chats_v1'

function loadJsonArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as T[]
  } catch {
    // ignore
  }
  return []
}

function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark'
    }
  } catch {
    // ignore
  }
  return 'light'
}

function loadCategories(): CategoryMeta[] {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY)
    if (!raw) return INITIAL_CATEGORIES
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as CategoryMeta[]
  } catch {
    // ignore storage errors
  }
  return INITIAL_CATEGORIES
}

function loadProducts(): Product[] {
  try {
    const rawV2 = localStorage.getItem(PRODUCTS_STORAGE_KEY)
    if (rawV2) {
      const parsed = JSON.parse(rawV2)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed as Product[]
    }
    // Migrate any user-uploaded items from v1 safely
    const rawV1 = localStorage.getItem(LEGACY_PRODUCTS_KEY)
    if (rawV1) {
      const parsed = JSON.parse(rawV1)
      if (Array.isArray(parsed)) {
        const uploaded = (parsed as Product[])
          .filter((p) => p.isUserUploaded)
          .map((p) => ({
            ...p,
            category:
              p.category === 'phones-accessories' ? 'phones' : p.category,
          }))
        if (uploaded.length > 0) {
          return [...uploaded, ...INITIAL_PRODUCTS]
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_PRODUCTS
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as CartItem[]
  } catch {
    // ignore storage errors
  }
  return []
}

interface ToastMessage {
  id: number
  text: string
  showCart?: boolean
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme)
  const [categories, setCategories] = useState<CategoryMeta[]>(loadCategories)
  const [products, setProducts] = useState<Product[]>(loadProducts)
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all')
  const [priceRange, setPriceRange] = useState<'all' | 'under-500' | '500-2000' | '2000-plus'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('featured')

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [uploadInitialTab, setUploadInitialTab] = useState<StudioTab>('upload')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [compareIds, setCompareIds] = useState<string[]>([])

  // Auth, USDT App Card, Live Chat & Admin Console state
  const [users, setUsers] = useState<AppUser[]>(() => loadJsonArray<AppUser>(USERS_STORAGE_KEY))
  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(CURRENT_USER_KEY)
    } catch {
      return null
    }
  })
  const [deposits, setDeposits] = useState<UsdtDeposit[]>(() =>
    loadJsonArray<UsdtDeposit>(DEPOSITS_STORAGE_KEY),
  )
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    loadJsonArray<ChatMessage>(CHATS_STORAGE_KEY),
  )
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isWalletOpen, setIsWalletOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [guestCountryCode, setGuestCountryCode] = useState<string>(() => {
    try {
      return localStorage.getItem('just_cart_country_v1') || 'US'
    } catch {
      return 'US'
    }
  })

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId],
  )
  const activeCountryCode = currentUser?.countryCode ?? guestCountryCode
  const activeCountry = useMemo(
    () => getCountryByCode(activeCountryCode),
    [activeCountryCode],
  )

  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([])
  const [dockPulse, setDockPulse] = useState(0)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const catalogRef = useRef<HTMLElement | null>(null)
  const dockRef = useRef<HTMLDivElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const anyOverlayOpen =
    Boolean(selectedProduct) ||
    isUploadOpen ||
    isCartOpen ||
    isCompareOpen ||
    isAuthOpen ||
    isWalletOpen ||
    isChatOpen ||
    isAdminOpen

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
    } catch {
      // ignore
    }
  }, [users])

  useEffect(() => {
    try {
      if (currentUserId) localStorage.setItem(CURRENT_USER_KEY, currentUserId)
      else localStorage.removeItem(CURRENT_USER_KEY)
    } catch {
      // ignore
    }
  }, [currentUserId])

  useEffect(() => {
    try {
      localStorage.setItem(DEPOSITS_STORAGE_KEY, JSON.stringify(deposits))
    } catch {
      // ignore
    }
  }, [deposits])

  useEffect(() => {
    try {
      localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(chatMessages))
    } catch {
      // ignore
    }
  }, [chatMessages])

  useEffect(() => {
    if (!anyOverlayOpen) return
    const scrollY = window.scrollY
    const prevBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    }
    const prevHtmlOverflow = document.documentElement.style.overflow

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyStyle.overflow
      document.body.style.position = prevBodyStyle.position
      document.body.style.top = prevBodyStyle.top
      document.body.style.width = prevBodyStyle.width
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior })
    }
  }, [anyOverlayOpen])

  const handleToggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark'
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> }
      }
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

      if (!doc.startViewTransition || prefersReduced) {
        setTheme(nextTheme)
        return
      }

      const x = e?.clientX ?? window.innerWidth - 48
      const y = e?.clientY ?? 32
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = doc.startViewTransition(() => {
        document.documentElement.classList.toggle('dark', nextTheme === 'dark')
        setTheme(nextTheme)
      })

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {
          // ignore if transition cancelled
        })
    },
    [theme],
  )

  useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories))
    } catch {
      // ignore
    }
  }, [categories])

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products))
    } catch {
      // ignore
    }
  }, [products])

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  const showToast = useCallback((text: string, showCart = false) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    setToast({ id: Date.now(), text, showCart })
    toastTimerRef.current = window.setTimeout(() => setToast(null), showCart ? 3800 : 2600)
  }, [])

  const handleChangeCountry = useCallback(
    (newCode: string) => {
      setGuestCountryCode(newCode)
      try {
        localStorage.setItem('just_cart_country_v1', newCode)
      } catch {
        // ignore
      }
      if (currentUser) {
        setUsers((prev) =>
          prev.map((u) => (u.id === currentUser.id ? { ...u, countryCode: newCode } : u)),
        )
      }
      const c = getCountryByCode(newCode)
      showToast(`Currency set to ${c.flag} ${c.currencyCode} (${c.name})`)
    },
    [currentUser, showToast],
  )

  const handleCompleteAuth = useCallback(
    (authUser: AppUser) => {
      setUsers((prev) => {
        const idx = prev.findIndex((u) => u.email.toLowerCase() === authUser.email.toLowerCase())
        if (idx >= 0) {
          const next = [...prev]
          next[idx] = authUser
          return next
        }
        return [authUser, ...prev]
      })
      setCurrentUserId(authUser.id)
      const c = getCountryByCode(authUser.countryCode)
      showToast(`Hi ${authUser.username} ${c.flag} — Email OTP verified!`)
    },
    [showToast],
  )

  const handleSignOut = useCallback(() => {
    setCurrentUserId(null)
    showToast('Signed out')
  }, [showToast])

  const handleFundUsdt = useCallback(
    (network: UsdtNetwork, amountUsdt: number, txHash: string) => {
      if (!currentUser) return
      const newDeposit: UsdtDeposit = {
        id: `dep-${Date.now()}`,
        userId: currentUser.id,
        userEmail: currentUser.email,
        username: currentUser.username,
        network,
        amountUsdt,
        txHash,
        status: 'credited',
        createdAt: Date.now(),
      }
      setDeposits((prev) => [newDeposit, ...prev])
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, usdtBalance: Math.round((u.usdtBalance + amountUsdt) * 100) / 100 }
            : u,
        ),
      )
      showToast(`+${amountUsdt} USDT added to your App Card`)
    },
    [currentUser, showToast],
  )

  const handleUpdateDepositStatus = useCallback(
    (depositId: string, status: 'credited' | 'rejected') => {
      setDeposits((prev) =>
        prev.map((d) => (d.id === depositId ? { ...d, status } : d)),
      )
      showToast(`Deposit marked ${status}`)
    },
    [showToast],
  )

  const handleSaveMaskedCard = useCallback(
    (cardData: Omit<SavedCard, 'id' | 'addedAt'>) => {
      if (!currentUser) return
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUser.id) return u
          const exists = u.savedCards.some(
            (c) => c.last4 === cardData.last4 && c.expiry === cardData.expiry,
          )
          if (exists) return u
          const newCard: SavedCard = {
            ...cardData,
            id: `card-${Date.now()}`,
            addedAt: Date.now(),
          }
          return { ...u, savedCards: [newCard, ...u.savedCards] }
        }),
      )
    },
    [currentUser],
  )

  const handlePayWithUsdt = useCallback(
    (amountUsd: number): boolean => {
      if (!currentUser || currentUser.usdtBalance < amountUsd) return false
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, usdtBalance: Math.max(0, Math.round((u.usdtBalance - amountUsd) * 100) / 100) }
            : u,
        ),
      )
      return true
    },
    [currentUser],
  )

  const handleUserChatMessage = useCallback(
    (text: string) => {
      if (!currentUser) return
      const msg: ChatMessage = {
        id: `msg-${Date.now()}`,
        threadEmail: currentUser.email,
        sender: 'user',
        senderName: currentUser.username,
        text,
        createdAt: Date.now(),
      }
      setChatMessages((prev) => [...prev, msg])
    },
    [currentUser],
  )

  const handleAdminReply = useCallback((threadEmail: string, text: string) => {
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      threadEmail,
      sender: 'admin',
      senderName: 'Admin',
      text,
      createdAt: Date.now(),
    }
    setChatMessages((prev) => [...prev, msg])
  }, [])

  const scrollToCatalog = useCallback(() => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const openStudio = useCallback((tab: StudioTab = 'upload') => {
    setUploadInitialTab(tab)
    setIsUploadOpen(true)
  }, [])

  const handleSelectCategory = useCallback(
    (id: string, shouldScroll = false) => {
      setActiveCategory(id)
      setActiveSubcategory('all')
      if (shouldScroll) {
        window.setTimeout(scrollToCatalog, 40)
      }
    },
    [scrollToCatalog],
  )

  const launchFlyingItem = useCallback((image: string, sourceEl: HTMLElement | null) => {
    const mobileCart = document.getElementById('jc-mobile-cart')
    const dockEl =
      mobileCart && mobileCart.getBoundingClientRect().width > 0
        ? mobileCart
        : dockRef.current
    if (!sourceEl || !dockEl) {
      setDockPulse((n) => n + 1)
      return
    }
    const startRect = sourceEl.getBoundingClientRect()
    const endRect = dockEl.getBoundingClientRect()
    const id = `fly-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setFlyingItems((prev) => [
      ...prev,
      {
        id,
        image,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        endX: endRect.left + Math.min(32, endRect.width / 2),
        endY: endRect.top + endRect.height / 2,
      },
    ])
  }, [])

  const handleFlyingComplete = useCallback((id: string) => {
    setFlyingItems((prev) => prev.filter((item) => item.id !== id))
    setDockPulse((n) => n + 1)
  }, [])

  const handleAddToCart = useCallback(
    (
      product: Product,
      color?: ProductColor,
      quantity = 1,
      sourceEl: HTMLElement | null = null,
    ) => {
      const chosenColor = color ?? product.colors[0] ?? { name: 'Standard', hex: '#0E0F13' }
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (i) =>
            i.product.id === product.id &&
            i.selectedColor.name === chosenColor.name,
        )
        if (existingIdx >= 0) {
          const next = [...prev]
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + quantity,
          }
          return next
        }
        return [...prev, { product, quantity, selectedColor: chosenColor }]
      })
      launchFlyingItem(product.image, sourceEl)
      showToast(`Added ${product.name}`, true)
    },
    [launchFlyingItem, showToast],
  )

  const handleUpdateQty = useCallback(
    (productId: string, colorName: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.selectedColor.name === colorName
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      )
    },
    [],
  )

  const handleRemoveCartItem = useCallback((productId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedColor.name === colorName),
      ),
    )
  }, [])

  const handleClearCart = useCallback(() => {
    setCart([])
  }, [])

  const handleToggleCompare = useCallback(
    (product: Product) => {
      setCompareIds((prev) => {
        if (prev.includes(product.id)) {
          return prev.filter((id) => id !== product.id)
        }
        if (prev.length >= 3) {
          showToast('Compare up to 3 items at a time')
          return prev
        }
        showToast(`Added ${product.name} to Compare`)
        return [...prev, product.id]
      })
    },
    [showToast],
  )

  const handlePublishProduct = useCallback(
    (newProduct: Product) => {
      setProducts((prev) => [newProduct, ...prev])
      setActiveCategory('all')
      setActiveSubcategory('all')
      setSortBy('newest')
      showToast(`Published "${newProduct.name}" to storefront`)
      window.setTimeout(scrollToCatalog, 160)
    },
    [scrollToCatalog, showToast],
  )

  const handleDeleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId))
      setCart((prev) => prev.filter((i) => i.product.id !== productId))
      setCompareIds((prev) => prev.filter((id) => id !== productId))
      showToast('Listing removed from inventory')
    },
    [showToast],
  )

  const handleResetCatalog = useCallback(() => {
    setCategories(INITIAL_CATEGORIES)
    setProducts(INITIAL_PRODUCTS)
    setActiveCategory('all')
    setActiveSubcategory('all')
    showToast('Demo categories & catalog restored')
  }, [showToast])

  const handleCreateCategory = useCallback(
    (newCat: CategoryMeta) => {
      setCategories((prev) => [...prev, newCat])
      showToast(`Created "${newCat.label}" category`)
    },
    [showToast],
  )

  const handleAddSubcategory = useCallback(
    (categoryId: string, subName: string) => {
      setCategories((prev) =>
        prev.map((c) => {
          if (c.id !== categoryId) return c
          if (c.subcategories.some((s) => s.toLowerCase() === subName.toLowerCase())) {
            return c
          }
          return { ...c, subcategories: [...c.subcategories, subName] }
        }),
      )
      showToast(`Added sub-category "${subName}"`)
    },
    [showToast],
  )

  const handleDeleteCategory = useCallback(
    (categoryId: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId))
      if (activeCategory === categoryId) {
        setActiveCategory('all')
        setActiveSubcategory('all')
      }
      showToast('Custom category removed')
    },
    [activeCategory, showToast],
  )

  // Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length }
    categories.forEach((c) => {
      counts[c.id] = 0
    })
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] ?? 0) + 1
    })
    return counts
  }, [products, categories])

  const subcategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    if (activeCategory === 'all') return counts
    products
      .filter((p) => p.category === activeCategory && p.subcategory)
      .forEach((p) => {
        const sub = p.subcategory!
        counts[sub] = (counts[sub] ?? 0) + 1
      })
    return counts
  }, [products, activeCategory])

  // Filtered catalog
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false
      if (
        activeCategory !== 'all' &&
        activeSubcategory !== 'all' &&
        p.subcategory !== activeSubcategory
      ) {
        return false
      }
      if (priceRange === 'under-500' && p.price >= 500) return false
      if (priceRange === '500-2000' && (p.price < 500 || p.price > 2000)) return false
      if (priceRange === '2000-plus' && p.price <= 2000) return false
      if (!q) return true
      const catLabel = getCategoryMeta(categories, p.category).label.toLowerCase()
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        (p.subcategory ?? '').toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q)) ||
        catLabel.includes(q)
      )
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'newest') return [...list].sort((a, b) => b.createdAt - a.createdAt)
    return list
  }, [products, categories, activeCategory, activeSubcategory, priceRange, searchQuery, sortBy])

  const comparedProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [products, compareIds],
  )

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  )

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  )

  const currentCatMeta = getCategoryMeta(categories, activeCategory)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F7F7F5] text-[#0E0F13] transition-colors duration-200 dark:bg-[#090A0D] dark:text-[#F5F5F7]">
        <Navbar
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenUpload={() => openStudio('upload')}
          onOpenCreateCategory={() => openStudio('categories')}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          user={currentUser}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenWallet={() => setIsWalletOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <main>
          <div className="hidden sm:block">
            <HeroSpotlight
              categories={categories}
              products={products}
              activeCategory={activeCategory}
              country={activeCountry}
              onExplore={scrollToCatalog}
              onOpenUpload={() => openStudio('upload')}
              onQuickAdd={(product, sourceEl) =>
                handleAddToCart(product, product.colors[0], 1, sourceEl)
              }
              onOpenProduct={(product) => setSelectedProduct(product)}
            />

            {/* Interactive Category Worlds Explorer */}
            <CategoryWorlds
              categories={categories}
              products={products}
              activeCategory={activeCategory}
              onSelectCategory={(id) => handleSelectCategory(id, true)}
              onCreateCategory={() => openStudio('categories')}
            />
          </div>

          {/* Catalog Section */}
          <section
            ref={catalogRef}
            id="catalog"
            className="mx-auto max-w-7xl scroll-mt-20 px-2 pt-2.5 sm:px-6 sm:pt-16 lg:px-8"
          >
            <div className="mb-6 hidden flex-wrap items-end justify-between gap-3 sm:mb-7 sm:flex sm:gap-4">
              <div>
                <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0E0F13]/45 dark:text-white/45 sm:text-[11px]">
                  Live Storefront
                </p>
                <h2 className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-[#0E0F13] dark:text-[#F5F5F7] sm:mt-1.5 sm:text-[38px]">
                  {currentCatMeta.label}
                  {activeSubcategory !== 'all' ? ` — ${activeSubcategory}` : ''}
                  <span className="font-editorial ml-2 font-normal italic text-[#0E0F13]/52 dark:text-white/50">
                    ({filteredProducts.length})
                  </span>
                </h2>
                <p className="mt-1 max-w-xl text-[14px] text-[#0E0F13]/58 dark:text-white/56 sm:text-[14.5px]">
                  {currentCatMeta.description}
                </p>
              </div>

              <button
                onClick={() => openStudio('upload')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0F13]/14 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0E0F13] shadow-xs transition-colors hover:border-[#0E0F13]/30 hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-[#13151B] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Your Listing</span>
              </button>
            </div>

            <FilterBar
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={(id) => handleSelectCategory(id, false)}
              activeSubcategory={activeSubcategory}
              onSelectSubcategory={setActiveSubcategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              countryCode={activeCountryCode}
              onChangeCountry={handleChangeCountry}
              onResetAll={() => {
                setSearchQuery('')
                setActiveCategory('all')
                setActiveSubcategory('all')
                setPriceRange('all')
                setSortBy('featured')
              }}
              categoryCounts={categoryCounts}
              subcategoryCounts={subcategoryCounts}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 flex flex-col items-center justify-center rounded-[28px] border border-dashed border-[#0E0F13]/16 bg-white/70 py-20 text-center dark:border-white/16 dark:bg-[#13151B]/70"
              >
                <PackageSearch className="h-10 w-10 text-[#0E0F13]/35 dark:text-white/35" />
                <h3 className="mt-3 text-[17px] font-semibold text-[#0E0F13] dark:text-white">
                  No goods in this view yet
                </h3>
                <p className="mt-1 text-[13.5px] text-[#0E0F13]/55 dark:text-white/55">
                  Try clearing your filters or upload a new listing into this category.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setActiveCategory('all')
                      setActiveSubcategory('all')
                      setPriceRange('all')
                    }}
                    className="rounded-full border border-[#0E0F13]/14 bg-white px-5 py-2 text-[13px] font-semibold text-[#0E0F13] dark:border-white/14 dark:bg-white/[0.08] dark:text-white"
                  >
                    Show All Goods
                  </button>
                  <button
                    onClick={() => openStudio('upload')}
                    className="rounded-full bg-[#0E0F13] px-5 py-2 text-[13px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                  >
                    + Upload Goods
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence>
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      categories={categories}
                      country={activeCountry}
                      index={index}
                      onAddToCart={(p, el) =>
                        handleAddToCart(p, p.colors[0], 1, el)
                      }
                      onQuickView={(p) => setSelectedProduct(p)}
                      isCompared={compareIds.includes(product.id)}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </section>
        </main>

        <Footer
          categories={categories}
          onSelectCategory={handleSelectCategory}
          onOpenUpload={() => openStudio('upload')}
          onOpenCreateCategory={() => openStudio('categories')}
          onOpenWallet={() => setIsWalletOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <FloatingCartDock
          ref={dockRef}
          items={cart}
          totalCount={cartCount}
          subtotal={cartSubtotal}
          country={activeCountry}
          compareCount={compareIds.length}
          pulseSignal={dockPulse}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenUpload={() => openStudio('upload')}
          onOpenCompare={() => setIsCompareOpen(true)}
        />

        <FlyingItemOverlay
          items={flyingItems}
          onComplete={handleFlyingComplete}
        />

        <ProductModal
          product={selectedProduct}
          categories={categories}
          country={activeCountry}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, color, qty, sourceEl) =>
            handleAddToCart(product, color, qty, sourceEl)
          }
        />

        <UploadStudioModal
          isOpen={isUploadOpen}
          initialTab={uploadInitialTab}
          onClose={() => setIsUploadOpen(false)}
          categories={categories}
          products={products}
          onPublishProduct={handlePublishProduct}
          onDeleteProduct={handleDeleteProduct}
          onResetCatalog={handleResetCatalog}
          onCreateCategory={handleCreateCategory}
          onAddSubcategory={handleAddSubcategory}
          onDeleteCategory={handleDeleteCategory}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          user={currentUser}
          country={activeCountry}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenWallet={() => {
            setIsCartOpen(false)
            setIsWalletOpen(true)
          }}
          onSaveMaskedCard={handleSaveMaskedCard}
          onPayWithUsdt={handlePayWithUsdt}
        />

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          users={users}
          onCompleteAuth={handleCompleteAuth}
        />

        <WalletModal
          isOpen={isWalletOpen}
          onClose={() => setIsWalletOpen(false)}
          user={currentUser}
          countryCode={activeCountryCode}
          onChangeCountry={handleChangeCountry}
          deposits={deposits}
          onFundUsdt={handleFundUsdt}
          onOpenAuth={() => setIsAuthOpen(true)}
          onSignOut={handleSignOut}
        />

        <ChatModal
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          user={currentUser}
          messages={chatMessages}
          onSendMessage={handleUserChatMessage}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        <AdminDrawer
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          users={users}
          deposits={deposits}
          messages={chatMessages}
          onAdminReply={handleAdminReply}
          onUpdateDepositStatus={handleUpdateDepositStatus}
        />

        <CompareDrawer
          isOpen={isCompareOpen}
          onClose={() => setIsCompareOpen(false)}
          categories={categories}
          products={comparedProducts}
          onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
          onAddToCart={(p, el) => handleAddToCart(p, p.colors[0], 1, el)}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="fixed left-1/2 top-3 z-[60] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/12 bg-[#0E0F13]/95 px-3.5 py-2 text-[12px] font-medium text-white shadow-xl backdrop-blur-md dark:border-white/18 dark:bg-[#191C24]/95 sm:top-4 sm:px-4 sm:text-[12.5px]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{toast.text}</span>
              {toast.showCart && (
                <>
                  <span className="font-mono-num shrink-0 text-white/75">
                    • {formatPrice(cartSubtotal)}
                  </span>
                  <button
                    onClick={() => {
                      setToast(null)
                      setIsCartOpen(true)
                    }}
                    className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0E0F13] transition-transform active:scale-95"
                  >
                    View Cart →
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
