import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { CartItem } from '../types/store'
import { formatPrice, generateOrderId } from '../utils/format'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQty: (productId: string, colorName: string, delta: number) => void
  onRemoveItem: (productId: string, colorName: string) => void
  onClearCart: () => void
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed'
type PaymentMethod = 'card' | 'apple-pay' | 'cod'

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart')
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')

  // Checkout fields
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('card')
  const [orderId, setOrderId] = useState('')
  const [confirmedTotal, setConfirmedTotal] = useState(0)
  const [checkoutError, setCheckoutError] = useState('')

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const hasCar = items.some((i) => i.product.category === 'cars')
  const shipping = items.length === 0 ? 0 : hasCar || subtotal > 1500 ? 0 : 25
  const total = Math.max(0, subtotal - discount + shipping)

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
      setCheckoutError('Please complete name, email, and delivery address.')
      return
    }
    setCheckoutError('')
    setConfirmedTotal(total)
    setOrderId(generateOrderId())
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
    } else if (step === 'checkout') {
      setStep('cart')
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
            className="absolute inset-0 bg-[#0E0F13]/40 backdrop-blur-sm"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white shadow-[-20px_0_60px_rgba(14,15,19,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0E0F13]/[0.07] px-6 py-4">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    onClick={() => setStep('cart')}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white"
                    aria-label="Back to cart"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="text-[17px] font-semibold tracking-tight text-[#0E0F13]">
                    {step === 'cart'
                      ? 'Your Just Cart'
                      : step === 'checkout'
                        ? 'Express Checkout'
                        : 'Order Confirmed'}
                  </h2>
                  {step === 'cart' && (
                    <p className="font-mono-num text-[11px] text-[#0E0F13]/50">
                      {items.reduce((s, i) => s + i.quantity, 0)} item(s) ready
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={handleCloseAndReset}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/10 text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white"
                aria-label="Close cart drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Switcher */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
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
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13]/40">
                          <ShoppingBag className="h-7 w-7" />
                        </span>
                        <h3 className="mt-4 text-[16px] font-semibold text-[#0E0F13]">
                          Your cart is empty
                        </h3>
                        <p className="mt-1 max-w-[240px] text-[13px] text-[#0E0F13]/55">
                          Explore phones, cars, laptops, or televisions and tap Quick Add.
                        </p>
                        <button
                          onClick={onClose}
                          className="mt-6 rounded-full bg-[#0E0F13] px-5 py-2.5 text-[13px] font-semibold text-white"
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
                              className="flex gap-3.5 rounded-2xl border border-[#0E0F13]/[0.06] bg-[#F7F7F5]/70 p-3"
                            >
                              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4F4F1]">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="h-full w-full object-contain p-1"
                                />
                              </div>

                              <div className="flex min-w-0 flex-1 flex-col justify-between">
                                <div>
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="truncate text-[13.5px] font-semibold text-[#0E0F13]">
                                      {item.product.name}
                                    </h4>
                                    <button
                                      onClick={() =>
                                        onRemoveItem(
                                          item.product.id,
                                          item.selectedColor.name,
                                        )
                                      }
                                      className="text-[#0E0F13]/35 transition-colors hover:text-rose-600"
                                      aria-label={`Remove ${item.product.name}`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-[#0E0F13]/55">
                                    <span
                                      className="h-2.5 w-2.5 rounded-full border border-[#0E0F13]/15"
                                      style={{ backgroundColor: item.selectedColor.hex }}
                                    />
                                    <span>{item.selectedColor.name}</span>
                                  </div>
                                </div>

                                <div className="mt-2.5 flex items-center justify-between">
                                  <div className="flex items-center rounded-full border border-[#0E0F13]/10 bg-white px-0.5 py-0.5">
                                    <button
                                      onClick={() =>
                                        onUpdateQty(
                                          item.product.id,
                                          item.selectedColor.name,
                                          -1,
                                        )
                                      }
                                      className="flex h-6 w-6 items-center justify-center rounded-full text-[#0E0F13] hover:bg-[#F4F4F1]"
                                      aria-label="Decrease quantity"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="font-mono-num w-6 text-center text-[12px] font-semibold">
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
                                      className="flex h-6 w-6 items-center justify-center rounded-full text-[#0E0F13] hover:bg-[#F4F4F1]"
                                      aria-label="Increase quantity"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>

                                  <span className="font-mono-num text-[13.5px] font-semibold text-[#0E0F13]">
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
                              <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/40" />
                              <input
                                type="text"
                                value={promoInput}
                                onChange={(e) => setPromoInput(e.target.value)}
                                placeholder="Promo code (try JUST10)"
                                className="h-10 w-full rounded-full border border-[#0E0F13]/12 bg-[#F7F7F5] pl-9 pr-3 text-[12.5px] uppercase placeholder:normal-case focus:border-[#0E0F13]/35 focus:bg-white focus:outline-none"
                              />
                            </div>
                            <button
                              onClick={handleApplyPromo}
                              className="h-10 rounded-full border border-[#0E0F13]/14 bg-white px-4 text-[12.5px] font-semibold text-[#0E0F13] transition-colors hover:bg-[#0E0F13] hover:text-white"
                            >
                              Apply
                            </button>
                          </div>
                          {promoApplied && (
                            <p className="mt-1.5 px-2 text-[11.5px] font-medium text-emerald-700">
                              Code JUST10 applied — 10% saved!
                            </p>
                          )}
                          {promoError && (
                            <p className="mt-1.5 px-2 text-[11.5px] text-rose-600">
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
                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[13.5px] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 text-[13.5px] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52">
                        Delivery Address
                      </label>
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street, Apartment, City"
                        className="w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-[13.5px] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52">
                        Payment Method
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'card' as const, label: 'Card', icon: CreditCard },
                          { id: 'apple-pay' as const, label: 'Apple Pay', icon: Smartphone },
                          { id: 'cod' as const, label: 'On Delivery', icon: Truck },
                        ].map((m) => {
                          const Icon = m.icon
                          const active = payment === m.id
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setPayment(m.id)}
                              className={`flex flex-col items-center gap-1.5 rounded-2xl border py-3 text-[11.5px] font-semibold transition-all ${
                                active
                                  ? 'border-[#0E0F13] bg-[#0E0F13] text-white'
                                  : 'border-[#0E0F13]/12 bg-white text-[#0E0F13]/70'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                              {m.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {checkoutError && (
                      <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700">
                        {checkoutError}
                      </p>
                    )}

                    <div className="rounded-2xl bg-[#F7F7F5] p-4 text-[12.5px] text-[#0E0F13]/68">
                      <p className="font-semibold text-[#0E0F13]">Demo Checkout Mode</p>
                      <p className="mt-1">
                        No real charge occurs. Your order confirmation receipt generates instantly.
                      </p>
                    </div>
                  </motion.form>
                )}

                {step === 'confirmed' && (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    {/* Animated Checkmark Ring */}
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="44"
                          fill="none"
                          stroke="#E7F6EC"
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
                        className="absolute h-10 w-10 text-emerald-600"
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

                    <span className="font-mono-num mt-5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                      Order #{orderId}
                    </span>

                    <h3 className="mt-3 text-[24px] font-semibold tracking-tight text-[#0E0F13]">
                      You&rsquo;re all set, {fullName.split(' ')[0] || 'friend'}.
                    </h3>
                    <p className="mt-2 max-w-[290px] text-[13.5px] leading-relaxed text-[#0E0F13]/60">
                      Receipt sent to <span className="font-medium text-[#0E0F13]">{email}</span>.
                      Our concierge is preparing your dispatch.
                    </p>

                    <div className="mt-6 w-full rounded-2xl border border-[#0E0F13]/[0.07] bg-[#F7F7F5] p-4 text-left">
                      <div className="flex justify-between text-[13px]">
                        <span className="text-[#0E0F13]/58">Total Paid</span>
                        <span className="font-mono-num font-semibold text-[#0E0F13]">
                          {formatPrice(confirmedTotal)}
                        </span>
                      </div>
                      <div className="mt-2 flex justify-between text-[13px]">
                        <span className="text-[#0E0F13]/58">Shipping to</span>
                        <span className="max-w-[190px] truncate font-medium text-[#0E0F13]">
                          {address}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleCloseAndReset}
                      className="mt-7 h-12 w-full rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E2027]"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Totals & CTA */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="border-t border-[#0E0F13]/[0.07] bg-white px-6 py-5">
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#0E0F13]/62">
                    <span>Subtotal</span>
                    <span className="font-mono-num font-medium text-[#0E0F13]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount (JUST10)</span>
                      <span className="font-mono-num font-medium">
                        -{formatPrice(discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#0E0F13]/62">
                    <span>Delivery</span>
                    <span className="font-mono-num font-medium text-[#0E0F13]">
                      {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#0E0F13]/[0.08] pt-2.5 text-[15.5px] font-semibold text-[#0E0F13]">
                    <span>Total</span>
                    <span className="font-mono-num">{formatPrice(total)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(14,15,19,0.18)] transition-colors hover:bg-[#1E2027]"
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
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(14,15,19,0.18)] transition-colors hover:bg-[#1E2027]"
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
