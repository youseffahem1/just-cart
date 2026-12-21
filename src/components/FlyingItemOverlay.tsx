import { AnimatePresence, motion } from 'framer-motion'
import { FlyingItem } from '../types/store'

interface FlyingItemOverlayProps {
  items: FlyingItem[]
  onComplete: (id: string) => void
}

export function FlyingItemOverlay({ items, onComplete }: FlyingItemOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {items.map((item) => {
          const midX = (item.startX + item.endX) / 2
          const peakY = Math.min(item.startY, item.endY) - 110

          return (
            <motion.div
              key={item.id}
              initial={{
                x: item.startX - 34,
                y: item.startY - 34,
                scale: 1,
                opacity: 1,
                rotate: -6,
              }}
              animate={{
                x: [item.startX - 34, midX - 24, item.endX - 18],
                y: [item.startY - 34, peakY, item.endY - 18],
                scale: [1, 0.72, 0.28],
                opacity: [1, 1, 0.35],
                rotate: [-6, 12, 22],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.42, 1],
              }}
              onAnimationComplete={() => onComplete(item.id)}
              className="fixed left-0 top-0 h-[68px] w-[68px] overflow-hidden rounded-2xl border border-white/80 bg-[#F4F4F1] shadow-[0_18px_40px_rgba(14,15,19,0.28)]"
            >
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-contain p-1"
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
