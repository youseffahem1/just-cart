import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { COUNTRIES, getCountryByCode } from '../data/countries'
import { AppUser } from '../types/store'
import { generateOtpCode } from '../utils/format'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  users: AppUser[]
  onCompleteAuth: (user: AppUser) => void
}

type AuthMode = 'register' | 'signin'
type AuthStep = 'details' | 'otp'

export function AuthModal({
  isOpen,
  onClose,
  users,
  onCompleteAuth,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>('register')
  const [step, setStep] = useState<AuthStep>('details')

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('US')
  const [otpInput, setOtpInput] = useState('')
  const [sentOtp, setSentOtp] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const selectedCountry = getCountryByCode(countryCode)

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address to receive your OTP.')
      return
    }

    if (mode === 'register') {
      if (username.trim().length < 2) {
        setErrorMsg('Please enter a username (at least 2 characters).')
        return
      }
    } else {
      const existing = users.find((u) => u.email.toLowerCase() === cleanEmail)
      if (!existing) {
        setErrorMsg('No account found for that email. Switch to Register to create one.')
        return
      }
    }

    const code = generateOtpCode()
    setSentOtp(code)
    setOtpInput('')
    setErrorMsg('')
    setStep('otp')
  }

  const handleResend = () => {
    const code = generateOtpCode()
    setSentOtp(code)
    setOtpInput('')
    setErrorMsg('')
  }

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (otpInput.replace(/\D/g, '') !== sentOtp) {
      setErrorMsg('Invalid OTP code. Check the 6-digit code shown above and try again.')
      return
    }

    const cleanEmail = email.trim().toLowerCase()
    const existing = users.find((u) => u.email.toLowerCase() === cleanEmail)

    if (existing) {
      const updated: AppUser = {
        ...existing,
        username: mode === 'register' && username.trim() ? username.trim() : existing.username,
        countryCode: mode === 'register' ? countryCode : existing.countryCode,
        verified: true,
      }
      onCompleteAuth(updated)
    } else {
      const newUser: AppUser = {
        id: `usr-${Date.now()}`,
        username: username.trim(),
        email: cleanEmail,
        countryCode,
        verified: true,
        usdtBalance: 0,
        savedCards: [],
        createdAt: Date.now(),
      }
      onCompleteAuth(newUser)
    }

    setStep('details')
    setUsername('')
    setEmail('')
    setOtpInput('')
    setSentOtp('')
    setErrorMsg('')
    onClose()
  }

  const resetAndClose = () => {
    setStep('details')
    setErrorMsg('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Account registration and OTP verification"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/55 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-[26px] bg-white p-5 pb-[max(22px,env(safe-area-inset-bottom))] shadow-[0_32px_80px_-16px_rgba(14,15,19,0.45)] dark:border dark:border-white/10 dark:bg-[#13151B] sm:rounded-[28px] sm:p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {step === 'otp' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('details')
                      setErrorMsg('')
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F1] text-[#0E0F13] dark:bg-white/10 dark:text-white"
                    aria-label="Back"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="text-[18px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                    {step === 'otp'
                      ? 'Verify Email OTP'
                      : mode === 'register'
                        ? 'Create Account'
                        : 'Sign In'}
                  </h2>
                  <p className="text-[12px] text-[#0E0F13]/55 dark:text-white/55">
                    {step === 'otp'
                      ? `Sent to ${email.trim().toLowerCase()}`
                      : 'Required to link your App Card, USDT wallet & checkout'}
                  </p>
                </div>
              </div>

              <button
                onClick={resetAndClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0E0F13]/12 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:text-white dark:hover:bg-white dark:hover:text-[#090A0D]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {step === 'details' ? (
              <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
                {/* Register / Sign In Tabs */}
                <div className="grid grid-cols-2 rounded-full bg-[#F4F4F1] p-1 dark:bg-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register')
                      setErrorMsg('')
                    }}
                    className={`rounded-full py-2 text-[12.5px] font-semibold transition-all ${
                      mode === 'register'
                        ? 'bg-white text-[#0E0F13] shadow-xs dark:bg-white dark:text-[#090A0D]'
                        : 'text-[#0E0F13]/60 dark:text-white/60'
                    }`}
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin')
                      setErrorMsg('')
                    }}
                    className={`rounded-full py-2 text-[12.5px] font-semibold transition-all ${
                      mode === 'signin'
                        ? 'bg-white text-[#0E0F13] shadow-xs dark:bg-white dark:text-[#090A0D]'
                        : 'text-[#0E0F13]/60 dark:text-white/60'
                    }`}
                  >
                    Sign In
                  </button>
                </div>

                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="jc-auth-username"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                    >
                      Username
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/40 dark:text-white/40" />
                      <input
                        id="jc-auth-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. BanQ"
                        className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] pl-10 pr-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="jc-auth-email"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/40 dark:text-white/40" />
                    <input
                      id="jc-auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Micheal@gmail.com"
                      className="h-11 w-full rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] pl-10 pr-3.5 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="jc-auth-country"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                    >
                      Country &amp; Currency
                    </label>
                    <div className="relative">
                      <select
                        id="jc-auth-country"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="h-11 w-full appearance-none rounded-xl border border-[#0E0F13]/12 bg-[#F7F7F5] py-0 pl-3.5 pr-9 text-[16px] leading-[42px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0B0D12] dark:text-white dark:focus:border-white/30 dark:focus:bg-[#171A22] sm:text-[13.5px]"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.name} ({c.currencyCode})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E0F13]/45 dark:text-white/45" />
                    </div>
                    <p className="mt-1.5 text-[11.5px] text-[#0E0F13]/55 dark:text-white/55">
                      Prices will show in{' '}
                      <span className="font-semibold text-[#0E0F13] dark:text-white">
                        {selectedCountry.flag} {selectedCountry.currencyCode}
                      </span>{' '}
                      and <span className="font-semibold text-[#0E0F13] dark:text-white">USD</span>.
                    </p>
                  </div>
                )}

                {errorMsg && (
                  <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-md transition-transform active:scale-95 dark:bg-white dark:text-[#090A0D]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email OTP</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
                {/* Simulated email OTP banner (no backend SMTP required) */}
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/90 p-3.5 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-200">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="text-[12px]">
                      <p className="font-semibold">Demo Email OTP Delivered</p>
                      <p className="mt-0.5 opacity-80">
                        Use this verification code for{' '}
                        <span className="font-semibold">{email.trim().toLowerCase()}</span>:
                      </p>
                      <p className="font-mono-num mt-2 inline-block rounded-lg bg-white px-3 py-1 text-[20px] font-bold tracking-[0.28em] text-[#0E0F13] shadow-xs dark:bg-[#0B0D12] dark:text-emerald-300">
                        {sentOtp}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="jc-otp-input"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E0F13]/52 dark:text-white/52"
                  >
                    Enter 6-Digit OTP
                  </label>
                  <input
                    id="jc-otp-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) =>
                      setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="••••••"
                    className="font-mono-num h-12 w-full rounded-xl border border-[#0E0F13]/15 bg-[#F7F7F5] px-4 text-center text-[20px] font-semibold tracking-[0.4em] text-[#0E0F13] focus:border-[#0E0F13]/45 focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B0D12] dark:text-white dark:focus:border-white/35 dark:focus:bg-[#171A22]"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0E0F13] text-[13.5px] font-semibold text-white shadow-md transition-transform active:scale-95 dark:bg-white dark:text-[#090A0D]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Verify &amp; Continue</span>
                </button>

                <button
                  type="button"
                  onClick={handleResend}
                  className="w-full py-1 text-center text-[12px] font-semibold text-[#0E0F13]/60 hover:text-[#0E0F13] dark:text-white/60 dark:hover:text-white"
                >
                  Resend OTP Code
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
