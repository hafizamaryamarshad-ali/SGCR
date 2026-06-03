import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell, BatteryWarning, Trash2, CheckCircle2, Info, AlertTriangle, Filter,
} from 'lucide-react'
import Card, { CardHeader } from '../ui/Card'
import { PRIORITY } from '../../data/mockData'

const ICON = {
  battery: BatteryWarning, bin: Trash2, route: CheckCircle2,
  system: Info, obstacle: AlertTriangle,
}

// Priority → color scheme (chip ring + accent bar).
const SCHEME = {
  Critical: { chip: 'bg-rose-500/15 text-rose-400 ring-rose-500/20', bar: 'bg-rose-500', text: 'text-rose-300' },
  High: { chip: 'bg-rose-500/15 text-rose-400 ring-rose-500/20', bar: 'bg-rose-400', text: 'text-rose-300' },
  Medium: { chip: 'bg-amber-500/15 text-amber-400 ring-amber-500/20', bar: 'bg-amber-400', text: 'text-amber-300' },
  Low: { chip: 'bg-brand-500/15 text-brand-400 ring-brand-500/20', bar: 'bg-brand-400', text: 'text-brand-300' },
}

const FILTERS = ['All', 'Critical', 'High', 'Medium', 'Low']

export default function AlertsPanel({ alerts }) {
  const [filter, setFilter] = useState('All')

  const shown = useMemo(() => {
    const list = filter === 'All' ? alerts : alerts.filter((a) => a.priority === filter)
    // Sort by priority rank, keeping insertion order within a level.
    return [...list].sort((a, b) => (PRIORITY[b.priority]?.rank ?? 0) - (PRIORITY[a.priority]?.rank ?? 0))
  }, [alerts, filter])

  const criticalCount = alerts.filter((a) => a.priority === 'Critical' || a.priority === 'High').length

  return (
    <section id="alerts" className="scroll-mt-24 h-full">
      <Card className="flex h-full flex-col">
        <CardHeader
          title="Alert Feed"
          subtitle="Auto-generated · priority-ranked"
          icon={Bell}
          accent="amber"
          action={
            <span className="rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/20">
              {criticalCount} urgent
            </span>
          }
        />

        {/* Priority filter chips */}
        <div className="flex items-center gap-1.5 border-b border-white/[0.05] px-4 py-2.5">
          <Filter size={13} className="text-slate-600" />
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === f
                  ? 'bg-white/[0.08] text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-3" style={{ maxHeight: 520 }}>
          <AnimatePresence initial={false}>
            {shown.map((a) => {
              const Icon = ICON[a.type] || Info
              const s = SCHEME[a.priority] || SCHEME.Low
              return (
                <motion.div
                  key={a.id}
                  layout
                  initial={{ opacity: 0, x: 24, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="relative flex items-start gap-3 overflow-hidden rounded-xl border border-white/[0.06] bg-surface-900/50 p-3"
                >
                  <span className={`absolute inset-y-0 left-0 w-1 ${s.bar}`} />
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ring-1 ${s.chip}`}>
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-100">{a.title}</p>
                      <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${s.text}`}>
                        {a.priority}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{a.message}</p>
                    <div className="mt-1.5 flex items-center gap-2 text-[10px] text-slate-600">
                      <span className="font-mono text-brand-400/80">{a.robotId}</span>
                      <span>·</span>
                      <span>{a.zone}</span>
                      <span>·</span>
                      <span className="tabular-nums">{a.ts}</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>

          {shown.length === 0 && (
            <div className="grid place-items-center py-12 text-center text-sm text-slate-600">
              No {filter !== 'All' ? filter.toLowerCase() : ''} alerts right now.
            </div>
          )}
        </div>
      </Card>
    </section>
  )
}
