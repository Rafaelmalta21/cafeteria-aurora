import { clsx } from 'clsx'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function TopProducts({ products, limit = 5 }) {
  const displayProducts = products.slice(0, limit)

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
              <th className="w-8">#</th>
              <th>Produto</th>
              <th className="hidden md:table-cell">Categoria</th>
              <th className="text-right">Vendidos</th>
              <th className="text-right">Receita</th>
              <th className="w-20">Tendência</th>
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

              return (
                <tr key={product.id}>
                  <td className="font-medium text-marrom-500">{index + 1}</td>
                  <td>
                    <div className="font-medium text-marrom-900">{product.name}</div>
                  </td>
                  <td className="hidden md:table-cell text-sm text-marrom-500">{product.category}</td>
                  <td className="text-right font-medium text-marrom-900">{product.sold}</td>
                  <td className="text-right text-sm text-marrom-700">{product.revenue}</td>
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