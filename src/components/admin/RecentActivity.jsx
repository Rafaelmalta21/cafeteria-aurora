import { clsx } from 'clsx'
import {
  ShoppingBag,
  Users,
  Gift,
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
  Zap,
} from 'lucide-react'

const activityIcons = {
  venda: { icon: ShoppingBag, color: 'terracota', bg: 'terracota-100' },
  cliente: { icon: Users, color: 'azul', bg: 'blue-100' },
  fidelidade: { icon: Gift, color: 'amarelo', bg: 'amber-100' },
  estoque: { icon: AlertTriangle, color: 'vermelho', bg: 'red-100' },
}

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-verde-600', bg: 'bg-verde-100', label: 'Concluído' },
  info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Informação' },
  warning: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-100', label: 'Atenção' },
  danger: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100', label: 'Urgente' },
}

export default function RecentActivity({ activities, limit = 5, live = true }) {
  const displayActivities = activities.slice(0, limit)

  if (!activities || activities.length === 0) {
    return (
      <div className="card-admin">
        <div className="p-6 border-b border-marrom-100 flex items-center justify-between">
          <h2 className="font-display text-lg font-medium text-marrom-900 flex items-center gap-2">
            Atividade Recente
            {live && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-verde-100 text-verde-700">
                <Zap className="h-3 w-3 animate-pulse" aria-hidden="true" />
                Ao vivo
              </span>
            )}
          </h2>
          <button className="btn-ghost text-sm">Ver todas</button>
        </div>
        <div className="p-6 text-center">
          <Clock className="h-12 w-12 text-marrom-300 mx-auto mb-4" aria-hidden="true" />
          <h3 className="font-display text-lg font-medium text-marrom-900 mb-2">Nenhuma atividade recente</h3>
          <p className="text-marrom-500">As atividades aparecerão aqui conforme acontecerem</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card-admin">
      <div className="p-6 border-b border-marrom-100 flex items-center justify-between">
        <h2 className="font-display text-lg font-medium text-marrom-900 flex items-center gap-2">
          Atividade Recente
          {live && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-verde-100 text-verde-700">
              <Zap className="h-3 w-3 animate-pulse" aria-hidden="true" />
              Ao vivo
            </span>
          )}
        </h2>
        <button className="btn-ghost text-sm">Ver todas</button>
      </div>
      <div className="divide-y divide-marrom-100">
        {displayActivities.map((activity, index) => {
          const actConfig = activityIcons[activity.type] || activityIcons.venda
          const status = statusConfig[activity.status] || statusConfig.info
          const Icon = actConfig.icon
          const StatusIcon = status.icon

          return (
            <div
              key={activity.id}
              className={clsx(
                'p-4 hover:bg-marrom-50/50 transition-colors',
                index === 0 && 'animate-slide-in'
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={clsx(
                    'flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0',
                    `bg-${actConfig.bg} text-${actConfig.color}-600`
                  )}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-marrom-900 truncate">
                      {activity.description}
                    </p>
                    <span className="text-xs text-marrom-400 whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm text-marrom-600">{activity.value}</span>
                    <span
                      className={clsx(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
                        status.bg,
                        status.color
                      )}
                    >
                      <StatusIcon className="h-3 w-3" aria-hidden="true" />
                      {status.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {activities.length > limit && (
        <div className="p-4 text-center border-t border-marrom-100">
          <button className="btn-ghost text-sm">
            Ver mais {activities.length - limit} atividades
          </button>
        </div>
      )}
    </div>
  )
}