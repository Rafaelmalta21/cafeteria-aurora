import { useState, useMemo } from 'react'
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle, Clock, Truck, Package, Coffee, User, MapPin, Phone, Loader2, Eye } from 'lucide-react'
import { clsx } from 'clsx'
import OrderModal from '../../components/admin/OrderModal'

// Mock orders data
const mockOrders = [
  {
    id: 'ORD-2024-001247',
    customer: { name: 'Maria Silva', phone: '(11) 99999-1234', loyaltyTier: 'gold' },
    items: [
      { name: 'Cappuccino', qty: 2, price: 12.00, notes: 'Sem açúcar' },
      { name: 'Pão de Queijo', qty: 1, price: 8.00, notes: '' },
    ],
    subtotal: 32.00,
    discount: 3.20,
    total: 28.80,
    paymentMethod: 'pix',
    status: 'preparing',
    type: 'local',
    createdAt: '2024-01-15T10:30:00',
    estimatedReady: '2024-01-15T10:40:00',
    address: null,
  },
  {
    id: 'ORD-2024-001246',
    customer: { name: 'João Santos', phone: '(11) 98888-5678', loyaltyTier: 'silver' },
    items: [
      { name: 'Espresso', qty: 1, price: 8.50, notes: '' },
      { name: 'Croissant', qty: 1, price: 12.00, notes: 'Bem assado' },
    ],
    subtotal: 20.50,
    discount: 0,
    total: 20.50,
    paymentMethod: 'card',
    status: 'ready',
    type: 'local',
    createdAt: '2024-01-15T10:15:00',
    estimatedReady: '2024-01-15T10:20:00',
    address: null,
  },
  {
    id: 'ORD-2024-001245',
    customer: { name: 'Ana Costa', phone: '(11) 97777-9012', loyaltyTier: 'platinum' },
    items: [
      { name: 'Latte', qty: 1, price: 14.00, notes: 'Leite de aveia' },
      { name: 'Brownie', qty: 1, price: 15.00, notes: '' },
    ],
    subtotal: 29.00,
    discount: 2.90,
    total: 26.10,
    paymentMethod: 'cash',
    status: 'delivered',
    type: 'delivery',
    createdAt: '2024-01-15T09:45:00',
    estimatedReady: '2024-01-15T09:55:00',
    address: 'Rua Augusta, 500 - Consolação, São Paulo - SP',
  },
  {
    id: 'ORD-2024-001244',
    customer: { name: 'Pedro Oliveira', phone: '(11) 96666-3456', loyaltyTier: 'bronze' },
    items: [
      { name: 'Mocha', qty: 1, price: 16.00, notes: 'Com chantilly' },
    ],
    subtotal: 16.00,
    discount: 0,
    total: 16.00,
    paymentMethod: 'pix',
    status: 'pending',
    type: 'takeaway',
    createdAt: '2024-01-15T10:35:00',
    estimatedReady: '2024-01-15T10:45:00',
    address: null,
  },
  {
    id: 'ORD-2024-001243',
    customer: { name: 'Carla Mendes', phone: '(11) 95555-7890', loyaltyTier: 'gold' },
    items: [
      { name: 'Frappé de Café', qty: 2, price: 18.00, notes: 'Menos doce' },
      { name: 'Cookie', qty: 2, price: 9.00, notes: '' },
    ],
    subtotal: 54.00,
    discount: 5.40,
    total: 48.60,
    paymentMethod: 'card',
    status: 'preparing',
    type: 'local',
    createdAt: '2024-01-15T10:20:00',
    estimatedReady: '2024-01-15T10:30:00',
    address: null,
  },
]

const statusConfig = {
  pending: { label: 'Pendente', color: 'bg-amber-100 text-amber-700', icon: Clock, next: 'preparing' },
  preparing: { label: 'Preparando', color: 'bg-blue-100 text-blue-700', icon: Coffee, next: 'ready' },
  ready: { label: 'Pronto', color: 'bg-verde-100 text-verde-700', icon: CheckCircle, next: 'delivered' },
  delivered: { label: 'Entregue', color: 'bg-marrom-100 text-marrom-700', icon: Package, next: null },
  cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-700', icon: XCircle, next: null },
}

const typeConfig = {
  local: { label: 'Consumo Local', icon: Coffee, color: 'terracota' },
  takeaway: { label: 'Para Levar', icon: Package, color: 'amarelo' },
  delivery: { label: 'Delivery', icon: Truck, color: 'azul' },
}

const paymentLabels = {
  pix: 'PIX',
  card: 'Cartão',
  cash: 'Dinheiro',
  loyalty: 'Pontos Fidelidade',
}

export default function Balcao() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('active') // active, all, completed
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  const filteredOrders = useMemo(() => {
    let orders = [...mockOrders]

    if (search) {
      orders = orders.filter(
        (o) =>
          o.id.toLowerCase().includes(search.toLowerCase()) ||
          o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
          o.customer.phone.includes(search)
      )
    }

    if (statusFilter === 'active') {
      orders = orders.filter((o) => !['delivered', 'cancelled'].includes(o.status))
    } else if (statusFilter === 'completed') {
      orders = orders.filter((o) => ['delivered', 'cancelled'].includes(o.status))
    }

    if (typeFilter !== 'all') {
      orders = orders.filter((o) => o.type === typeFilter)
    }

    // Sort: pending/preparing first, then by time
    return orders.sort((a, b) => {
      const statusOrder = { pending: 0, preparing: 1, ready: 2, delivered: 3, cancelled: 4 }
      const aOrder = statusOrder[a.status] || 99
      const bOrder = statusOrder[b.status] || 99
      if (aOrder !== bOrder) return aOrder - bOrder
      return new Date(a.createdAt) - new Date(b.createdAt)
    })
  }, [search, statusFilter, typeFilter])

  const handleStatusChange = (order, newStatus) => {
    console.log('Mudar status:', order.id, '->', newStatus)
    // Em produção: await api.updateOrderStatus(order.id, newStatus)
  }

  const getNextStatus = (currentStatus) => {
    return statusConfig[currentStatus]?.next
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  }

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Balcão de Pedidos</h1>
          <p className="page-subtitle">Gerencie pedidos em tempo real</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-marrom-600">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="w-4 h-4 rounded border-marrom-300 text-terracota-500 focus:ring-terracota-500"
            />
            Atualização automática
          </label>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <StatBox
          title="Pendentes"
          value={mockOrders.filter((o) => o.status === 'pending').length}
          icon={Clock}
          color="amarelo"
        />
        <StatBox
          title="Preparando"
          value={mockOrders.filter((o) => o.status === 'preparing').length}
          icon={Coffee}
          color="azul"
        />
        <StatBox
          title="Prontos"
          value={mockOrders.filter((o) => o.status === 'ready').length}
          icon={CheckCircle}
          color="verde"
        />
        <StatBox
          title="Entregues Hoje"
          value={mockOrders.filter((o) => o.status === 'delivered').length}
          icon={Package}
          color="terracota"
        />
        <StatBox
          title="Faturamento"
          value={formatCurrency(mockOrders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0))}
          icon={Coffee}
          color="marrom"
        />
      </div>

      {/* Toolbar */}
      <div className="card-admin p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400 search-icon" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nº do pedido, cliente ou telefone..."
              className="input-field input-field-search"
              aria-label="Buscar pedidos"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por status"
            >
              <option value="active">Em andamento</option>
              <option value="all">Todos</option>
              <option value="completed">Finalizados</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por tipo"
            >
              <option value="all">Todos os tipos</option>
              <option value="local">Consumo Local</option>
              <option value="takeaway">Para Levar</option>
              <option value="delivery">Delivery</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="card-admin">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <Coffee className="h-12 w-12 text-marrom-300 mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-display text-lg font-medium text-marrom-900 mb-2">Nenhum pedido encontrado</h3>
            <p className="text-marrom-500">Os pedidos aparecerão aqui conforme forem feitos</p>
          </div>
        ) : (
          <div className="divide-y divide-marrom-100">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                statusConfig={statusConfig}
                typeConfig={typeConfig}
                paymentLabels={paymentLabels}
                formatTime={formatTime}
                formatCurrency={formatCurrency}
                getNextStatus={getNextStatus}
                onStatusChange={handleStatusChange}
                onView={() => setSelectedOrder(order)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
          statusConfig={statusConfig}
          typeConfig={typeConfig}
          paymentLabels={paymentLabels}
          formatTime={formatTime}
          formatCurrency={formatCurrency}
        />
      )}
    </div>
  )
}

function StatBox({ title, value, icon: Icon, color }) {
  const colorMap = {
    terracota: 'bg-terracota-100 text-terracota-600',
    verde: 'bg-verde-100 text-verde-600',
    azul: 'bg-blue-100 text-blue-600',
    amarelo: 'bg-amber-100 text-amber-600',
    marrom: 'bg-marrom-100 text-marrom-600',
  }

  return (
    <div className="card-admin p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-marrom-500">{title}</p>
          <p className="text-2xl font-bold text-marrom-900 mt-1">{value}</p>
        </div>
        <div className={clsx('flex h-10 w-10 items-center justify-center rounded-xl', colorMap[color] || colorMap.terracota)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function OrderCard({ order, statusConfig, typeConfig, paymentLabels, formatTime, formatCurrency, getNextStatus, onStatusChange, onView }) {
  const status = statusConfig[order.status]
  const type = typeConfig[order.type]
  const TypeIcon = type.icon
  const StatusIcon = status.icon
  const nextStatus = getNextStatus(order.status)
  const nextStatusConfig = nextStatus ? statusConfig[nextStatus] : null

  return (
    <div className="p-4 hover:bg-marrom-50/50 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Order Header */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-medium text-terracota-600">{order.id}</span>
          <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium', status.color)}>
            <StatusIcon className="h-3 w-3 inline mr-1" aria-hidden="true" />
            {status.label}
          </span>
          <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium bg-marrom-100 text-marrom-700')}>
            <TypeIcon className="h-3 w-3 inline mr-1" aria-hidden="true" />
            {type.label}
          </span>
        </div>

        {/* Time */}
        <div className="flex items-center gap-4 text-sm text-marrom-500">
          <span>Criado: {formatTime(order.createdAt)}</span>
          {order.estimatedReady && (
            <span>Previsão: {formatTime(order.estimatedReady)}</span>
          )}
        </div>
      </div>

      {/* Customer Info */}
      <div className="mt-3 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1 text-marrom-700">
          <User className="h-4 w-4 text-marrom-400" aria-hidden="true" />
          <span className="font-medium text-marrom-900">{order.customer.name}</span>
        </div>
        <div className="flex items-center gap-1 text-marrom-500">
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{order.customer.phone}</span>
        </div>
        {order.type === 'delivery' && order.address && (
          <div className="flex items-center gap-1 text-marrom-500 flex-1 truncate">
            <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{order.address}</span>
          </div>
        )}
        <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium', order.customer.loyaltyTier === 'platinum' ? 'bg-purple-100 text-purple-700' : order.customer.loyaltyTier === 'gold' ? 'bg-yellow-100 text-yellow-700' : order.customer.loyaltyTier === 'silver' ? 'bg-gray-100 text-gray-700' : 'bg-amber-100 text-amber-700')}>
          {order.customer.loyaltyTier}
        </span>
      </div>

      {/* Items Preview */}
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        {order.items.slice(0, 3).map((item, idx) => (
          <span key={idx} className="text-sm text-marrom-600 bg-marrom-50 px-2 py-1 rounded">
            {item.qty}x {item.name}
          </span>
        ))}
        {order.items.length > 3 && (
          <span className="text-sm text-marrom-500">+{order.items.length - 3} itens</span>
        )}
      </div>

      {/* Total & Actions */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-marrom-100">
        <div className="flex items-center gap-4">
          <span className="text-lg font-bold text-marrom-900">{formatCurrency(order.total)}</span>
          <span className="text-xs text-marrom-500">Pagamento: {paymentLabels[order.paymentMethod]}</span>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={onView} className="btn-ghost text-sm" aria-label="Ver detalhes do pedido">
            <Eye className="h-4 w-4 mr-1" aria-hidden="true" />
            Ver
          </button>

          {nextStatus && (
            <button
              onClick={() => onStatusChange(order, nextStatus)}
              className="btn-primary text-sm"
              aria-label={`Marcar como ${nextStatusConfig.label}`}
            >
              {nextStatusConfig.icon && <nextStatusConfig.icon className="h-4 w-4 mr-1" aria-hidden="true" />}
              {nextStatusConfig.label}
            </button>
          )}

          {order.status === 'ready' && order.type !== 'delivery' && (
            <button
              onClick={() => onStatusChange(order, 'delivered')}
              className="btn-secondary text-sm"
              aria-label="Marcar como entregue/retirado"
            >
              <Package className="h-4 w-4 mr-1" aria-hidden="true" />
              Entregar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}