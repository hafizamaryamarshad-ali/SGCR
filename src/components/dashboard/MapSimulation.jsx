import { motion } from 'framer-motion'
import { Map as MapIcon, Navigation, Building2 } from 'lucide-react'
import Card, { CardHeader } from '../ui/Card'
import Badge from '../ui/Badge'
import { zones } from '../../data/mockData'

// Status → dot color for robots on the map.
const DOT = {
  Active: '#34d399', Returning: '#60a5fa', Charging: '#fbbf24',
  Idle: '#94a3b8', Paused: '#fb7185',
}

export default function MapSimulation({ fleet, selectedId, onSelect }) {
  const moving = fleet.filter((r) => r.status === 'Active' || r.status === 'Returning').length

  return (
    <Card>
      <CardHeader
        title="Live Zone Map"
        subtitle="Real-time fleet positions & routing"
        icon={MapIcon}
        action={<Badge tone="blue" dot pulse><Navigation size={12} /> {moving} en route</Badge>}
      />

      <div className="p-5">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-950">
          {/* Ambient grid + glow */}
          <div className="absolute inset-0 bg-grid-fade" />
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <defs>
              <pattern id="mapgrid" width="5%" height="8.88%" patternUnits="userSpaceOnUse">
                <path d="M 200 0 L 0 0 0 200" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mapgrid)" />
          </svg>

          {/* Route network between zones (drawn from depot outward) */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {zones.filter((z) => z.type === 'zone').map((z) => {
              const depot = zones.find((d) => d.id === 'depot')
              return (
                <line
                  key={z.id}
                  x1={depot.x} y1={depot.y} x2={z.x} y2={z.y}
                  stroke="rgba(59,130,246,0.25)" strokeWidth="0.4"
                  className="route-flow"
                />
              )
            })}
          </svg>

          {/* Zone pins */}
          {zones.map((z) => (
            <div
              key={z.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${z.x}%`, top: `${z.y}%` }}
            >
              <div className="flex flex-col items-center gap-1">
                <span className={`grid place-items-center rounded-lg ring-1 ${
                  z.type === 'base'
                    ? 'h-7 w-7 bg-brand-500/15 text-brand-300 ring-brand-500/30'
                    : 'h-6 w-6 bg-white/[0.04] text-slate-400 ring-white/10'
                }`}>
                  {z.type === 'base' ? <Building2 size={13} /> : <span className="text-[10px] font-bold">{z.short}</span>}
                </span>
                <span className="rounded bg-surface-900/80 px-1.5 text-[9px] font-medium text-slate-400">{z.label}</span>
              </div>
            </div>
          ))}

          {/* Robot dots — animated to their live positions */}
          {fleet.map((r) => {
            const selected = r.id === selectedId
            const color = DOT[r.status] || '#94a3b8'
            const active = r.status === 'Active' || r.status === 'Returning'
            return (
              <motion.button
                key={r.id}
                onClick={() => onSelect(r.id)}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                animate={{ left: `${r.position.x}%`, top: `${r.position.y}%` }}
                transition={{ type: 'tween', ease: 'linear', duration: 1.4 }}
                style={{ left: `${r.position.x}%`, top: `${r.position.y}%` }}
                title={`${r.name} · ${r.status}`}
              >
                <span className="relative grid place-items-center">
                  {active && (
                    <span
                      className="absolute h-6 w-6 animate-pulse-ring rounded-full"
                      style={{ backgroundColor: color, opacity: 0.4 }}
                    />
                  )}
                  <span
                    className={`relative grid place-items-center rounded-full font-bold text-surface-950 ring-2 transition-all ${
                      selected ? 'h-5 w-5 text-[9px] ring-white' : 'h-3.5 w-3.5 text-[0px] ring-surface-950'
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {selected && r.id.split('-')[1]}
                  </span>
                </span>
              </motion.button>
            )
          })}

          {/* Legend */}
          <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-white/[0.06] bg-surface-900/80 px-3 py-1.5 text-[10px] text-slate-400 backdrop-blur">
            {Object.entries(DOT).map(([k, c]) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} /> {k}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-slate-500">
          Click any robot to focus it in Fleet Control · positions update live
        </p>
      </div>
    </Card>
  )
}
