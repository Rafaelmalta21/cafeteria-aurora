import { X, User, Phone, MapPin, Coffee, Package, Truck, Clock, CheckCircle, XCircle, CreditCard, DollarSign, Loader2, Eye } from 'lucide-react'
import { clsx } from 'clsx'

export default function OrderModal({
  order,
  onClose,
  onStatusChange,
  statusConfig,
  typeConfig,
  paymentLabels,
  formatTime,
  formatCurrency,
}) {
  const status = statusConfig[order.status]
  const type = typeConfig[order.type]
  const TypeIcon = type.icon
  const StatusIcon = status.icon

  const statusFlow = ['pending', 'preparing', 'ready', 'delivered']

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

        <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-marrom-100 flex-shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-medium text-terracota-600">{order.id}</span>
              <span className={clsx('px-2 py-1 rounded-full text-xs font-medium', status.color)}>
                <StatusIcon className="h-3 w-3 inline mr-1" aria-hidden="true" />
                {status.label}
              </span>
              <span className={clsx('px-2 py-1 rounded-full text-xs font-medium bg-marrom-100 text-marrom-700')}>
                <TypeIcon className="h-3 w-3 inline mr-1" aria-hidden="true" />
                {type.label}
              </span>
            </div>
            <button onClick={onClose} className="btn-ghost p-2 h-8 w-8" aria-label="Fechar">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Customer & Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer */}
                <div className="card-admin p-4">
                  <h3 className="font-medium text-marrom-900 mb-3 flex items-center gap-2">
                    <User className="h-5 w-5 text-terracota-500" aria-hidden="true" />
                    Cliente
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-marrom-900">{order.customer.name}</span>
                      {order.customer.loyaltyTier && (
                        <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium',
                          order.customer.loyaltyTier === 'platinum' ? 'bg-purple-100 text-purple-700' :
                          order.customer.loyaltyTier === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                          order.customer.loyaltyTier === 'silver' ? 'bg-gray-100 text-gray-700' :
                          'bg-amber-100 text-amber-700')}>
                          {order.customer.loyaltyTier}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-marrom-600">
                      <Phone className="h-4 w-4 text-marrom-400" aria-hidden="true" />
                      <span>{order.customer.phone}</span>
                    </div>
                    {order.type === 'delivery' && order.address && (
                      <div className="flex items-start gap-2 text-marrom-600">
                        <MapPin className="h-4 w-4 text-marrom-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{order.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div className="card-admin p-4">
                  <h3 className="font-medium text-marrom-900 mb-3 flex items-center gap-2">
                    <Coffee className="h-5 w-5 text-terracota-500" aria-hidden="true" />
                    Itens do Pedido
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-marrom-50 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-marrom-900">{item.name}</p>
                            <span className="text-sm font-medium text-terracota-600">{formatCurrency(item.price * item.qty)}</span>
                          </div>
                          <p className="text-sm text-marrom-500 mt-0.5">{item.qty}x R$ {item.price.toFixed(2).replace('.', ',')} cada</p>
                          {item.notes && (
                            <p className="text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded mt-1 inline-flex items-center gap-1">
                              <Eye className="h-3 w-3" aria-hidden="true" />
                              {item.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="card-admin p-4">
                  <h3 className="font-medium text-marrom-900 mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-terracota-500" aria-hidden="true" />
                    Linha do Tempo
                  </h3>
                  <div className="space-y-4">
                    {statusFlow.map((s, idx) => {
                      const cfg = statusConfig[s]
                      const isCurrent = s === order.status
                      const isPast = statusFlow.indexOf(order.status) > idx
                      const Icon = cfg.icon

                      let timestamp = null
                      if (s === 'pending') timestamp = order.createdAt
                      if (s === 'preparing') timestamp = order.createdAt // seria quando começou a preparar
                      if (s === 'ready') timestamp = order.estimatedReady
                      if (s === 'delivered') timestamp = order.status === 'delivered' ? order.estimatedReady : null

                      return (
                        <div key={s} className="flex items-start gap-3">
                          <div className="relative flex-shrink-0">
                            <div
                              className={clsx(
                                'w-8 h-8 rounded-full flex items-center justify-center border-2',
                                isPast ? 'bg-terracota-500 border-terracota-500 text-white' :
                                isCurrent ? 'bg-white border-terracota-500 text-terracota-500' :
                                'bg-white border-marrom-200 text-marrom-300'
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            {idx < statusFlow.length - 1 && (
                              <div className="absolute left-3.5 top-8 bottom-0 w-0.5" style={{ background: isPast ? 'var(--color-terracota-500)' : 'var(--color-marrom-200)' }} />
                            )}
                          </div>
                          <div className="flex-1 pt-1">
                            <p className={clsx('font-medium', isPast || isCurrent ? 'text-marrom-900' : 'text-marrom-500')}>
                              {cfg.label}
                            </p>
                            {timestamp && (
                              <p className="text-sm text-marrom-500">{formatTime(timestamp)}</p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column - Summary & Actions */}
              <div className="space-y-4">
                {/* Payment Summary */}
                <div className="card-admin p-4 sticky top-24">
                  <h3 className="font-medium text-marrom-900 mb-3 flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-terracota-500" aria-hidden="true" />
                    Resumo do Pagamento
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-marrom-600">Subtotal ({order.items.reduce((s, i) => s + i.qty, 0)} itens)</span>
                      <span className="font-medium text-marrom-900">{formatCurrency(order.subtotal)}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-verde-600">
                        <span>Desconto fidelidade</span>
                        <span className="font-medium">-{formatCurrency(order.discount)}</span>
                      </div>
                    )}
                    <div className="border-t border-marrom-100 pt-2 flex justify-between">
                      <span className="font-medium text-marrom-900">Total</span>
                      <span className="font-bold text-lg text-terracota-600">{formatCurrency(order.total)}</span>
                    </div>
                    <div className="pt-2 flex justify-between text-sm text-marrom-500">
                      <span>Método de pagamento</span>
                      <span className="font-medium text-marrom-900">
                        {paymentLabels[order.paymentMethod]}
                        {order.paymentMethod === 'card' && <CreditCard className="h-4 w-4 inline ml-1" aria-hidden="true" />}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Actions */}
                <div className="card-admin p-4 sticky top-24" style={{ top: 'calc(24px + 200px)' }}>
                  <h3 className="font-medium text-marrom-900 mb-3">Ações</h3>
                  <div className="space-y-2">
                    {statusFlow
                      .filter((s) => statusFlow.indexOf(s) > statusFlow.indexOf(order.status))
                      .map((s) => {
                        const cfg = statusConfig[s]
                        const Icon = cfg.icon
                        const isNext = statusFlow.indexOf(s) === statusFlow.indexOf(order.status) + 1

                        return (
                          <button
                            key={s}
                            onClick={() => onStatusChange(order, s)}
                            className={clsx('w-full btn-primary justify-start gap-3', !isNext && 'opacity-50 cursor-not-allowed')}
                            disabled={!isNext}
                            aria-label={`Marcar como ${cfg.label}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>Marcar como {cfg.label}</span>
                          </button>
                        )
                      })}
                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                      <button
                        onClick={() => onStatusChange(order, 'cancelled')}
                        className="w-full btn-secondary justify-start gap-3 text-red-600 hover:bg-red-50"
                        aria-label="Cancelar pedido"
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Cancelar pedido</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}