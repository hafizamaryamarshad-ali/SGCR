import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'
import { Trash2, Bot, BatteryMedium, Gauge, Map } from 'lucide-react'
import { motion } from 'framer-motion'

const ICONS = { trash: Trash2, bot: Bot, battery: BatteryMedium, gauge: Gauge, map: Map }

const ACCENTS = {
  eco: { chip: 'bg-eco-500/10 text-eco-400 ring-eco-500/20', glow: 'group-hover:shadow-glow-eco', bar: 'from-eco-500 to-eco-400' },
  brand: { chip: 'bg-brand-500/10 text-brand-400 ring-brand-500/20', glow: 'group-hover:shadow-glow', bar: 'from-brand-500 to-brand-400' },
  amber: { chip: 'bg-amber-500/10 text-amber-400 ring-amber-500/20', glow: 'group-hover:shadow-glow', bar: 'from-amber-500 to-amber-400' },
}

export default function MetricCard({ metric, index = 0 }) {
  const Icon = ICONS[metric.icon] || Gauge
  const accent = ACCENTS[metric.accent] || ACCENTS.brand
  const up = metric.direction === 'up'
  const down = metric.direction === 'down'
  const TrendIcon = up ? ArrowUpRight : down ? ArrowDownRight : Minus
  const trendColor = up
    ? 'text-eco-400 bg-eco-500/10'
    : down
    ? 'text-rose-400 bg-rose-500/10'
    : 'text-slate-400 bg-white/[0.04]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={`group soft-card relative overflow-hidden p-5 transition-shadow duration-300 ${accent.glow}`}
    >
      {/* faint top accent line */}
      <span className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent.bar} opacity-40`} />

      <div className="flex items-center justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ring-1 ${accent.chip}`}>
          <Icon size={19} />
        </span>
        <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold ${trendColor}`}>
          <TrendIcon size={13} />
          {metric.direction === 'flat' ? '—' : `${Math.abs(metric.trend)}%`}
        </span>
      </div>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
          {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
        </span>
        <span className="mb-1 text-sm font-medium text-slate-500">{metric.unit}</span>
      </div>

      <p className="mt-1 text-sm font-medium text-slate-300">{metric.label}</p>
      <p className="mt-0.5 text-xs text-slate-500">{metric.hint}</p>
    </motion.div>
  )
}
