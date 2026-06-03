import { useEffect, useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import MetricsGrid from './components/dashboard/MetricsGrid'
import RobotCards from './components/dashboard/RobotCards'
import RobotControlPanel from './components/dashboard/RobotControlPanel'
import MapSimulation from './components/dashboard/MapSimulation'
import AnalyticsSection from './components/dashboard/AnalyticsSection'
import HistoryLog from './components/dashboard/HistoryLog'
import AlertsPanel from './components/dashboard/AlertsPanel'
import { useFleetSimulation } from './hooks/useFleetSimulation'

const SECTIONS = ['overview', 'fleet', 'map', 'analytics', 'history', 'alerts']

export default function App() {
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [active, setActive] = useState('overview')

  // Live multi-robot engine (ticks every 1.5s).
  const {
    fleet, selected, selectedId, setSelectedId,
    alerts, telemetry, summary, paused, togglePause,
  } = useFleetSimulation(1500)

  // Simulate an initial fetch so skeletons are visible on first load.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  const goTo = (id) => {
    setActive(id)
    setSidebarOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Scroll-spy: highlight nav item for the section in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [loading])

  return (
    <div className="min-h-screen">
      <Sidebar
        active={active}
        onNavigate={goTo}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        summary={summary}
      />

      <div className="lg:pl-64">
        <Topbar
          onMenu={() => setSidebarOpen(true)}
          alertCount={alerts.length}
          summary={summary}
          paused={paused}
          onTogglePause={togglePause}
        />

        <main className="mx-auto max-w-[1560px] space-y-8 p-4 sm:p-6">
          {/* 1 · KPI overview (live) */}
          <MetricsGrid summary={summary} loading={loading} />

          {/* 2 · Fleet control — selectable robot cards + detail panel */}
          <section id="fleet" className="scroll-mt-24 space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="eyebrow">Fleet Control</p>
                <h2 className="text-lg font-semibold text-white">
                  {summary.count} robots · independent live state
                </h2>
              </div>
            </div>
            <RobotCards fleet={fleet} selectedId={selectedId} onSelect={setSelectedId} />
            <RobotControlPanel robot={selected} series={telemetry[selectedId]} />
          </section>

          {/* 3 · Live map + 6 · alerts feed side by side */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div id="map" className="scroll-mt-24 xl:col-span-2">
              <MapSimulation fleet={fleet} selectedId={selectedId} onSelect={setSelectedId} />
            </div>
            <AlertsPanel alerts={alerts} />
          </div>

          {/* 4 · Analytics */}
          <AnalyticsSection loading={loading} summary={summary} />

          {/* 5 · History */}
          <HistoryLog />

          <footer className="border-t border-white/[0.06] py-6 text-center text-xs text-slate-600">
            SGCR · Smart Garbage Collector Robot · Final Year Project demo —
            simulated real-time telemetry, ready for Arduino / Firebase integration.
          </footer>
        </main>
      </div>
    </div>
  )
}
