import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface Message {
  from: 'you' | 'wila'
  text: string
}

const INTRO: Message[] = [
  { from: 'wila', text: "Hi! I'm Wila, your personal agent. I'm not wired up yet, but this is where we'll talk." },
  { from: 'wila', text: 'Soon I will know your schedule, projects and rituals, and nudge you across every app on the Paper.' },
]

export function WilaDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>(INTRO)
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const t = window.setTimeout(() => inputRef.current?.focus(), 150)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
    }
  }, [open, onClose])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    setMessages((m) => [
      ...m,
      { from: 'you', text },
      { from: 'wila', text: "Noted. Once I'm connected to your agent I'll actually answer that (see ROADMAP Phase 3)." },
    ])
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close chat"
            className="fixed inset-0 z-40 bg-ink/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="wila-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <div>
                <h2 id="wila-title" className="font-script text-3xl text-ink">
                  Wila
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Placeholder · not connected</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-pill bg-butter px-3 py-1.5 text-sm font-semibold text-ink shadow-soft"
              >
                Close
              </button>
            </div>
            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <li
                  key={i}
                  className={`max-w-[85%] rounded-card px-4 py-2.5 text-sm leading-relaxed shadow-soft ${
                    m.from === 'you' ? 'ml-auto bg-ink text-paper' : 'bg-paper text-ink'
                  }`}
                >
                  {m.text}
                </li>
              ))}
            </ul>
            <form onSubmit={send} className="flex gap-2 border-t border-ink/10 p-4">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Message Wila"
                placeholder="Say something to Wila…"
                className="min-w-0 flex-1 rounded-pill bg-paper px-4 py-2 text-sm text-ink placeholder:text-ink-soft"
              />
              <button type="submit" className="rounded-pill bg-ink px-4 py-2 text-sm font-semibold text-paper">
                Send
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
