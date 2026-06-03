import Card, { CardHeader } from './Card'

/**
 * Consistent chart frame: header + padded fixed-height body.
 * Pass the Recharts tree as children (ResponsiveContainer lives inside).
 */
export default function ChartWidget({
  title, subtitle, icon, action, accent = 'brand', height = 280, children, className = '',
}) {
  return (
    <Card className={`flex flex-col ${className}`}>
      <CardHeader title={title} subtitle={subtitle} icon={icon} action={action} accent={accent} />
      <div className="px-2 pb-3 pt-4" style={{ height }}>
        {children}
      </div>
    </Card>
  )
}

// Shared dark-mode styling for Recharts tooltips.
export const darkTooltip = {
  contentStyle: {
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.08)',
    background: 'rgba(15,23,41,0.95)',
    boxShadow: '0 12px 40px -8px rgba(0,0,0,0.6)',
    fontSize: 12,
    color: '#e2e8f0',
  },
  labelStyle: { color: '#94a3b8', fontWeight: 600, marginBottom: 4 },
  itemStyle: { padding: '2px 0' },
}

export const axisStyle = { fontSize: 12, fill: '#64748b' }
export const gridStroke = 'rgba(148,163,184,0.08)'
