export default function ChartArea({ data = [], color = 'terracota' }) {
    // 1. Maior valor, arredondado para cima (múltiplo de 25), para o topo do gráfico
    const rawMax = Math.max(...data.map((d) => d.sales), 0)
    const max = Math.max(25, Math.ceil(rawMax / 25) * 25)

    // 2. Linhas de grade (de cima para baixo): 100%, 75%, 50%, 25%, 0%
    const ticks = [1, 0.75, 0.5, 0.25, 0].map((t) => Math.round(max * t))

    return (
        <div className="flex h-full w-full flex-col">
            {/* Área do gráfico */}
            <div className="flex flex-1 gap-2 min-h-0">
                {/* Eixo Y */}
                <div className="flex flex-col justify-between text-[11px] text-marrom-400 tabular-nums">
                    {ticks.map((t) => (
                        <span key={t} className="leading-none">{t}</span>
                    ))}
                </div>

                {/* Grade + barras */}
                <div className="relative flex-1">
                    {/* Linhas horizontais */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                        {ticks.map((t) => (
                            <div key={t} className="border-t border-marrom-100" />
                        ))}
                    </div>

                    {/* Barras */}
                    <div className="absolute inset-0 flex items-end gap-1">
                        {data.map((d) => (
                            <div
                                key={d.hour}
                                className="flex-1 rounded-t-sm transition-all duration-700"
                                style={{
                                    height: `${(d.sales / max) * 100}%`,
                                    background: `linear-gradient(to top, color-mix(in srgb, var(--color-${color}-500) 35%, transparent), var(--color-${color}-500))`,
                                }}
                                title={`${d.hour}: ${d.sales}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Eixo X (alinhado com as barras, deixando espaço do eixo Y) */}
            <div className="mt-2 flex gap-2">
                <div className="w-6 shrink-0" />
                <div className="flex flex-1 gap-1">
                    {data.map((d, i) => (
                        <span
                            key={d.hour}
                            className="flex-1 text-center text-[10px] text-marrom-400"
                        >
              {i % 2 === 0 ? d.hour : ''}
            </span>
                    ))}
                </div>
            </div>

            {/* Legenda */}
            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-marrom-500">
        <span
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: `var(--color-${color}-500)` }}
        />
                Vendas
            </div>
        </div>
    )
}