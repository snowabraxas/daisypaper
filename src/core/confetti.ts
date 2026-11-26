import confetti from 'canvas-confetti'

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Small burst, e.g. when one ritual is completed. */
export function popConfetti(origin?: { x: number; y: number }) {
  if (reducedMotion()) return
  confetti({ particleCount: 60, spread: 70, startVelocity: 30, origin: origin ?? { y: 0.7 }, scalar: 0.9 })
}

/** Big celebration for "Paper complete". */
export function celebrate() {
  if (reducedMotion()) return
  const end = Date.now() + 1200
  const frame = () => {
    confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0, y: 0.6 } })
    confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1, y: 0.6 } })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
