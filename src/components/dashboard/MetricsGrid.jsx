import MetricCard from '../ui/MetricCard'
import { MetricCardSkeleton } from '../ui/Skeleton'

// Build the KPI cards from the LIVE fleet summary so the numbers move in
// real time. Trend values are illustrative deltas vs. the prior shift.
function buildMetrics(summary) {
  return [
    {
      id: 'collected', label: 'Garbage Collected', value: summary.totalCollected, unit: 'kg',
      trend: 12.4, direction: 'up', icon: 'trash', accent: 'eco', hint: 'across fleet today',
    },
    {
      id: 'robots', label: 'Active Robots', value: summary.active, unit: `/ ${summary.count}`,
      trend: 0, direction: 'flat', icon: 'bot', accent: 'brand',
      hint: `${summary.charging} charging`,
    },
    {
      id: 'battery', label: 'Avg. Battery', value: summary.avgBattery, unit: '%',
      trend: 4.1, direction: summary.avgBattery >= 60 ? 'up' : 'down', icon: 'battery',
      accent: 'amber', hint: 'fleet average',
    },
    {
      id: 'efficiency', label: 'Fleet Efficiency', value: summary.avgEfficiency, unit: '%',
      trend: 3.2, direction: 'up', icon: 'gauge', accent: 'brand', hint: 'route optimization',
    },
    {
      id: 'zones', label: 'Zones Covered', value: summary.zonesCovered, unit: 'live',
      trend: 2, direction: 'up', icon: 'map', accent: 'eco', hint: 'of 5 patrol zones',
    },
  ]
}

export default function MetricsGrid({ summary, loading }) {
  return (
    <section id="overview" className="scroll-mt-24">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="eyebrow">Command Overview</p>
          <h2 className="text-lg font-semibold text-white">Fleet at a glance</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => <MetricCardSkeleton key={i} />)
          : buildMetrics(summary).map((metric, i) => (
              <MetricCard key={metric.id} metric={metric} index={i} />
            ))}
      </div>
    </section>
  )
}
