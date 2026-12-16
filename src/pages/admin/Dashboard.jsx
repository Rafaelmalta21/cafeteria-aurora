import { useState, useEffect } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingBag,
  Gift,
  Coffee,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  RefreshCw,
  TrendingUp as TrendingUpIcon,
} from 'lucide-react'
import { clsx } from 'clsx'
import StatCard from '../../components/admin/StatCard'
import RecentActivity from '../../components/admin/RecentActivity'
import TopProducts from '../../components/admin/TopProducts'
import ChartArea from '../../components/admin/ChartArea'
import ChartBar from '../../components/admin/ChartBar'
import { StatCardSkeleton, ChartSkeleton, TopProductsSkeleton, RecentActivitySkeleton } from '../../components/admin/Skeleton'

// Mock data para o dashboard - Dados realistas de uma cafeteria brasileira
const mockStats = [
  {
    id: 'vendas',
    title: 'Vendas Hoje',
    value: 'R$ 3.247,80',
    change: '+12.5%',
    changeType: 'increase',
    icon: ShoppingBag,
    color: 'terracota',
    // Dados por hora (6h às 22h) - pico manhã e tarde
    trend: [12, 28, 65, 89, 72, 45, 38, 52, 68, 85, 78, 92, 88, 75, 62, 48, 35],
  },
  {
    id: 'pedidos',
    title: 'Pedidos Hoje',
    value: '156',
    change: '+8.2%',
    changeType: 'increase',
    icon: Coffee,
    color: 'verde',
    trend: [3, 8, 15, 22, 18, 12, 9, 14, 19, 24, 21, 28, 25, 22, 18, 14, 9],
  },
  {
    id: 'clientes',
    title: 'Clientes Ativos',
    value: '1.247',
    change: '+3.1%',
    changeType: 'increase',
    icon: Users,
    color: 'azul',
    trend: [1100, 1120, 1150, 1180, 1200, 1215, 1228, 1247],
  },
  {
    id: 'fidelidade',
    title: 'Resgates Hoje',
    value: '28',
    change: '+16.7%',
    changeType: 'increase',
    icon: Gift,
    color: 'amarelo',
    trend: [18, 22, 25, 28, 24, 26, 28],
  },
]

const mockRecentActivity = [
  { id: 1, type: 'venda', description: 'Venda realizada - Pedido #1247', value: 'R$ 42,50', time: '2 min atrás', status: 'success' },
  { id: 2, type: 'cliente', description: 'Novo cliente cadastrado', value: 'Maria Silva', time: '15 min atrás', status: 'info' },
  { id: 3, type: 'fidelidade', description: 'Resgate de recompensa', value: 'Café Grátis - 100 pts', time: '32 min atrás', status: 'warning' },
  { id: 4, type: 'venda', description: 'Venda realizada - Pedido #1246', value: 'R$ 28,00', time: '1 hora atrás', status: 'success' },
  { id: 5, type: 'estoque', description: 'Alerta de estoque baixo', value: 'Grãos Premium (12 un)', time: '2 horas atrás', status: 'danger' },
  { id: 6, type: 'cliente', description: 'Aniversariante do dia', value: 'João Santos - 10% off', time: '3 horas atrás', status: 'info' },
  { id: 7, type: 'venda', description: 'Venda delivery - Pedido #1245', value: 'R$ 67,90', time: '4 horas atrás', status: 'success' },
  { id: 8, type: 'fidelidade', description: 'Cliente atingiu tier Ouro', value: 'Ana Costa - 300 pts', time: '5 horas atrás', status: 'info' },
]

const mockTopProducts = [
  { id: 1, name: 'Espresso', category: 'Cafés', sold: 94, revenue: 'R$ 940,00', trend: 'up' },
  { id: 2, name: 'Cappuccino', category: 'Cafés', sold: 72, revenue: 'R$ 864,00', trend: 'up' },
  { id: 3, name: 'Pão de Queijo', category: 'Salgados', sold: 58, revenue: 'R$ 464,00', trend: 'stable' },
  { id: 4, name: 'Latte', category: 'Cafés', sold: 47, revenue: 'R$ 564,00', trend: 'down' },
  { id: 5, name: 'Croissant Manteiga', category: 'Doces', sold: 41, revenue: 'R$ 492,00', trend: 'up' },
  { id: 6, name: 'Mocha', category: 'Cafés', sold: 33, revenue: 'R$ 462,00', trend: 'stable' },
  { id: 7, name: 'Pão de Queijo Recheado', category: 'Salgados', sold: 28, revenue: 'R$ 336,00', trend: 'up' },
  { id: 8, name: 'Brownie', category: 'Doces', sold: 22, revenue: 'R$ 330,00', trend: 'stable' },
]

// Dados para gráfico de vendas por hora (match com mockStats[0].trend)
const hourlySalesData = [
  { hour: '06h', sales: 12 },
  { hour: '07h', sales: 28 },
  { hour: '08h', sales: 65 },
  { hour: '09h', sales: 89 },
  { hour: '10h', sales: 72 },
  { hour: '11h', sales: 45 },
  { hour: '12h', sales: 38 },
  { hour: '13h', sales: 52 },
  { hour: '14h', sales: 68 },
  { hour: '15h', sales: 85 },
  { hour: '16h', sales: 78 },
  { hour: '17h', sales: 92 },
  { hour: '18h', sales: 88 },
  { hour: '19h', sales: 75 },
  { hour: '20h', sales: 62 },
  { hour: '21h', sales: 48 },
  { hour: '22h', sales: 35 },
]

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today')
  const [stats] = useState(mockStats)
  const [recentActivity] = useState(mockRecentActivity)
  const [topProducts] = useState(mockTopProducts)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // Simular atualização automática a cada 30s (demo)
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date())
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const periods = [
    { value: 'today', label: 'Hoje' },
    { value: 'week', label: 'Últimos 7 dias' },
    { value: 'month', label: 'Últimos 30 dias' },
    { value: 'year', label: 'Últimos 12 meses' },
  ]

  const formatTime = (date) => date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="page-header flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Visão geral do desempenho da cafeteria</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="input-field w-auto px-3 py-2 text-sm"
            aria-label="Período do relatório"
          >
            {periods.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setLastUpdated(new Date())}
            className="btn-ghost p-2 h-9 w-9"
            aria-label="Atualizar dados"
            title="Atualizar agora"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="hidden sm:block text-xs text-marrom-400 flex items-center gap-1">
            <TrendingUpIcon className="h-3 w-3 text-verde-500" aria-hidden="true" />
            Atualizado {formatTime(lastUpdated)}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendas Chart */}
        <div className="card-admin">
          <div className="p-6 border-b border-marrom-100">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-medium text-marrom-900">Vendas por Hora</h2>
              <span className="text-xs text-marrom-500 bg-marrom-50 px-2 py-1 rounded-full">Ao vivo</span>
            </div>
          </div>
          <div className="p-6 h-72">
            <ChartBar
              data={hourlySalesData}
              color="terracota"
              height={200}
              showValues={true}
            />
          </div>
        </div>

        {/* Categorias Chart */}
        <div className="card-admin">
          <div className="p-6 border-b border-marrom-100">
            <h2 className="font-display text-lg font-medium text-marrom-900">Vendas por Categoria</h2>
          </div>
          <div className="p-6 h-72">
            <CategoryChart />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <RecentActivity activities={recentActivity} />

        {/* Top Products */}
        <TopProducts products={topProducts} />
      </div>
    </div>
  )
}

// Componente simples de gráfico de categorias
function CategoryChart() {
  const categories = [
    { name: 'Cafés', value: 45, color: 'terracota' },
    { name: 'Doces', value: 25, color: 'amarelo' },
    { name: 'Salgados', value: 18, color: 'verde' },
    { name: 'Bebidas Geladas', value: 12, color: 'azul' },
  ]

  const total = categories.reduce((sum, cat) => sum + cat.value, 0)

  return (
    <div className="space-y-4">
      {categories.map((cat) => (
        <div key={cat.name} className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-marrom-900">{cat.name}</span>
            <span className="text-marrom-500">{cat.value}%</span>
          </div>
          <div className="h-2 bg-marrom-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${cat.value}%`,
                backgroundColor: `var(--color-${cat.color}-500)`,
              }}
            />
          </div>
        </div>
      ))}
      <div className="pt-4 border-t border-marrom-100 flex items-center justify-between text-sm">
        <span className="text-marrom-500">Total de vendas</span>
        <span className="font-medium text-marrom-900">{total}%</span>
      </div>
    </div>
  )
}