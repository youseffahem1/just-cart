import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  Globe,
  LogOut,
  Plus,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react'
import { COUNTRIES, getCountryByCode, USDT_NETWORKS } from '../data/countries'
import { AppUser, UsdtDeposit, UsdtNetwork } from '../types/store'
import { formatDualPrice, formatPrice } from '../utils/format'

interface WalletModalProps {
  isOpen: boolean
  onClose: () => void
  user: AppUser | null
  countryCode: string
  onChangeCountry: (code: string) => void
  deposits: UsdtDeposit[]
  onFundUsdt: (network: UsdtNetwork, amountUsdt: number, txHash: string) => void
  onOpenAuth: () => void
  onSignOut: () => void
}

export function WalletModal({
  isOpen,
  onClose,
  user,
  countryCode,
  onChangeCountry,
  deposits,
  onFundUsdt,
  onOpenAuth,
  onSignOut,
}: WalletModalProps) {
  const [network, setNetwork] = useState<UsdtNetwork>('TRC-20')
  const [amount, setAmount] = useState('250')
  const [txHash, setTxHash] = useState('')
  const [copied, setCopied] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const selectedNet =
    USDT_NETWORKS.find((n) => n.id === network) ?? USDT_NETWORKS[0]
  const country = user ? getCountryByCode(user.countryCode) : null
  const balanceDisplay = user ? formatDualPrice(user.usdtBalance, country) : null
  const userDeposits = user
    ? deposits.filter((d) => d.userEmail.toLowerCase() === user.email.toLowerCase())
    : []

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedNet.address)
    } catch {
      // ignore clipboard errors
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault()
    const num = Number(amount)
    if (!Number.isFinite(num) || num < 10) {
      setErrorMsg('Minimum USDT deposit is 10 USDT.')
      return
    }
    setErrorMsg('')
    onFundUsdt(
      network,
      Math.round(num * 100) / 100,
      txHash.trim() || `TX-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
    )
    setTxHash('')
    setSuccessMsg(`+${num} USDT credited to your App Card!`)
    window.setTimeout(() => setSuccessMsg(''), 3000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Just Cart App Card and USDT Funding"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/55 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[26px] bg-white p-5 pb-[max(22px,env(safe-area-inset-bottom))] shadow-[0_32px_90px_-16px_rgba(14,15,19,0.45)] dark:border dark:border-white/10 dark:bg-[#13151B] sm:rounded-[28px] sm:p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                  <Wallet className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-[18px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                    Just Cart App Card
                  </h2>
                  <p className="text-[12px] text-[#0E0F13]/55 dark:text-white/55">
                    Funded exclusively with USDT (TRC-20 / ERC-20 / BEP-20)
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/12 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
                aria-label="Close wallet"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!user ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#0E0F13]/15 bg-[#F7F7F5] p-6 text-center dark:border-white/15 dark:bg-white/[0.04]">
                <Wallet className="mx-auto h-10 w-10 text-[#0E0F13]/40 dark:text-white/40" />
                <h3 className="mt-3 text-[16px] font-semibold text-[#0E0F13] dark:text-white">
                  Register to unlock your App Card
                </h3>
                <p className="mt-1 text-[13px] text-[#0E0F13]/58 dark:text-white/58">
                  Verify your email with OTP and choose your country to see prices in your currency and fund your card with USDT.
                </p>
                <button
                  onClick={() => {
                    onClose()
                    onOpenAuth()
                  }}
                  className="mt-5 rounded-full bg-[#0E0F13] px-6 py-2.5 text-[13px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                >
                  Register / Sign In
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                {/* Branded Virtual App Card */}
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0E1318] via-[#122620] to-[#0A0E12] p-5 text-white shadow-[0_20px_50px_-14px_rgba(0,0,0,0.5)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl"
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-emerald-300/90">
                        Just Cart • USDT App Card
                      </p>
                      <p className="mt-1 text-[18px] font-bold tracking-tight">
                        Hi {user.username} {country?.flag}
                      </p>
                      <p className="text-[12px] text-white/70">{user.email}</p>
                    </div>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      USDT ONLY
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-white/50">
                        Available Balance
                      </p>
                      <p className="font-mono-num mt-0.5 text-[28px] font-bold leading-none text-white">
                        {balanceDisplay?.usd}
                      </p>
                      {balanceDisplay?.local && (
                        <p className="font-mono-num mt-1 text-[12px] text-emerald-200/85">
                          ≈ {balanceDisplay.local} ({country?.currencyCode})
                        </p>
                      )}
                    </div>
                    <div className="text-right text-[11px] text-white/65">
                      <p>{country?.name}</p>
                      <p className="font-mono-num text-emerald-300">Verified ✓</p>
                    </div>
                  </div>
                </div>

                {/* Country & Currency Switcher */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#0E0F13]/[0.08] bg-[#F7F7F5]/80 p-3 dark:border-white/[0.08] dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#0E0F13] dark:text-white">
                    <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Display Currency</span>
                  </div>
                  <div className="relative min-w-[165px]">
                    <select
                      value={countryCode}
                      onChange={(e) => onChangeCountry(e.target.value)}
                      aria-label="Change display currency"
                      className="h-9 w-full appearance-none rounded-xl border border-[#0E0F13]/12 bg-white pl-3 pr-8 text-[13px] font-semibold text-[#0E0F13] focus:outline-none dark:border-white/14 dark:bg-[#0B0D12] dark:text-white"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.currencyCode} — {c.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0E0F13]/50 dark:text-white/50" />
                  </div>
                </div>

                {/* Fund App Card with USDT ONLY */}
                <form
                  onSubmit={handleDeposit}
                  className="space-y-3.5 rounded-2xl border border-[#0E0F13]/[0.08] bg-[#F7F7F5]/80 p-4 dark:border-white/[0.08] dark:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[14px] font-semibold text-[#0E0F13] dark:text-white">
                      Fund with USDT Only
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      Demo Wallet
                    </span>
                  </div>

                  {/* Network Selector */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {USDT_NETWORKS.map((net) => {
                      const active = network === net.id
                      return (
                        <button
                          key={net.id}
                          type="button"
                          onClick={() => setNetwork(net.id)}
                          className={`rounded-xl border py-2 text-[11.5px] font-semibold transition-all ${
                            active
                              ? 'border-[#0E0F13] bg-[#0E0F13] text-white dark:border-white dark:bg-white dark:text-[#090A0D]'
                              : 'border-[#0E0F13]/12 bg-white text-[#0E0F13]/70 dark:border-white/12 dark:bg-[#0B0D12] dark:text-white/70'
                          }`}
                        >
                          {net.id}
                        </button>
                      )
                    })}
                  </div>

                  {/* Deposit Address */}
                  <div className="rounded-xl border border-[#0E0F13]/10 bg-white p-3 dark:border-white/12 dark:bg-[#0B0D12]">
                    <p className="font-mono-num text-[9.5px] uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                      {selectedNet.label} Deposit Address • {selectedNet.fee}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <code className="font-mono-num min-w-0 flex-1 truncate text-[12px] font-medium text-[#0E0F13] dark:text-white">
                        {selectedNet.address}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#0E0F13] px-2.5 text-[11px] font-semibold text-white dark:bg-white dark:text-[#090A0D]"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  {/* Amount & Quick Presets */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-1.5">
                      {['100', '250', '500', '1000'].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAmount(val)}
                          className={`font-mono-num rounded-lg border py-1.5 text-[11.5px] font-semibold ${
                            amount === val
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-[#0E0F13]/10 bg-white text-[#0E0F13]/75 dark:border-white/12 dark:bg-[#0B0D12] dark:text-white/75'
                          }`}
                        >
                          +{val}
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        type="number"
                        inputMode="decimal"
                        min="10"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="USDT Amount"
                        className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      />
                      <input
                        type="text"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        placeholder="TxID / Hash (optional)"
                        className="font-mono-num h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-white px-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13px]"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                      {errorMsg}
                    </p>
                  )}
                  {successMsg && (
                    <p className="rounded-xl bg-emerald-50 px-3 py-2 text-[12px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {successMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 text-[13.5px] font-semibold text-white shadow-sm transition-transform hover:bg-emerald-700 active:scale-95"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Confirm USDT Deposit ({amount || 0} USDT)</span>
                  </button>
                </form>

                {/* Saved Cards Linked to Email */}
                {user.savedCards.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                      Linked Cards ({user.email})
                    </p>
                    {user.savedCards.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between rounded-xl border border-[#0E0F13]/[0.07] bg-white p-3 dark:border-white/[0.08] dark:bg-white/[0.04]"
                      >
                        <div className="flex items-center gap-2.5">
                          <CreditCard className="h-4 w-4 text-[#0E0F13]/65 dark:text-white/65" />
                          <div>
                            <p className="font-mono-num text-[13px] font-semibold text-[#0E0F13] dark:text-white">
                              {c.brand} •••• {c.last4}
                            </p>
                            <p className="text-[11px] text-[#0E0F13]/52 dark:text-white/52">
                              {c.linkedEmail} • Exp {c.expiry}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                          Linked
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Recent USDT Deposits */}
                {userDeposits.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0E0F13]/48 dark:text-white/48">
                      Recent USDT Deposits
                    </p>
                    {userDeposits.slice(0, 4).map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between rounded-xl bg-[#F7F7F5] px-3 py-2 text-[12px] dark:bg-white/[0.04]"
                      >
                        <div>
                          <p className="font-mono-num font-semibold text-[#0E0F13] dark:text-white">
                            +{formatPrice(d.amountUsdt)} USDT ({d.network})
                          </p>
                          <p className="font-mono-num text-[10.5px] text-[#0E0F13]/50 dark:text-white/50">
                            {d.txHash}
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-num text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                          {d.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onSignOut()
                    onClose()
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#0E0F13]/12 py-2.5 text-[12.5px] font-semibold text-[#0E0F13]/70 hover:bg-rose-50 hover:text-rose-600 dark:border-white/14 dark:text-white/70 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out ({user.email})</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
