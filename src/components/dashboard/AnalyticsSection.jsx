import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area,
  RadialBarChart, RadialBar, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { TrendingUp, BarChart3, Activity, Target } from 'lucide-react'
import Card, { CardHeader } from '../ui/Card'
import ChartWidget, { darkTooltip, axisStyle, gridStroke } from '../ui/ChartWidget'
import { PanelSkeleton } from '../ui/Skeleton'
import { weeklyTrend, areaComparison, efficiencyTrend } from '../../data/mockData'

export default function AnalyticsSection({ loading, summary }) {
  if (loading) {
    return (
      <section id="analytics" className="scroll-mt-24 space-y-4">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <PanelSkeleton className="xl:col-span-2" />
          <PanelSkeleton />
        </div>
      </section>
    )
  }

  return (
    <section id="analytics" className="scroll-mt-24 space-y-4">
      <div>
        <p className="eyebrow">Analytics</p>
        <h2 className="text-lg font-semibold text-white">Performance intelligence</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Weekly collection trend */}
        <ChartWidget
          title="Weekly Collection Trend"
          subtitle="Collected vs. target vs. recycled (kg)"
          icon={TrendingUp}
          accent="eco"
          className="xl:col-span-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyTrend} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="day" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...darkTooltip} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Line type="monotone" dataKey="collected" name="Collected" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="recycled" name="Recycled" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="target" name="Target" stroke="#475569" strokeWidth={2} strokeDasharray="5 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWidget>

        {/* Efficiency score gauge */}
        <EfficiencyScore summary={summary} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Zone comparison */}
        <ChartWidget title="Comparative Zone Analysis" subtitle="Waste breakdown by zone (kg)" icon={BarChart3}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={areaComparison} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="area" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...darkTooltip} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Bar dataKey="organic" name="Organic" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} maxBarSize={30} />
              <Bar dataKey="recyclable" name="Recyclable" stackId="a" fill="#3b82f6" maxBarSize={30} />
              <Bar dataKey="general" name="General" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWidget>

        {/* Efficiency over time */}
        <ChartWidget title="Fleet Efficiency Over Time" subtitle="Route optimization & energy use (%)" icon={Activity}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={efficiencyTrend} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="effFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="week" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...darkTooltip} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Area type="monotone" dataKey="efficiency" name="Efficiency" stroke="#3b82f6" strokeWidth={2.5} fill="url(#effFill)" dot={{ r: 3, fill: '#3b82f6' }} />
              <Line type="monotone" dataKey="fuel" name="Energy index" stroke="#10b981" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWidget>
      </div>
    </section>
  )
}

// Radial efficiency score gauge with a transparent formula breakdown.
function EfficiencyScore({ summary }) {
  const score = summary?.avgEfficiency ?? 90
  const data = [{ name: 'eff', value: score, fill: '#3b82f6' }]

  // Illustrative score formula components (sum-weighted → overall score).
  const factors = [
    { label: 'Route optimization', weight: '40%', value: Math.min(100, score + 2) },
    { label: 'Battery utilization', weight: '30%', value: summary?.avgBattery ?? 78 },
    { label: 'Collection yield', weight: '30%', value: Math.min(100, score - 1) },
  ]

  return (
    <Card>
      <CardHeader title="Efficiency Score" subtitle="Live weighted formula" icon={Target} accent="brand" />
      <div className="flex flex-col items-center px-5 pt-3">
        <div className="relative h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={220} endAngle={-40}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar background={{ fill: 'rgba(255,255,255,0.05)' }} dataKey="value" cornerRadius={20} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-white tabular-nums">{score}</span>
            <span className="text-xs font-medium text-slate-500">/ 100 score</span>
          </div>
        </div>

        <div className="mb-4 mt-1 w-full space-y-2">
          <p className="text-center font-mono text-[10px] text-slate-500">
            score = 0.4·route + 0.3·battery + 0.3·yield
          </p>
          {factors.map((f) => (
            <div key={f.label} className="flex items-center gap-2 text-xs">
              <span className="w-32 text-slate-400">{f.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400" style={{ width: `${f.value}%` }} />
              </div>
              <span className="w-8 text-right font-semibold text-slate-300 tabular-nums">{Math.round(f.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
