import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Send,
  Shield,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { getCountryByCode } from '../data/countries'
import { AppUser, ChatMessage, UsdtDeposit } from '../types/store'
import { formatPrice } from '../utils/format'

interface AdminDrawerProps {
  isOpen: boolean
  onClose: () => void
  users: AppUser[]
  deposits: UsdtDeposit[]
  messages: ChatMessage[]
  onAdminReply: (threadEmail: string, text: string) => void
  onUpdateDepositStatus: (
    depositId: string,
    status: 'credited' | 'rejected',
  ) => void
}

type AdminTab = 'users' | 'deposits' | 'chats'

export function AdminDrawer({
  isOpen,
  onClose,
  users,
  deposits,
  messages,
  onAdminReply,
  onUpdateDepositStatus,
}: AdminDrawerProps) {
  const [tab, setTab] = useState<AdminTab>('users')
  const [selectedThread, setSelectedThread] = useState<string | null>(null)
  const [replyDraft, setReplyDraft] = useState('')

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const threadEmails = useMemo(() => {
    const set = new Set<string>()
    messages.forEach((m) => set.add(m.threadEmail.toLowerCase()))
    users.forEach((u) => set.add(u.email.toLowerCase()))
    return Array.from(set)
  }, [messages, users])

  useEffect(() => {
    if (!selectedThread && threadEmails.length > 0) {
      setSelectedThread(threadEmails[0])
    }
  }, [selectedThread, threadEmails])

  const activeThreadMessages = selectedThread
    ? messages.filter(
        (m) => m.threadEmail.toLowerCase() === selectedThread.toLowerCase(),
      )
    : []

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedThread || !replyDraft.trim()) return
    onAdminReply(selectedThread, replyDraft.trim())
    setReplyDraft('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Dashboard"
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
            transition={{ type: 'spring', stiffness: 330, damping: 30 }}
            className="relative z-10 flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[26px] bg-[#F7F7F5] shadow-[0_32px_90px_-16px_rgba(14,15,19,0.5)] dark:border dark:border-white/10 dark:bg-[#0E1015] sm:h-[85vh] sm:rounded-[28px]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0F13]/[0.08] bg-white px-5 py-4 dark:border-white/[0.08] dark:bg-[#13151B]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
                  <Shield className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-[17px] font-semibold tracking-tight text-[#0E0F13] dark:text-white">
                    Admin Console
                  </h2>
                  <p className="text-[11.5px] text-[#0E0F13]/52 dark:text-white/52">
                    Registered users, countries with flags, USDT deposits &amp; chats
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-full bg-[#F4F4F1] p-1 dark:bg-white/[0.08]">
                  {(
                    [
                      { id: 'users', label: `Users (${users.length})`, icon: Users },
                      { id: 'deposits', label: `USDT (${deposits.length})`, icon: Wallet },
                      { id: 'chats', label: `Chats (${messages.length})`, icon: MessageCircle },
                    ] as const
                  ).map((t) => {
                    const Icon = t.icon
                    return (
                      <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all ${
                          tab === t.id
                            ? 'bg-white text-[#0E0F13] shadow-xs dark:bg-white dark:text-[#090A0D]'
                            : 'text-[#0E0F13]/60 dark:text-white/60'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{t.label}</span>
                        <span className="sm:hidden">{t.id}</span>
                      </button>
                    )
                  })}
                </div>

                <button
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/12 bg-white text-[#0E0F13] dark:border-white/14 dark:bg-white/[0.07] dark:text-white"
                  aria-label="Close admin panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
              {tab === 'users' && (
                <div className="space-y-3">
                  {users.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#0E0F13]/15 bg-white p-12 text-center text-[13.5px] text-[#0E0F13]/55 dark:border-white/15 dark:bg-[#13151B] dark:text-white/55">
                      No registered users yet. Register with email OTP to see them appear here with their country flag and linked cards.
                    </div>
                  ) : (
                    users.map((u) => {
                      const c = getCountryByCode(u.countryCode)
                      return (
                        <div
                          key={u.id}
                          className="rounded-2xl border border-[#0E0F13]/[0.07] bg-white p-4 shadow-xs dark:border-white/[0.08] dark:bg-[#13151B]"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-[15px] font-bold text-[#0E0F13] dark:text-white">
                                  {u.username}
                                </h3>
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F1] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0E0F13] dark:bg-white/10 dark:text-white">
                                  <span>{c.flag}</span>
                                  <span>{c.name}</span>
                                  <span className="opacity-60">({c.currencyCode})</span>
                                </span>
                                {u.verified && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                    <CheckCircle2 className="h-3 w-3" />
                                    OTP Verified
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[13px] text-[#0E0F13]/65 dark:text-white/65">
                                {u.email}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="font-mono-num text-[10px] uppercase tracking-wider text-[#0E0F13]/45 dark:text-white/45">
                                App Card (USDT)
                              </p>
                              <p className="font-mono-num text-[16px] font-bold text-emerald-700 dark:text-emerald-400">
                                {formatPrice(u.usdtBalance)} USDT
                              </p>
                            </div>
                          </div>

                          {u.savedCards.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2 border-t border-[#0E0F13]/[0.06] pt-3 dark:border-white/[0.08]">
                              {u.savedCards.map((card) => (
                                <span
                                  key={card.id}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7F7F5] px-3 py-1.5 font-mono-num text-[11.5px] text-[#0E0F13] dark:bg-white/[0.07] dark:text-white"
                                >
                                  <CreditCard className="h-3.5 w-3.5 opacity-65" />
                                  {card.brand} •••• {card.last4} ({card.expiry}) — {card.linkedEmail}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>
              )}

              {tab === 'deposits' && (
                <div className="space-y-3">
                  {deposits.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#0E0F13]/15 bg-white p-12 text-center text-[13.5px] text-[#0E0F13]/55 dark:border-white/15 dark:bg-[#13151B] dark:text-white/55">
                      No USDT deposits yet.
                    </div>
                  ) : (
                    deposits.map((d) => (
                      <div
                        key={d.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0E0F13]/[0.07] bg-white p-4 shadow-xs dark:border-white/[0.08] dark:bg-[#13151B]"
                      >
                        <div>
                          <p className="font-mono-num text-[15px] font-bold text-[#0E0F13] dark:text-white">
                            +{d.amountUsdt} USDT • {d.network}
                          </p>
                          <p className="text-[12.5px] text-[#0E0F13]/60 dark:text-white/60">
                            {d.username} ({d.userEmail}) • TxID: {d.txHash}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono-num text-[10.5px] font-semibold uppercase ${
                              d.status === 'credited'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : d.status === 'rejected'
                                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {d.status}
                          </span>
                          {d.status !== 'credited' && (
                            <button
                              onClick={() => onUpdateDepositStatus(d.id, 'credited')}
                              className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white"
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {tab === 'chats' && (
                <div className="grid h-full gap-4 sm:grid-cols-12">
                  <div className="space-y-1.5 sm:col-span-4">
                    {threadEmails.length === 0 ? (
                      <p className="rounded-2xl bg-white p-4 text-[13px] text-[#0E0F13]/55 dark:bg-[#13151B] dark:text-white/55">
                        No conversations yet.
                      </p>
                    ) : (
                      threadEmails.map((em) => {
                        const u = users.find((x) => x.email.toLowerCase() === em)
                        const c = u ? getCountryByCode(u.countryCode) : null
                        const active = selectedThread === em
                        return (
                          <button
                            key={em}
                            onClick={() => setSelectedThread(em)}
                            className={`w-full rounded-xl p-3 text-left transition-colors ${
                              active
                                ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                                : 'bg-white text-[#0E0F13] hover:bg-[#EAEAE6] dark:bg-[#13151B] dark:text-white'
                            }`}
                          >
                            <p className="truncate text-[13px] font-semibold">
                              {u ? `${c?.flag ?? ''} ${u.username}` : em}
                            </p>
                            <p className="truncate text-[11px] opacity-65">{em}</p>
                          </button>
                        )
                      })
                    )}
                  </div>

                  <div className="flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-[#0E0F13]/[0.07] bg-white dark:border-white/[0.08] dark:bg-[#13151B] sm:col-span-8">
                    <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
                      {activeThreadMessages.length === 0 ? (
                        <p className="text-[13px] text-[#0E0F13]/50 dark:text-white/50">
                          No messages in this thread yet.
                        </p>
                      ) : (
                        activeThreadMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex flex-col ${
                              msg.sender === 'admin' ? 'items-end' : 'items-start'
                            }`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] ${
                                msg.sender === 'admin'
                                  ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                                  : 'bg-[#F4F4F1] text-[#0E0F13] dark:bg-white/10 dark:text-white'
                              }`}
                            >
                              {msg.text}
                            </div>
                            <span className="mt-0.5 text-[10px] opacity-50">
                              {msg.senderName}
                            </span>
                          </div>
                        ))
                      )}
                    </div>

                    {selectedThread && (
                      <form
                        onSubmit={handleReply}
                        className="flex gap-2 border-t border-[#0E0F13]/[0.08] p-3 dark:border-white/[0.08]"
                      >
                        <input
                          type="text"
                          value={replyDraft}
                          onChange={(e) => setReplyDraft(e.target.value)}
                          placeholder={`Reply to ${selectedThread}...`}
                          className="h-10 flex-1 rounded-full border border-[#0E0F13]/14 bg-[#F7F7F5] px-4 text-[14px] text-[#0E0F13] focus:outline-none dark:border-white/14 dark:bg-[#0B0D12] dark:text-white dark:focus:bg-[#171A22]"
                        />
                        <button
                          type="submit"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]"
                          aria-label="Send reply"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
