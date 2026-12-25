import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
  Wallet,
  X,
} from 'lucide-react'
import { AppUser, CartItem, CountryInfo, SavedCard } from '../types/store'
import { formatLocalPrice, formatPrice, generateOrderId } from '../utils/format'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQty: (productId: string, colorName: string, delta: number) => void
  onRemoveItem: (productId: string, colorName: string) => void
  onClearCart: () => void
  user: AppUser | null
  country?: CountryInfo | null
  onOpenAuth: () => void
  onOpenWallet: () => void
  onSaveMaskedCard: (card: Omit<SavedCard, 'id' | 'addedAt'>) => void
  onPayWithUsdt: (amountUsd: number) => boolean
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed'
type PaymentMethod = 'card' | 'usdt-card' | 'apple-pay' | 'cod'

function formatCardNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }
  return digits
}

function detectCardBrand(digits: string): string {
  if (digits.startsWith('4')) return 'VISA'
  if (digits.startsWith('5')) return 'MASTERCARD'
  if (digits.startsWith('3')) return 'AMEX'
  return 'JUST PAY'
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  user,
  country,
  onOpenAuth,
  onOpenWallet,
  onSaveMaskedCard,
  onPayWithUsdt,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart')
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')

  // Checkout customer fields
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('card')

  // Card payment fields
  const [cardHolder, setCardHolder] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [cardPin, setCardPin] = useState('')
  const [showPin, setShowPin] = useState(false)

  // Confirmation snapshot (never stores raw card number or PIN)
  const [orderId, setOrderId] = useState('')
  const [confirmedTotal, setConfirmedTotal] = useState(0)
  const [confirmedCardLast4, setConfirmedCardLast4] = useState('')
  const [confirmedExpiry, setConfirmedExpiry] = useState('')
  const [confirmedMethod, setConfirmedMethod] = useState<PaymentMethod>('card')
  const [checkoutError, setCheckoutError] = useState('')

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const hasCar = items.some((i) => i.product.category === 'cars')
  const shipping = items.length === 0 ? 0 : hasCar || subtotal > 1500 ? 0 : 25
  const total = Math.max(0, subtotal - discount + shipping)
  const totalLocal = formatLocalPrice(total, country)

  // Prefill name/email from verified registered user
  useEffect(() => {
    if (user) {
      if (!email) setEmail(user.email)
      if (!fullName) setFullName(user.username)
    }
  }, [user, email, fullName])

  const cardDigits = cardNumber.replace(/\D/g, '')
  const detectedBrand = detectCardBrand(cardDigits)
  const displayCardPreview = (() => {
    const padded = cardDigits.padEnd(16, '•')
    return `${padded.slice(0, 4)} ${padded.slice(4, 8)} ${padded.slice(8, 12)} ${padded.slice(12, 16)}`
  })()

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'JUST10') {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoApplied(false)
      setPromoError('Try code JUST10 for 10% off.')
    }
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || !address.trim()) {
      setCheckoutError('Please complete full name, email, and delivery address.')
      return
    }

    if (payment === 'usdt-card') {
      if (!user) {
        setCheckoutError('Please register and verify your email OTP to use the App Card.')
        return
      }
      if (!onPayWithUsdt(total)) {
        setCheckoutError(
          `Insufficient USDT balance (${formatPrice(user.usdtBalance)} USDT). Fund your App Card with USDT first.`,
        )
        return
      }
    }

    if (payment === 'card') {
      if (!cardHolder.trim()) {
        setCheckoutError('Please enter the cardholder name.')
        return
      }
      if (cardDigits.length !== 16) {
        setCheckoutError('Please enter a valid 16-digit card number.')
        return
      }
      const expMatch = /^(\d{2})\/(\d{2})$/.exec(cardExpiry)
      if (!expMatch) {
        setCheckoutError('Please enter a valid expiry date (MM/YY).')
        return
      }
      const expMonth = Number(expMatch[1])
      const expYear = 2000 + Number(expMatch[2])
      if (expMonth < 1 || expMonth > 12) {
        setCheckoutError('Expiry month must be between 01 and 12.')
        return
      }
      const now = new Date()
      const currentYear = now.getFullYear()
      const currentMonth = now.getMonth() + 1
      if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
        setCheckoutError('This card expiry date is in the past.')
        return
      }
      if (cardCvv.length < 3 || cardCvv.length > 4) {
        setCheckoutError('Please enter a valid 3 or 4-digit CVV.')
        return
      }
      if (cardPin.length !== 4) {
        setCheckoutError('Please enter your 4-digit card PIN.')
        return
      }
      // Save only safe masked metadata linked to the registered email (never raw number/CVV/PIN)
      if (user) {
        onSaveMaskedCard({
          brand: detectedBrand,
          last4: cardDigits.slice(-4),
          expiry: cardExpiry,
          cardholder: cardHolder.trim(),
          linkedEmail: user.email,
        })
      }
    }

    setCheckoutError('')
    setConfirmedTotal(total)
    setConfirmedMethod(payment)
    setConfirmedCardLast4(payment === 'card' ? cardDigits.slice(-4) : '')
    setConfirmedExpiry(payment === 'card' ? cardExpiry : '')
    setOrderId(generateOrderId())
    // Clear sensitive card inputs immediately
    setCardNumber('')
    setCardCvv('')
    setCardPin('')
    setShowPin(false)
    setStep('confirmed')
  }

  const handleCloseAndReset = () => {
    if (step === 'confirmed') {
      onClearCart()
      setStep('cart')
      setPromoApplied(false)
      setPromoInput('')
      setFullName('')
      setEmail('')
      setAddress('')
      setCardHolder('')
      setCardNumber('')
      setCardExpiry('')
      setCardCvv('')
      setCardPin('')
      setShowPin(false)
      setConfirmedCardLast4('')
      setConfirmedExpiry('')
    } else if (step === 'checkout') {
      setStep('cart')
      setCheckoutError('')
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseAndReset}
            className="touch-none absolute inset-0 bg-[#0E0F13]/45 backdrop-blur-sm dark:bg-black/68"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-[100dvh] w-full flex-col bg-white shadow-[-20px_0_60px_rgba(14,15,19,0.2)] dark:border-l dark:border-white/[0.08] dark:bg-[#111318] dark:shadow-[-20px_0_60px_rgba(0,0,0,0.65)] sm:max-w-[460px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0E0F13]/[0.07] px-5 py-4 dark:border-white/[0.08] sm:px-6">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    onClick={() => {
                      setStep('cart')
                      setCheckoutError('')
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
                    aria-label="Back to cart"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="text-[17px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                    {step === 'cart'
                      ? 'Your Just Cart'
                      : step === 'checkout'
                        ? 'Express Checkout'
                        : 'Order Confirmed'}
                  </h2>
                  {step === 'cart' && (
                    <p className="font-mono-num text-[11px] text-[#0E0F13]/50 dark:text-white/50">
                      {items.reduce((s, i) => s + i.quantity, 0)} item(s) ready
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={handleCloseAndReset}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/10 text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
                aria-label="Close cart drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Switcher */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <AnimatePresence mode="wait">
                {step === 'cart' && (
                  <motion.div
                    key="step-cart"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    {items.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-20 text-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13]/40 dark:bg-white/[0.08] dark:text-white/45">
                          <ShoppingBag className="h-7 w-7" />
                        </span>
                        <h3 className="mt-4 text-[16px] font-semibold text-[#0E0F13] dark:text-white">
                          Your cart is empty
                        </h3>
                        <p className="mt-1 max-w-[240px] text-[13px] text-[#0E0F13]/55 dark:text-white/55">
                          Explore phones, cars, watches, TVs, and more — then tap Quick Add.
                        </p>
                        <button
                          onClick={onClose}
                          className="mt-6 rounded-full bg-[#0E0F13] px-5 py-2.5 text-[13px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                        >
                          Continue Shopping
                        </button>
                      </div>
                    ) : (
                      <>
                        <AnimatePresence>
                          {items.map((item) => (
                            <motion.div
                              key={`${item.product.id}-${item.selectedColor.name}`}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                              transition={{ duration: 0.24 }}
                              className="flex gap-3.5 rounded-2xl border border-[#0E0F13]/[0.06] bg-[#F7F7F5]/70 p-3 dark:border-white/[0.08] dark:bg-white/[0.04]"
                            >
                              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4F4F1] dark:bg-[#EAEAE6]">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="h-full w-full object-contain p-1"
                                />
                              </div>

                              <div className="flex min-w-0 flex-1 flex-col justify-between">
                                <div>
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="truncate text-[13.5px] font-semibold text-[#0E0F13] dark:text-white">
                                      {item.product.name}
                                    </h4>
                                    <button
                                      onClick={() =>
                                        onRemoveItem(
                                          item.product.id,
                                          item.selectedColor.name,
                                        )
                                      }
                                      className="text-[#0E0F13]/35 transition-colors hover:text-rose-600 dark:text-white/40 dark:hover:text-rose-400"
                                      aria-label={`Remove ${item.product.name}`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-[#0E0F13]/55 dark:text-white/55">
                                    <span
                                      className="h-2.5 w-2.5 rounded-full border border-[#0E0F13]/15 dark:border-white/25"
                                      style={{ backgroundColor: item.selectedColor.hex }}
                                    />
                                    <span>{item.selectedColor.name}</span>
                                  </div>
                                </div>

                                <div className="mt-2.5 flex items-center justify-between">
                                  <div className="flex items-center rounded-full border border-[#0E0F13]/10 bg-white px-0.5 py-0.5 dark:border-white/12 dark:bg-white/[0.08]">
                                    <button
                                      onClick={() =>
                                        onUpdateQty(
                                          item.product.id,
                                          item.selectedColor.name,
                                          -1,
                                        )
                                      }
                                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#0E0F13] hover:bg-[#F4F4F1] dark:text-white dark:hover:bg-white/12"
                                      aria-label="Decrease quantity"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="font-mono-num w-6 text-center text-[12px] font-semibold dark:text-white">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() =>
                                        onUpdateQty(
                                          item.product.id,
                                          item.selectedColor.name,
                                          1,
                                        )
                                      }
                                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#0E0F13] hover:bg-[#F4F4F1] dark:text-white dark:hover:bg-white/12"
                                      aria-label="Increase quantity"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>

                                  <span className="font-mono-num text-[13.5px] font-semibold text-[#0E0F13] dark:text-white">
                                    {formatPrice(item.product.price * item.quantity)}
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Promo Code Box */}
                        <div className="pt-2">
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/40 dark:text-white/40" />
                              <input
                                type="text"
                                value={promoInput}
                                onChange={(e) => setPromoInput(e.target.value)}
                                placeholder="Promo code (try JUST10)"
                                className="h-11 w-full rounded-full border border-[#0E0F13]/12 bg-[#F7F7F5] pl-9 pr-3 text-[16px] uppercase text-[#0E0F13] placeholder:normal-case focus:border-[#0E0F13]/35 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:h-10 sm:text-[12.5px]"
                              />
                            </div>
                            <button
                              onClick={handleApplyPromo}
                              className="h-11 rounded-full border border-[#0E0F13]/14 bg-white px-4 text-[12.5px] font-semibold text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D] sm:h-10"
                            >
                              Apply
                            </button>
                          </div>
                          {promoApplied && (
                            <p className="mt-1.5 px-2 text-[11.5px] font-medium text-emerald-700 dark:text-emerald-400">
                              Code JUST10 applied — 10% saved!
                            </p>
                          )}
                          {promoError && (
                            <p className="mt-1.5 px-2 text-[11.5px] text-rose-600 dark:text-rose-400">
                              {promoError}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {step === 'checkout' && (
                  <motion.form
                    id="checkout-form"
                    key="step-checkout"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handlePlaceOrder}
                    className="space-y-4"
                  >
                    {/* Registered Email Identity Banner */}
                    {user ? (
                      <div className="flex items-center justify-between rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-[12px] text-emerald-900 dark:text-emerald-200">
                        <div className="min-w-0">
                          <p className="font-semibold">
                            Hi {user.username} {country?.flag}
                          </p>
                          <p className="truncate opacity-80">
                            Cards linked to: <span className="font-semibold">{user.email}</span>
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-emerald-600/20 px-2 py-0.5 font-mono-num text-[9.5px] font-bold uppercase text-emerald-800 dark:text-emerald-300">
                          OTP ✓
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-[12px] text-amber-900 dark:text-amber-200">
                        <p className="leading-snug">
                          Register with email OTP to link cards &amp; pay with USDT App Card.
                        </p>
                        <button
                          type="button"
                          onClick={onOpenAuth}
                          className="shrink-0 rounded-full bg-[#0E0F13] px-3 py-1.5 text-[11px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                        >
                          Register
                        </button>
                      </div>
                    )}

                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52">
                        Delivery Address
                      </label>
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street, Apartment, City"
                        className="w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52">
                        Payment Method
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {[
                          { id: 'card' as const, label: 'Card', icon: CreditCard },
                          { id: 'usdt-card' as const, label: 'App Card', icon: Wallet },
                          { id: 'apple-pay' as const, label: 'Apple Pay', icon: Smartphone },
                          { id: 'cod' as const, label: 'On Delivery', icon: Truck },
                        ].map((m) => {
                          const Icon = m.icon
                          const active = payment === m.id
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                setPayment(m.id)
                                setCheckoutError('')
                              }}
                              className={`flex flex-col items-center gap-1.5 rounded-2xl border py-3 text-[11.5px] font-semibold transition-all ${
                                active
                                  ? 'border-[#0E0F13] bg-[#0E0F13] text-white dark:border-white dark:bg-white dark:text-[#090A0D]'
                                  : 'border-[#0E0F13]/12 bg-white text-[#0E0F13]/70 dark:border-white/12 dark:bg-white/[0.05] dark:text-white/70'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                              {m.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* App Card (USDT Balance) panel */}
                    {payment === 'usdt-card' && (
                      <div className="space-y-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-[12.5px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#0E0F13] dark:text-white">
                            Just Cart App Card (USDT Only)
                          </span>
                          <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-300">
                            {user ? `${formatPrice(user.usdtBalance)} USDT` : 'Not signed in'}
                          </span>
                        </div>
                        <p className="text-[#0E0F13]/65 dark:text-white/65">
                          {user
                            ? user.usdtBalance >= total
                              ? `Ready to pay ${formatPrice(total)} from your USDT balance (${user.email}).`
                              : `Need ${formatPrice(total - user.usdtBalance)} more USDT. Fund your App Card using USDT.`
                            : 'Register with email OTP first to unlock your USDT App Card.'}
                        </p>
                        {(!user || user.usdtBalance < total) && (
                          <button
                            type="button"
                            onClick={user ? onOpenWallet : onOpenAuth}
                            className="rounded-full bg-emerald-600 px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-emerald-700"
                          >
                            {user ? 'Fund App Card with USDT' : 'Register / Verify Email'}
                          </button>
                        )}
                      </div>
                    )}

                    {/* Interactive Card Details + Expiry Date + CVV + 4-Digit PIN */}
                    <AnimatePresence initial={false}>
                      {payment === 'card' && (
                        <motion.div
                          key="card-details-panel"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3.5 pt-1">
                            {/* Live Virtual Card Preview */}
                            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#14171F] via-[#1D2230] to-[#0E1016] p-4 text-white shadow-[0_18px_40px_-14px_rgba(14,15,19,0.55)]">
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.07] blur-2xl"
                              />
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="h-6 w-8 rounded-md border border-amber-200/40 bg-gradient-to-br from-amber-200/70 to-amber-500/40" />
                                  <Lock className="h-3.5 w-3.5 text-white/60" />
                                </div>
                                <div className="flex items-center gap-2">
                                  {cardPin.length === 4 && (
                                    <span className="font-mono-num rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                                      PIN Ready
                                    </span>
                                  )}
                                  <span className="font-mono-num text-[11px] font-semibold tracking-[0.16em] text-white/85">
                                    {detectedBrand}
                                  </span>
                                </div>
                              </div>

                              <p className="font-mono-num mt-5 text-[16px] font-medium tracking-[0.14em] text-white sm:text-[17px]">
                                {displayCardPreview}
                              </p>

                              <div className="mt-4 flex items-end justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="font-mono-num text-[8.5px] uppercase tracking-[0.16em] text-white/45">
                                    {user ? user.email : 'Cardholder'}
                                  </p>
                                  <p className="mt-0.5 truncate text-[12px] font-semibold uppercase tracking-[0.06em] text-white/90">
                                    {cardHolder.trim() || fullName.trim() || 'CARDHOLDER NAME'}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-mono-num text-[8.5px] uppercase tracking-[0.16em] text-white/45">
                                    Expires
                                  </p>
                                  <p className="font-mono-num mt-0.5 text-[12.5px] font-semibold text-white/95">
                                    {cardExpiry || 'MM/YY'}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Cardholder Name */}
                            <div>
                              <label
                                htmlFor="jc-card-holder"
                                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                              >
                                Cardholder Name
                              </label>
                              <input
                                id="jc-card-holder"
                                type="text"
                                autoComplete="cc-name"
                                value={cardHolder}
                                onChange={(e) => setCardHolder(e.target.value)}
                                placeholder="Name on card"
                                className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                              />
                            </div>

                            {/* Card Number */}
                            <div>
                              <label
                                htmlFor="jc-card-number"
                                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                              >
                                Card Number
                              </label>
                              <div className="relative">
                                <CreditCard className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/40 dark:text-white/40" />
                                <input
                                  id="jc-card-number"
                                  type="text"
                                  inputMode="numeric"
                                  autoComplete="cc-number"
                                  value={cardNumber}
                                  onChange={(e) =>
                                    setCardNumber(formatCardNumberInput(e.target.value))
                                  }
                                  placeholder="4532 1234 5678 9012"
                                  className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] pl-10 pr-3.5 text-[16px] tracking-wider text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                                />
                              </div>
                            </div>

                            {/* Expiry Date & CVV (2-column) + Dedicated 4-Digit Card PIN Row */}
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label
                                  htmlFor="jc-card-expiry"
                                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                                >
                                  Expiry Date
                                </label>
                                <input
                                  id="jc-card-expiry"
                                  type="text"
                                  inputMode="numeric"
                                  autoComplete="cc-exp"
                                  maxLength={5}
                                  value={cardExpiry}
                                  onChange={(e) =>
                                    setCardExpiry(formatExpiryInput(e.target.value))
                                  }
                                  placeholder="MM/YY"
                                  className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor="jc-card-cvv"
                                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                                >
                                  CVV
                                </label>
                                <input
                                  id="jc-card-cvv"
                                  type="text"
                                  inputMode="numeric"
                                  autoComplete="cc-csc"
                                  maxLength={4}
                                  value={cardCvv}
                                  onChange={(e) =>
                                    setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                                  }
                                  placeholder="123"
                                  className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                                />
                              </div>
                            </div>

                            <div>
                              <div className="mb-1.5 flex items-center justify-between">
                                <label
                                  htmlFor="jc-card-pin"
                                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                                >
                                  Card PIN
                                </label>
                                <span className="font-mono-num text-[10px] text-[#0E0F13]/42 dark:text-white/42">
                                  4-digit PIN
                                </span>
                              </div>
                              <div className="relative">
                                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/40 dark:text-white/40" />
                                <input
                                  id="jc-card-pin"
                                  type={showPin ? 'text' : 'password'}
                                  inputMode="numeric"
                                  autoComplete="off"
                                  maxLength={4}
                                  value={cardPin}
                                  onChange={(e) =>
                                    setCardPin(
                                      e.target.value.replace(/\D/g, '').slice(0, 4),
                                    )
                                  }
                                  placeholder="••••"
                                  className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] pl-10 pr-11 text-[16px] tracking-[0.35em] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[14px]"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPin((s) => !s)}
                                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#0E0F13]/50 hover:bg-[#0E0F13]/[0.06] hover:text-[#0E0F13] dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
                                  aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                                >
                                  {showPin ? (
                                    <EyeOff className="h-4 w-4" />
                                  ) : (
                                    <Eye className="h-4 w-4" />
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {checkoutError && (
                      <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                        {checkoutError}
                      </p>
                    )}

                    <div className="flex items-start gap-2.5 rounded-2xl bg-[#F7F7F5] p-3.5 text-[12px] text-[#0E0F13]/68 dark:bg-white/[0.05] dark:text-white/62">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <p className="font-semibold text-[#0E0F13] dark:text-white">
                          Demo Checkout Mode
                        </p>
                        <p className="mt-0.5">
                          No real charge occurs and card/PIN details are never stored or transmitted.
                        </p>
                      </div>
                    </div>
                  </motion.form>
                )}

                {step === 'confirmed' && (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="flex flex-col items-center py-8 text-center sm:py-10"
                  >
                    {/* Animated Checkmark Ring */}
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="44"
                          fill="none"
                          stroke="currentColor"
                          className="text-emerald-100 dark:text-emerald-500/20"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="44"
                          fill="none"
                          stroke="#16A34A"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray="276.46"
                          initial={{ strokeDashoffset: 276.46 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </svg>
                      <motion.svg
                        className="absolute h-10 w-10 text-emerald-600 dark:text-emerald-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          strokeDasharray="24"
                          initial={{ strokeDashoffset: 24 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{ delay: 0.25, duration: 0.45 }}
                        />
                      </motion.svg>
                    </div>

                    <span className="font-mono-num mt-5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      Order #{orderId}
                    </span>

                    <h3 className="mt-3 text-[24px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                      You&rsquo;re all set, {fullName.split(' ')[0] || 'friend'}.
                    </h3>
                    <p className="mt-2 max-w-[290px] text-[13.5px] leading-relaxed text-[#0E0F13]/60 dark:text-white/60">
                      Receipt sent to{' '}
                      <span className="font-medium text-[#0E0F13] dark:text-white">
                        {email}
                      </span>
                      . Our concierge is preparing your dispatch.
                    </p>

                    <div className="mt-6 w-full space-y-2 rounded-2xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5] p-4 text-left dark:border-white/[0.08] dark:bg-white/[0.05]">
                      <div className="flex justify-between text-[13px]">
                        <span className="text-[#0E0F13]/58 dark:text-white/55">
                          Total Paid
                        </span>
                        <span className="font-mono-num font-semibold text-[#0E0F13] dark:text-white">
                          {formatPrice(confirmedTotal)}
                        </span>
                      </div>
                      {confirmedMethod === 'card' && confirmedCardLast4 && (
                        <>
                          <div className="flex justify-between text-[13px]">
                            <span className="text-[#0E0F13]/58 dark:text-white/55">
                              Payment Card
                            </span>
                            <span className="font-mono-num font-medium text-[#0E0F13] dark:text-white">
                              Card •••• {confirmedCardLast4} ({confirmedExpiry})
                            </span>
                          </div>
                          <div className="flex justify-between text-[13px]">
                            <span className="text-[#0E0F13]/58 dark:text-white/55">
                              Security
                            </span>
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              PIN Verified ✓
                            </span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between text-[13px]">
                        <span className="text-[#0E0F13]/58 dark:text-white/55">
                          Shipping to
                        </span>
                        <span className="max-w-[190px] truncate font-medium text-[#0E0F13] dark:text-white">
                          {address}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleCloseAndReset}
                      className="mt-7 h-12 w-full rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Totals & CTA */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="border-t border-[#0E0F13]/[0.07] bg-white px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4 dark:border-white/[0.08] dark:bg-[#111318] sm:px-6 sm:py-5">
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#0E0F13]/62 dark:text-white/60">
                    <span>Subtotal</span>
                    <span className="font-mono-num font-medium text-[#0E0F13] dark:text-white">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                      <span>Discount (JUST10)</span>
                      <span className="font-mono-num font-medium">
                        -{formatPrice(discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#0E0F13]/62 dark:text-white/60">
                    <span>Delivery</span>
                    <span className="font-mono-num font-medium text-[#0E0F13] dark:text-white">
                      {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#0E0F13]/[0.08] pt-2.5 text-[15.5px] font-semibold text-[#0E0F13] dark:border-white/[0.08] dark:text-white">
                    <span>Total</span>
                    <div className="text-right">
                      <span className="font-mono-num">{formatPrice(total)}</span>
                      {totalLocal && (
                        <p className="font-mono-num text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                          ≈ {totalLocal}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {step === 'cart' ? (
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(14,15,19,0.18)] transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    form="checkout-form"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(14,15,19,0.18)] transition-colors hover:bg-[#1E2027] dark:bg-white dark:text-[#090A0D] dark:hover:bg-[#EAEAE6]"
                  >
                    <span>Place Order — {formatPrice(total)}</span>
                  </motion.button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
