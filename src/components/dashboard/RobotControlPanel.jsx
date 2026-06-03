import {
  Bot, BatteryCharging, Gauge, ShieldCheck, ShieldAlert,
  Thermometer, Route, MapPin, Clock, Weight,
} from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, YAxis, Tooltip } from 'recharts'
import { AnimatePresence, motion } from 'framer-motion'
import Card, { CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import Badge, { statusTone } from '../ui/Badge'
import { darkTooltip } from '../ui/ChartWidget'
import { zones } from '../../data/mockData'

const zoneLabel = (id) => zones.find((z) => z.id === id)?.label || id
const batteryTone = (b) => (b > 50 ? 'green' : b > 20 ? 'amber' : 'red')
const binTone = (b) => (b > 80 ? 'red' : b > 50 ? 'amber' : 'green')

function Stat({ icon: Icon, label, value, sub }) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-surface-900/40 p-3">
      <div className="flex items-center gap-1.5 text-slate-500">
        <Icon size={14} />
        <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-1.5 text-lg font-bold text-white tabular-nums">{value}</p>
      {sub && <p className="text-[11px] text-slate-500">{sub}</p>}
    </div>
  )
}

export default function RobotControlPanel({ robot, series = [] }) {
  const safe = robot.obstacle === 'Safe'
  return (
    <Card className="overflow-hidden">
      <CardHeader
        title={robot.name}
        subtitle={`${robot.id} · ${robot.model} · ${zoneLabel(robot.zoneId)}`}
        icon={Bot}
        action={
          <div className="flex items-center gap-2">
            <Badge tone={statusTone(robot.status)} dot pulse={robot.status === 'Active'}>
              {robot.status}
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-3">
        {/* Left: levels + stat grid */}
        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Level icon={BatteryCharging} label="Battery" value={robot.battery} tone={batteryTone(robot.battery)} />
            <Level icon={Weight} label="Bin Fill" value={robot.binLevel} tone={binTone(robot.binLevel)} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat icon={Gauge} label="Speed" value={`${robot.speed}`} sub="m/s" />
            <Stat icon={Thermometer} label="Motor" value={`${robot.temperature}°`} sub="celsius" />
            <Stat icon={Route} label="Distance" value={robot.distanceToday} sub="km today" />
            <Stat icon={Clock} label="Uptime" value={robot.uptime} sub="ticks" />
          </div>

          {/* Live telemetry chart */}
          <div className="rounded-xl border border-white/[0.05] bg-surface-900/40 p-3">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Live telemetry
              </p>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5 text-eco-400"><span className="h-2 w-2 rounded-full bg-eco-400" /> Battery</span>
                <span className="flex items-center gap-1.5 text-amber-400"><span className="h-2 w-2 rounded-full bg-amber-400" /> Bin</span>
              </div>
            </div>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 6, right: 0, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="tBat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="tBin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip {...darkTooltip} />
                  <Area type="monotone" dataKey="battery" stroke="#10b981" strokeWidth={2} fill="url(#tBat)" isAnimationActive={false} />
                  <Area type="monotone" dataKey="bin" stroke="#f59e0b" strokeWidth={2} fill="url(#tBin)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: obstacle + behavior */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={robot.obstacle}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`flex items-center gap-3 rounded-2xl border p-4 ${
                safe ? 'border-eco-500/20 bg-eco-500/[0.07]' : 'border-rose-500/25 bg-rose-500/[0.08]'
              }`}
            >
              <span className={`relative grid h-12 w-12 place-items-center rounded-xl ${safe ? 'bg-eco-500/15 text-eco-400' : 'bg-rose-500/15 text-rose-400'}`}>
                {!safe && <span className="absolute inset-0 animate-pulse-ring rounded-xl bg-rose-500/40" />}
                {safe ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Obstacle Sensor</p>
                <p className={`text-base font-bold ${safe ? 'text-eco-300' : 'text-rose-300'}`}>{robot.obstacle}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Behavior / routing state */}
          <div className="rounded-2xl border border-white/[0.05] bg-surface-900/40 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Behavior</p>
            <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <MapPin size={14} className="text-brand-400" />
              {describeBehavior(robot)}
            </p>
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>Destination</span>
              <span className="font-semibold text-slate-300">{zoneLabel(robot.targetZoneId)}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
              <span>Collected today</span>
              <span className="font-semibold text-eco-300">{robot.collectedToday} kg</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

function Level({ icon: Icon, label, value, tone }) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-surface-900/40 p-3.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
          <Icon size={15} /> {label}
        </span>
        <span className="text-sm font-bold text-white tabular-nums">{value}%</span>
      </div>
      <ProgressBar value={value} tone={tone} height="h-2.5" striped={value > 85} />
    </div>
  )
}

// Human-readable summary of what the robot is currently doing.
function describeBehavior(robot) {
  switch (robot.status) {
    case 'Active': return 'Collecting along patrol route'
    case 'Returning': return robot.returnReason === 'battery' ? 'Low battery — returning to base' : 'Bin full — returning to empty'
    case 'Charging': return 'Docked & charging at depot'
    case 'Idle': return 'Idle at depot — awaiting dispatch'
    case 'Paused': return 'Paused — bin at capacity'
    default: return 'Standing by'
  }
}
