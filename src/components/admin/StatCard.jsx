import { clsx } from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

const iconColors = {
  terracota: 'bg-terracota-100 text-terracota-600',
  verde: 'bg-verde-100 text-verde-600',
  azul: 'bg-blue-100 text-blue-600',
  amarelo: 'bg-amber-100 text-amber-600',
}

export default function StatCard({ stat }) {
  const { title, value, change, changeType, icon: Icon, color, trend } = stat

  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-marrom-500 truncate">{title}</p>
          <p className="mt-1 text-2xl font-bold text-marrom-900 truncate">{value}</p>
          <div className="mt-2 flex items-center gap-1.5">
            <span
              className={clsx(
                'text-sm font-medium',
                changeType === 'increase' ? 'text-verde-600' : 'text-red-600'
              )}
            >
              {changeType === 'increase' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              {change}
            </span>
            <span className="text-sm text-marrom-400">vs período anterior</span>
          </div>
        </div>
        <div
          className={clsx('flex h-12 w-12 items-center justify-center rounded-xl flex-shrink-0', iconColors[color] || iconColors.terracota)}
          aria-hidden="true"
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>

      {/* Mini sparkline */}
      {trend && trend.length > 0 && (
        <div className="mt-4 h-12" aria-hidden="true">
          <Sparkline data={trend} color={color} />
        </div>
      )}
    </div>
  )
}

function Sparkline({ data, color }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((value - min) / range) * 100
    return `${x}% ${y}%`
  }).join(',')

  const strokeColor = `var(--color-${color}-500)`
  const fillColor = `var(--color-${color}-100)`

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sparkline-gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="0.6" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`${points},100% 100%,0% 0%`}
        fill={`url(#sparkline-gradient-${color})`}
      />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}