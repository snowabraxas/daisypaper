import { motion } from 'framer-motion'
import { XP_PAPER_COMPLETE_BONUS } from '@/core/store'

export function PaperComplete() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      role="status"
      className="mx-auto mt-6 max-w-2xl rounded-card border-4 border-dashed border-maroon bg-cream px-6 py-4 text-center shadow-card"
    >
      <p className="font-script text-3xl text-maroon">Paper complete!</p>
      <p className="mt-1 font-hand text-xl font-semibold">
        Every ritual done. +{XP_PAPER_COMPLETE_BONUS} bonus XP. Go enjoy your day ✨
      </p>
    </motion.div>
  )
}
