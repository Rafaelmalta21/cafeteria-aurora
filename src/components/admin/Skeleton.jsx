import { clsx } from 'clsx'

// Skeleton base com animação shimmer
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={clsx(
        'animate-pulse bg-marrom-100 rounded',
        className
      )}
      {...props}
    />
  )
}

// Skeleton do StatCard
export function StatCardSkeleton() {
  return (
    <div className="stat-card animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-8 w-1/2 mb-4" />
          <Skeleton className="h-3 w-1/3" />
        </div>
        <Skeleton className="h-12 w-12 rounded-xl flex-shrink-0" />
      </div>
      <Skeleton className="mt-4 h-12 w-full" />
    </div>
  )
}

// Skeleton da tabela de produtos
export function TopProductsSkeleton({ rows = 5 }) {
  return (
    <div className="card-admin">
      <div className="p-6 border-b border-marrom-100">
        <Skeleton className="h-6 w-32" />
      </div>
      <div className="p-6">
        <div className="overflow-x-auto">
          <table className="table-admin">
            <thead>
              <tr>
                <th><Skeleton className="h-4 w-8" /></th>
                <th><Skeleton className="h-4 w-24" /></th>
                <th><Skeleton className="h-4 w-20" /></th>
                <th className="text-right"><Skeleton className="h-4 w-16" /></th>
                <th className="text-right"><Skeleton className="h-4 w-20" /></th>
                <th><Skeleton className="h-4 w-16" /></th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }).map((_, i) => (
                <tr key={i}>
                  <td><Skeleton className="h-5 w-8 mx-auto" /></td>
                  <td><Skeleton className="h-5 w-32" /></td>
                  <td><Skeleton className="h-5 w-20" /></td>
                  <td className="text-right"><Skeleton className="h-5 w-16 mx-auto" /></td>
                  <td className="text-right"><Skeleton className="h-5 w-20 mx-auto" /></td>
                  <td><Skeleton className="h-5 w-20 mx-auto" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Skeleton da atividade recente
export function RecentActivitySkeleton({ items = 5 }) {
  return (
    <div className="card-admin">
      <div className="p-6 border-b border-marrom-100">
        <Skeleton className="h-6 w-32" />
      </div>
      <div className="divide-y divide-marrom-100">
        {Array.from({ length: items }).map((_, i) => (
          <div key={i} className="p-4 animate-pulse">
            <div className="flex items-start gap-3">
              <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Skeleton do gráfico
export function ChartSkeleton({ height = 200 }) {
  return (
    <div className="card-admin">
      <div className="p-6 border-b border-marrom-100">
        <Skeleton className="h-6 w-40" />
      </div>
      <div className="p-6">
        <Skeleton className={`h-[${height}px] w-full rounded-lg`} />
      </div>
    </div>
  )
}

// Skeleton genérico de card
export function CardSkeleton({ children }) {
  return (
    <div className="card-admin animate-pulse">
      <div className="p-6 border-b border-marrom-100">
        <Skeleton className="h-6 w-40" />
      </div>
      <div className="p-6 space-y-4">
        {children || Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>
    </div>
  )
}

// Skeleton de linha de tabela
export function TableRowSkeleton({ columns = 6 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i}><Skeleton className="h-5 w-full" /></td>
      ))}
    </tr>
  )
}

// Skeleton de lista (para clientes, recompensas, etc)
export function ListSkeleton({ items = 5, variant = 'default' }) {
  const renderVariant = () => {
    switch (variant) {
      case 'client':
        return (
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-6 w-24" />
          </div>
        )
      case 'reward':
        return (
          <div className="flex items-start justify-between gap-4">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-8 w-20" />
          </div>
        )
      case 'order':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-5 w-20" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-marrom-100">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-8 w-24" />
            </div>
          </div>
        )
      default:
        return (
          <div className="space-y-2">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        )
    }
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="card-admin p-4 animate-pulse">
          {renderVariant()}
        </div>
      ))}
    </div>
  )
}