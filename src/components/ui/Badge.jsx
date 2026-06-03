// Status pill tuned for dark surfaces. `tone` maps to the IoT color system:
// blue = active, green = success, amber = warning, red = critical.
const TONES = {
  green: 'bg-eco-500/10 text-eco-300 ring-eco-500/25',
  blue: 'bg-brand-500/10 text-brand-300 ring-brand-500/25',
  amber: 'bg-amber-500/10 text-amber-300 ring-amber-500/25',
  red: 'bg-rose-500/10 text-rose-300 ring-rose-500/25',
  slate: 'bg-white/[0.04] text-slate-400 ring-white/10',
}

const DOTS = {
  green: 'bg-eco-400', blue: 'bg-brand-400', amber: 'bg-amber-400',
  red: 'bg-rose-400', slate: 'bg-slate-400',
}

export default function Badge({ tone = 'slate', dot = false, pulse = false, children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${TONES[tone]} ${className}`}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulse && (
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${DOTS[tone]}`} />
          )}
          <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${DOTS[tone]}`} />
        </span>
      )}
      {children}
    </span>
  )
}

// Maps a robot/run status string → badge tone.
export const statusTone = (status) =>
  ({
    Active: 'green',
    Returning: 'blue',
    Idle: 'slate',
    Charging: 'amber',
    Paused: 'red',
    Completed: 'green',
    Partial: 'amber',
    Critical: 'red',
    High: 'red',
    Medium: 'amber',
    Low: 'blue',
  }[status] || 'slate')
