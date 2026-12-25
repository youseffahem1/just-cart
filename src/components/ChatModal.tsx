import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, Shield, X } from 'lucide-react'
import { AppUser, ChatMessage } from '../types/store'

interface ChatModalProps {
  isOpen: boolean
  onClose: () => void
  user: AppUser | null
  messages: ChatMessage[]
  onSendMessage: (text: string) => void
  onOpenAuth: () => void
}

const QUICK_REPLIES = [
  'How do I fund my App Card with USDT?',
  'Check my order delivery status',
  'Need help with a product',
]

export function ChatModal({
  isOpen,
  onClose,
  user,
  messages,
  onSendMessage,
  onOpenAuth,
}: ChatModalProps) {
  const [draft, setDraft] = useState('')
  const bottomRef = useRef<HTMLDivElement | null>(null)

  const threadMessages = user
    ? messages.filter(
        (m) => m.threadEmail.toLowerCase() === user.email.toLowerCase(),
      )
    : []

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [isOpen, threadMessages.length])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    onSendMessage(draft.trim())
    setDraft('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Chat with Admin"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="touch-none absolute inset-0 bg-[#0E0F13]/50 backdrop-blur-sm dark:bg-black/72"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="relative z-10 flex h-[86dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[26px] bg-white shadow-[0_32px_90px_-16px_rgba(14,15,19,0.45)] dark:border dark:border-white/10 dark:bg-[#13151B] sm:h-[600px] sm:rounded-[28px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0E0F13]/[0.08] px-5 py-4 dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]">
                  <Shield className="h-4 w-4" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#13151B]" />
                </span>
                <div>
                  <h2 className="text-[15.5px] font-semibold text-[#0E0F13] dark:text-white">
                    Chat with Admin
                  </h2>
                  <p className="text-[11.5px] text-emerald-600 dark:text-emerald-400">
                    Online • Direct Support
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0F13]/12 text-[#0E0F13] hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:text-white"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!user ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <MessageCircle className="h-10 w-10 text-[#0E0F13]/35 dark:text-white/35" />
                <h3 className="mt-3 text-[16px] font-semibold text-[#0E0F13] dark:text-white">
                  Sign in to message Admin
                </h3>
                <p className="mt-1 text-[13px] text-[#0E0F13]/58 dark:text-white/58">
                  Register with your email so Admin can identify your thread and reply directly.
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
              <>
                <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
                  <div className="rounded-2xl bg-[#F4F4F1] p-3 text-[12.5px] text-[#0E0F13]/80 dark:bg-white/[0.06] dark:text-white/80">
                    <span className="font-semibold text-[#0E0F13] dark:text-white">
                      Just Cart Admin:
                    </span>{' '}
                    Hi {user.username}! How can we help you today with orders, USDT funding, or products?
                  </div>

                  {threadMessages.length === 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_REPLIES.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => onSendMessage(q)}
                          className="rounded-full border border-[#0E0F13]/12 bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#0E0F13]/75 hover:bg-[#0E0F13] hover:text-white dark:border-white/14 dark:bg-white/[0.05] dark:text-white/75"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}

                  {threadMessages.map((msg) => {
                    const isUser = msg.sender === 'user'
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                            isUser
                              ? 'bg-[#0E0F13] text-white dark:bg-white dark:text-[#090A0D]'
                              : 'bg-[#F4F4F1] text-[#0E0F13] dark:bg-white/10 dark:text-white'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 px-1 text-[10px] text-[#0E0F13]/42 dark:text-white/42">
                          {msg.senderName} •{' '}
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    )
                  })}
                  <div ref={bottomRef} />
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-[#0E0F13]/[0.08] p-3 pb-[max(12px,env(safe-area-inset-bottom))] dark:border-white/[0.08]"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message to Admin..."
                    className="h-11 flex-1 rounded-full border border-[#0E0F13]/14 bg-[#F7F7F5] px-4 text-[16px] text-[#0E0F13] focus:border-[#0E0F13]/40 focus:bg-white focus:outline-none dark:border-white/14 dark:bg-[#0B0D12] dark:text-white dark:placeholder:text-white/40 dark:focus:bg-[#171A22] sm:text-[13px]"
                  />
                  <button
                    type="submit"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0E0F13] text-white active:scale-90 dark:bg-white dark:text-[#090A0D]"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
