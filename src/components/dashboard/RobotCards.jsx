import { motion } from 'framer-motion'
import { Battery, Trash2, MapPin, Zap } from 'lucide-react'
import Badge, { statusTone } from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import { zones } from '../../data/mockData'

const zoneLabel = (id) => zones.find((z) => z.id === id)?.label || id
const batteryTone = (b) => (b > 50 ? 'green' : b > 20 ? 'amber' : 'red')
const binTone = (b) => (b > 80 ? 'red' : b > 50 ? 'amber' : 'green')

function RobotCard({ robot, selected, onSelect, index }) {
  const moving = robot.status === 'Active' || robot.status === 'Returning'
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(robot.id)}
      className={`relative overflow-hidden rounded-2xl border p-4 text-left transition-colors ${
        selected
          ? 'border-brand-500/50 bg-brand-500/[0.07] shadow-glow'
          : 'border-white/[0.06] bg-surface-800/80 hover:border-white/15'
      }`}
    >
      {selected && <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-500 to-eco-400" />}

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-surface-700 text-xs font-bold text-slate-200 ring-1 ring-white/10">
            {robot.id.split('-')[1]}
            {moving && (
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-eco-400 ring-2 ring-surface-800">
                <span className="absolute inset-0 animate-ping rounded-full bg-eco-400 opacity-60" />
              </span>
            )}
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{robot.name}</p>
            <p className="font-mono text-[11px] text-slate-500">{robot.id}</p>
          </div>
        </div>
        <Badge tone={statusTone(robot.status)} dot pulse={moving}>
          {robot.status}
        </Badge>
      </div>

      <div className="mt-4 space-y-2.5">
        <Row icon={Battery} tone={batteryTone(robot.battery)} value={robot.battery} />
        <Row icon={Trash2} tone={binTone(robot.binLevel)} value={robot.binLevel} />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-3 text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin size={12} /> {zoneLabel(robot.zoneId)}
        </span>
        <span className="flex items-center gap-1">
          <Zap size={12} /> {robot.efficiency}% eff
        </span>
      </div>
    </motion.button>
  )
}

function Row({ icon: Icon, tone, value }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={14} className="shrink-0 text-slate-500" />
      <ProgressBar value={value} tone={tone} height="h-1.5" />
      <span className="w-9 text-right text-xs font-semibold text-slate-300 tabular-nums">{value}%</span>
    </div>
  )
}

export default function RobotCards({ fleet, selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {fleet.map((robot, i) => (
        <RobotCard
          key={robot.id}
          robot={robot}
          index={i}
          selected={robot.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
