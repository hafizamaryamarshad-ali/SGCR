import { motion } from 'framer-motion'

// Generic surface. `glass` → frosted glassmorphism; otherwise solid raised card.
// `hover` enables a subtle lift + glow micro-interaction.
export default function Card({
  glass = false,
  hover = false,
  className = '',
  children,
  ...rest
}) {
  const base = glass ? 'glass-card' : 'soft-card'
  const Comp = hover ? motion.div : 'div'
  const motionProps = hover
    ? {
        whileHover: { y: -4 },
        transition: { type: 'spring', stiffness: 300, damping: 22 },
      }
    : {}

  return (
    <Comp
      className={`${base} ${hover ? 'hover:border-brand-500/30 hover:shadow-glow' : ''} ${className}`}
      {...motionProps}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Standard card header with optional icon chip + right-aligned action slot.
export function CardHeader({ title, subtitle, icon: Icon, action, accent = 'brand' }) {
  const chip = {
    brand: 'bg-brand-500/10 text-brand-400 ring-brand-500/20',
    eco: 'bg-eco-500/10 text-eco-400 ring-eco-500/20',
    amber: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
  }[accent]

  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/[0.05] px-5 py-4">
      <div className="flex items-center gap-3">
        {Icon && (
          <span className={`grid h-9 w-9 place-items-center rounded-xl ring-1 ${chip}`}>
            <Icon size={17} />
          </span>
        )}
        <div>
          <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}
