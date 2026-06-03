import { Menu, Search, Bell, Activity, Pause, Play, Radio } from 'lucide-react'
import Badge from '../ui/Badge'

export default function Topbar({ onMenu, alertCount, summary, paused, onTogglePause }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-surface-900/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button onClick={onMenu} className="rounded-xl p-2 text-slate-400 hover:bg-white/5 lg:hidden">
            <Menu size={20} />
          </button>
          <div>
            <h1 className="flex items-center gap-2 text-base font-bold tracking-tight text-white sm:text-lg">
              Fleet Operations
              <Badge tone={paused ? 'amber' : 'green'} dot pulse={!paused} className="hidden sm:inline-flex">
                {paused ? 'Paused' : 'Live'}
              </Badge>
            </h1>
            <p className="hidden text-xs text-slate-500 sm:block">
              Smart Garbage Collector Robot · Real-time monitoring
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Search */}
          <div className="hidden items-center gap-2 rounded-xl border border-white/[0.06] bg-surface-800/60 px-3 py-2 md:flex">
            <Search size={15} className="text-slate-500" />
            <input
              placeholder="Search robots, zones…"
              className="w-40 bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-600"
            />
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 text-[10px] text-slate-500">/</kbd>
          </div>

          {/* Live KPI ticker */}
          {summary && (
            <div className="hidden items-center gap-3 rounded-xl border border-white/[0.06] bg-surface-800/60 px-3 py-2 xl:flex">
              <Ticker icon={Radio} label="Active" value={`${summary.active}/${summary.count}`} tone="text-eco-400" />
              <span className="h-4 w-px bg-white/10" />
              <Ticker icon={Activity} label="Avg Eff" value={`${summary.avgEfficiency}%`} tone="text-brand-400" />
            </div>
          )}

          {/* Pause / resume simulation */}
          <button
            onClick={onTogglePause}
            title={paused ? 'Resume simulation' : 'Pause simulation'}
            className="flex items-center gap-1.5 rounded-xl border border-white/[0.06] bg-surface-800/60 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06]"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
            <span className="hidden sm:inline">{paused ? 'Resume' : 'Pause'}</span>
          </button>

          {/* Alerts */}
          <button className="relative rounded-xl border border-white/[0.06] bg-surface-800/60 p-2 text-slate-300 hover:bg-white/[0.06]">
            <Bell size={18} />
            {alertCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-lg shadow-rose-500/40">
                {alertCount > 9 ? '9+' : alertCount}
              </span>
            )}
          </button>

          {/* User */}
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-surface-800/60 py-1 pl-1 pr-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
              SA
            </span>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold leading-tight text-slate-100">Admin</p>
              <p className="text-[10px] leading-tight text-slate-500">Fleet Operator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function Ticker({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon size={14} className={tone} />
      <span className="text-[11px] text-slate-500">{label}</span>
      <span className="text-xs font-semibold text-slate-200 tabular-nums">{value}</span>
    </div>
  )
}
