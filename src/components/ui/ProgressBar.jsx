// Animated level bar tuned for dark surfaces.
const FILL = {
  green: 'from-eco-500 to-eco-400',
  blue: 'from-brand-600 to-brand-400',
  amber: 'from-amber-500 to-amber-400',
  red: 'from-rose-600 to-rose-400',
}

export default function ProgressBar({ value = 0, tone = 'blue', height = 'h-2.5', striped = false }) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className={`w-full overflow-hidden rounded-full bg-white/[0.06] ${height}`}>
      <div
        className={`relative ${height} rounded-full bg-gradient-to-r ${FILL[tone]} transition-[width] duration-700 ease-out`}
        style={{ width: `${pct}%` }}
      >
        {striped && (
          <span className="absolute inset-0 rounded-full bg-[length:14px_14px] bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%)]" />
        )}
      </div>
    </div>
  )
}
