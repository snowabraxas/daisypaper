import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useNavigate, useMatch } from 'react-router-dom'
import { boardApps, headerApps, ritualApps } from '@/apps/registry'
import { useSignals } from '@/core/useSignals'
import { useDoneToday } from '@/core/hooks'
import { useToday } from '@/core/day'
import { usePaperStore } from '@/core/store'
import { celebrate } from '@/core/confetti'
import { Masthead } from '@/components/Masthead'
import { NeedsYou } from '@/components/NeedsYou'
import { FilterPills, type Filter } from '@/components/FilterPills'
import { StickerCard } from '@/components/StickerCard'
import { PaperComplete } from '@/components/PaperComplete'
import { WilaDrawer } from '@/components/WilaDrawer'

export function Home() {
  const signals = useSignals()
  const doneToday = useDoneToday()
  const today = useToday()
  const navigate = useNavigate()
  const wilaOpen = Boolean(useMatch('/apps/wila'))
  const [filter, setFilter] = useState<Filter>('all')

  const ritualsDone = ritualApps.filter((a) => doneToday.includes(a.id)).length
  const allDone = ritualApps.length > 0 && ritualsDone === ritualApps.length

  // "Paper complete": bonus XP + confetti, once per day
  const bonusDay = usePaperStore((s) => s.bonusDay)
  const awardPaperBonus = usePaperStore((s) => s.awardPaperBonus)
  useEffect(() => {
    if (allDone && bonusDay !== today && awardPaperBonus()) celebrate()
  }, [allDone, bonusDay, today, awardPaperBonus])

  const visible = useMemo(
    () =>
      boardApps.filter((app) => {
        const s = signals[app.id]
        const done = doneToday.includes(app.id)
        switch (filter) {
          case 'urgent':
            return s.level === 'urgent'
          case 'todo':
            return app.isRitual && !done
          case 'prototypes':
            return app.status !== 'placeholder'
          default:
            return true
        }
      }),
    [filter, signals, doneToday],
  )

  const needs = boardApps.filter((a) => signals[a.id].level !== 'none').map((app) => ({ app, signal: signals[app.id] }))

  return (
    <div className="board-texture min-h-dvh pb-24">
      <Masthead ritualsDone={ritualsDone} ritualsTotal={ritualApps.length} headerApps={headerApps} />
      <main>
      {allDone && <PaperComplete />}
      <NeedsYou items={needs} />
      <FilterPills value={filter} onChange={setFilter} />

      <LayoutGroup>
        <motion.section
          layout
          aria-label="Your apps"
          className="mx-auto mt-6 grid max-w-6xl grid-flow-dense grid-cols-2 gap-4 px-4 [grid-auto-rows:72px] sm:gap-5 lg:grid-cols-12 lg:gap-6 lg:[grid-auto-rows:90px]"
        >
          <AnimatePresence initial={false}>
            {visible.map((app) => (
              <StickerCard key={app.id} app={app} signal={signals[app.id]} done={doneToday.includes(app.id)} />
            ))}
          </AnimatePresence>
        </motion.section>
      </LayoutGroup>

      {visible.length === 0 && (
        <p className="mt-10 text-center font-hand text-3xl font-bold">Nothing here. You are all caught up ✨</p>
      )}
      </main>

      <WilaDrawer open={wilaOpen} onClose={() => navigate('/')} />
    </div>
  )
}
