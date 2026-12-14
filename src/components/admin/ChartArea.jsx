import { clsx } from 'clsx'

export default function ChartArea({ data, color = 'terracota', height = 200 }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-marrom-400">
        Sem dados para exibir
      </div>
    )
  }

  const maxValue = Math.max(...data.map((d) => d.sales || d.value || 0))
  const minValue = Math.min(...data.map((d) => d.sales || d.value || 0))
  const range = maxValue - minValue || 1

  const strokeColor = `var(--color-${color}-500)`
  const fillColor = `var(--color-${color}-100)`
  const gridColor = 'var(--color-marrom-200)'
  const textColor = 'var(--color-marrom-400)'

  // Generate path points
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100
    const value = item.sales || item.value || 0
    const y = 100 - ((value - minValue) / range) * 90 // 90% height, 5% padding top/bottom
    return { x: `${x}%`, y: `${y}%`, value, label: item.hour || item.label || item.name }
  })

  const pathPoints = points.map((p) => `${p.x} ${p.y}`).join(',')
  const areaPoints = [
    `${points[0].x} 100%`,
    ...points.map((p) => `${p.x} ${p.y}`),
    `${points[points.length - 1].x} 100%`,
  ].join(',')

  // Y-axis labels (5 steps)
  const yLabels = Array.from({ length: 5 }, (_, i) => {
    const val = Math.round(minValue + (range * (4 - i)) / 4)
    const y = (i / 4) * 90 + 5
    return { val, y: `${y}%` }
  })

  return (
    <div className="relative w-full h-full" role="img" aria-label={`Gráfico de ${color} mostrando ${data.length} pontos de dados`}>
      {/* SVG Chart */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`chart-gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillColor} stopOpacity="0.4" />
            <stop offset="100%" stopColor={fillColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <g stroke={gridColor} strokeWidth="0.5" opacity="0.5">
          {yLabels.map((label, i) => (
            <line
              key={i}
              x1="0"
              x2="100%"
              y1={label.y}
              y2={label.y}
            />
          ))}
        </g>

        {/* Area */}
        <polygon
          points={areaPoints}
          fill={`url(#chart-gradient-${color})`}
        />

        {/* Line */}
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pathPoints}
        />

        {/* Dots */}
        <g>
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="3"
              fill={strokeColor}
              stroke="white"
              strokeWidth="2"
              className="hover:r-4 transition-r duration-150"
            />
          ))}
        </g>
      </svg>

      {/* Tooltip */}
      <div className="pointer-events-none absolute inset-0">
        {points.map((point, index) => (
          <div
            key={index}
            className="absolute pointer-events-auto"
            style={{
              left: `calc(${point.x} - 40px)`,
              bottom: `calc(${point.y} + 10px)`,
            }}
          >
            <div
              className={clsx(
                'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded bg-marrom-900 text-white text-xs font-medium whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100',
                'tooltip'
              )}
            >
              {point.label}: {point.value}
            </div>
            <div className="relative h-24 w-8 group" />
          </div>
        ))}
      </div>

      {/* X-axis labels */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 -translate-y-1/2" aria-hidden="true">
        {points.map((point, index) => (
          <span
            key={index}
            className="text-xs text-marrom-400 text-center"
            style={{ width: `${100 / (data.length - 1)}%`, left: `${index * (100 / (data.length - 1))}%` }}
          >
            {point.label}
          </span>
        ))}
      </div>

      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between pr-2" aria-hidden="true">
        {yLabels.map((label, index) => (
          <span
            key={index}
            className="text-xs text-marrom-400 text-right"
            style={{ bottom: label.y }}
          >
            {label.val}
          </span>
        ))}
      </div>
    </div>
  )
}