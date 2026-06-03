import {
  LayoutDashboard, Bot, Map, BarChart3, History, Bell, Settings,
  Recycle, X, ChevronRight, Cpu,
} from 'lucide-react'
import { motion } from 'framer-motion'

const NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'fleet', label: 'Fleet Control', icon: Bot },
  { id: 'map', label: 'Live Map', icon: Map },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'history', label: 'History', icon: History },
  { id: 'alerts', label: 'Alerts', icon: Bell },
]

export default function Sidebar({ active, onNavigate, open, onClose, summary }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.06] bg-surface-850/95 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-[18px]">
          <div className="flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-eco-400 to-eco-600 text-white shadow-lg shadow-eco-500/30">
              <Recycle size={18} />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">SGCR</p>
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                Control Center
              </p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 lg:hidden">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
            Monitoring
          </p>
          {NAV.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive ? 'text-white' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-0 rounded-xl border border-brand-500/30 bg-gradient-to-r from-brand-500/20 to-brand-500/5"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <item.icon size={18} className="relative z-10" />
                <span className="relative z-10">{item.label}</span>
                {isActive && <ChevronRight size={15} className="relative z-10 ml-auto text-brand-400" />}
              </button>
            )
          })}
        </nav>

        {/* System status card */}
        <div className="space-y-2 border-t border-white/[0.06] p-3">
          <div className="rounded-xl border border-white/[0.06] bg-surface-800/60 p-3">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-eco-500/10 text-eco-400">
                <Cpu size={14} />
              </span>
              <div className="flex-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                  System Online
                  <span className="h-1.5 w-1.5 rounded-full bg-eco-400 shadow-[0_0_8px] shadow-eco-400" />
                </p>
                <p className="text-[10px] text-slate-500">
                  {summary ? `${summary.active}/${summary.count} active · v2.3.1` : 'v2.3.1'}
                </p>
              </div>
            </div>
          </div>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/[0.04] hover:text-slate-200">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </aside>
    </>
  )
}
