import { useState } from 'react'

export default function ChartBar({ data, color = 'terracota', height = 300, showValues = true }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  if (!data || data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-marrom-400">
        Sem dados para exibir
      </div>
    )
  }

  const maxValue = Math.max(...data.map((d) => d.sales || d.value || 0))
  const minValue = 0

  const barColor = `var(--color-${color}-500)`
  const barColorLight = `var(--color-${color}-100)`
  const gridColor = 'var(--color-marrom-200)'
  const textColor = 'var(--color-marrom-400)'
  const labelColor = 'var(--color-marrom-600)'
  const valueColor = 'var(--color-marrom-900)'

  // Y-axis labels (5 steps)
  const yLabels = Array.from({ length: 5 }, (_, i) => {
    const val = Math.round(maxValue * (4 - i) / 4)
    const y = (i / 4) * 100
    return { val, y: `${y}%` }
  })

  // Calculate bar positions for SVG
  const barCount = data.length
  const paddingLeft = 52
  const paddingRight = 20
  const paddingTop = 24
  const paddingBottom = 44
  const availableWidth = 100 - paddingLeft - paddingRight
  const barWidthPercent = availableWidth / barCount * 0.7
  const gapPercent = availableWidth / barCount * 0.3

  const bars = data.map((item, index) => {
    const value = item.sales || item.value || 0
    const barHeightPercent = maxValue > 0 ? (value / maxValue) * (100 - paddingTop - paddingBottom) : 0
    const xPercent = paddingLeft + index * (barWidthPercent + gapPercent) + gapPercent / 2
    const yPercent = 100 - paddingBottom - barHeightPercent
    return {
      index,
      value,
      label: item.hour || item.label || item.name,
      height: `${barHeightPercent}%`,
      y: `${yPercent}%`,
      x: `${xPercent}%`,
      width: `${barWidthPercent}%`,
      centerX: xPercent + barWidthPercent / 2,
    }
  })

  return (
    <div
      className="relative w-full"
      role="img"
      aria-label={`Gráfico de barras mostrando ${data.length} pontos de dados`}
      style={{ height: `${height}px`, width: '100%' }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bar-gradient-${color}`} x1="0" y1="100%" x2="0" y2="0%">
            <stop offset="0%" stopColor={barColorLight} stopOpacity="1" />
            <stop offset="100%" stopColor={barColor} stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <g stroke={gridColor} strokeWidth="0.5" opacity="0.3">
          {yLabels.map((label, i) => (
            <line
              key={i}
              x1={`${paddingLeft}%`}
              x2={`${100 - paddingRight}%`}
              y1={label.y}
              y2={label.y}
            />
          ))}
        </g>

        {/* Y-axis labels */}
        <g fontSize="9" fill={textColor} textAnchor="end" fontFamily="system-ui, sans-serif" fontWeight="500">
          {yLabels.map((label, i) => (
            <text
              key={i}
              x={`${paddingLeft - 4}%`}
              y={label.y}
              dominantBaseline="middle"
            >
              {label.val}
            </text>
          ))}
        </g>

        {/* Bars - growing UP from bottom */}
        <g>
          {bars.map((bar, index) => (
            <g key={index}>
              <rect
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                fill={hoveredIndex === index ? barColor : `url(#bar-gradient-${color})`}
                rx="4"
                ry="4"
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
              {/* Value on top */}
              {showValues && (
                <text
                  x={`${bar.centerX}%`}
                  y={`${parseFloat(bar.y) - 3}%`}
                  textAnchor="middle"
                  dominantBaseline="bottom"
                  fontSize="8"
                  fill={valueColor}
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                  className="transition-opacity duration-150"
                  opacity={hoveredIndex === index || hoveredIndex === null ? 1 : 0.5}
                >
                  {bar.value}
                </text>
              )}
            </g>
          ))}
        </g>

        {/* X-axis labels */}
        <g fontSize="9" fill={labelColor} textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="500" dominantBaseline="hanging">
          {bars.map((bar, index) => (
            <text
              key={index}
              x={`${bar.centerX}%`}
              y={`${100 - paddingBottom + 3}%`}
            >
              {bar.label}
            </text>
          ))}
        </g>
      </svg>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-marrom-100">
        <div className="flex items-center gap-2 text-xs text-marrom-500">
          <div 
            className="w-4 h-4 rounded" 
            style={{ background: `linear-gradient(180deg, ${barColorLight} 0%, ${barColor} 100%)` }} 
          />
          <span>Vendas</span>
        </div>
      </div>
    </div>
  )
}