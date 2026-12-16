import { clsx } from 'clsx'
import { TrendingUp, TrendingDown, Minus, Trophy, Medal } from 'lucide-react'

const medals = [
  { color: 'amber', bg: 'bg-amber-100', text: 'text-amber-700', icon: Trophy },
  { color: 'gray', bg: 'bg-gray-100', text: 'text-gray-700', icon: Medal },
  { color: 'amber', bg: 'bg-amber-100', text: 'text-amber-700', icon: Medal }, // bronze-like
]

export default function TopProducts({ products, limit = 5 }) {
  const displayProducts = products.slice(0, limit)

  if (!products || products.length === 0) {
    return (
      <div className="card-admin">
        <div className="p-6 border-b border-marrom-100 flex items-center justify-between">
          <h2 className="font-display text-lg font-medium text-marrom-900">Mais Vendidos</h2>
          <button className="btn-ghost text-sm">Ver relatório</button>
        </div>
        <div className="p-6 text-center">
          <Trophy className="h-12 w-12 text-marrom-300 mx-auto mb-4" aria-hidden="true" />
          <h3 className="font-display text-lg font-medium text-marrom-900 mb-2">Nenhum produto cadastrado</h3>
          <p className="text-marrom-500 mb-4">Adicione produtos ao cardápio para ver o ranking</p>
          <button className="btn-primary">Adicionar produto</button>
        </div>
      </div>
    )
  }

  return (
    <div className="card-admin">
      <div className="p-6 border-b border-marrom-100 flex items-center justify-between">
        <h2 className="font-display text-lg font-medium text-marrom-900">Mais Vendidos</h2>
        <button className="btn-ghost text-sm">Ver relatório</button>
      </div>
      <div className="overflow-x-auto">
        <table className="table-admin">
          <thead>
            <tr>
              <th className="w-10">#</th>
              <th>Produto</th>
              <th className="hidden md:table-cell">Categoria</th>
              <th className="text-right">Vendidos</th>
              <th className="text-right">Receita</th>
              <th className="w-24">Tendência</th>
            </tr>
          </thead>
          <tbody>
            {displayProducts.map((product, index) => {
              const trendIcons = {
                up: { icon: TrendingUp, color: 'text-verde-600', label: 'Em alta' },
                down: { icon: TrendingDown, color: 'text-red-600', label: 'Em queda' },
                stable: { icon: Minus, color: 'text-marrom-400', label: 'Estável' },
              }
              const trend = trendIcons[product.trend] || trendIcons.stable
              const TrendIcon = trend.icon
              const isTop3 = index < 3
              const medal = medals[index]

              return (
                <tr
                  key={product.id}
                  className={clsx(
                    isTop3 && 'bg-amber-50/30',
                    'transition-colors hover:bg-marrom-50/50'
                  )}
                >
                  <td className="font-medium text-marrom-500">
                    {isTop3 ? (
                      <span
                        className={clsx(
                          'inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold',
                          medal.bg,
                          medal.text
                        )}
                      >
                        <medal.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="text-marrom-500">{index + 1}</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      {isTop3 && (
                        <span
                          className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold', medal.bg, medal.text)}
                        >
                          <medal.icon className="h-3 w-3" aria-hidden="true" />
                        </span>
                      )}
                      <div>
                        <div className="font-medium text-marrom-900">{product.name}</div>
                        <div className="text-xs text-marrom-500">{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden md:table-cell text-sm text-marrom-500">{product.category}</td>
                  <td className="text-right font-medium text-marrom-900 tabular-nums">{product.sold}</td>
                  <td className="text-right text-sm text-marrom-700 tabular-nums">{product.revenue}</td>
                  <td>
                    <span
                      className={clsx(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-marrom-50',
                        trend.color
                      )}
                    >
                      <TrendIcon className="h-3 w-3" aria-hidden="true" />
                      {trend.label}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {products.length > limit && (
        <div className="p-4 text-center border-t border-marrom-100">
          <button className="btn-ghost text-sm">
            Ver todos os {products.length} produtos
          </button>
        </div>
      )}
    </div>
  )
}