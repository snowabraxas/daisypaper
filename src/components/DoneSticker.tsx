import { motion } from 'framer-motion'

/** Pops onto a card when its ritual is completed. */
export function DoneSticker({ small = false }: { small?: boolean }) {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -30, opacity: 0 }}
      animate={{ scale: 1, rotate: -12, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={`pointer-events-none absolute z-20 rounded-pill border-[3px] border-ink bg-butter font-hand font-bold text-ink shadow-soft ${
        small ? 'right-2 top-2 px-2 text-sm' : 'right-3 top-3 px-3 py-0.5 text-xl'
      }`}
    >
      DONE ✓
    </motion.span>
  )
}
