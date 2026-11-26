import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { APPS } from '@/apps/registry'
import { Home } from '@/pages/Home'
import { ComingSoon } from '@/pages/ComingSoon'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {APPS.map((app) => {
          // Header-placed apps (Wila) open as a drawer over the home page.
          if (app.placement === 'header') return <Route key={app.id} path={app.route} element={<Home />} />
          const Page = app.Page
          return <Route key={app.id} path={app.route} element={Page ? <Page app={app} /> : <ComingSoon app={app} />} />
        })}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
