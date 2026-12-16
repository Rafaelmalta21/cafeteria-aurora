import { useState, useMemo } from 'react'
import { Search, Filter, Plus, MoreHorizontal, Edit, Trash2, Eye, Copy, Tag, Coffee, Gift, Clock, CheckCircle, XCircle } from 'lucide-react'
import { clsx } from 'clsx'
import RewardModal from '../../components/admin/RewardModal'
import ConfirmDialog from '../../components/admin/ConfirmDialog'

// Mock data
const mockRewards = [
  {
    id: 1,
    name: 'Café Grátis',
    description: 'Qualquer café do cardápio (até R$ 15)',
    type: 'product',
    pointsCost: 100,
    value: 15,
    category: 'cafe',
    image: null,
    active: true,
    maxRedemptionsPerDay: 1,
    totalRedemptions: 245,
    createdAt: '2023-06-15',
    expiresAt: null,
  },
  {
    id: 2,
    name: 'Desconto 10%',
    description: '10% de desconto no total do pedido',
    type: 'discount_percent',
    pointsCost: 50,
    value: 10,
    category: 'desconto',
    image: null,
    active: true,
    maxRedemptionsPerDay: 2,
    totalRedemptions: 189,
    createdAt: '2023-06-15',
    expiresAt: null,
  },
  {
    id: 3,
    name: 'R$ 10 de Crédito',
    description: 'Crédito de R$ 10 para usar em qualquer compra',
    type: 'credit',
    pointsCost: 200,
    value: 10,
    category: 'credito',
    image: null,
    active: true,
    maxRedemptionsPerDay: 1,
    totalRedemptions: 67,
    createdAt: '2023-08-20',
    expiresAt: null,
  },
  {
    id: 4,
    name: 'Croissant Grátis',
    description: 'Qualquer croissant do cardápio',
    type: 'product',
    pointsCost: 80,
    value: 12,
    category: 'doce',
    image: null,
    active: false,
    maxRedemptionsPerDay: 1,
    totalRedemptions: 134,
    createdAt: '2023-07-10',
    expiresAt: '2023-12-31',
  },
  {
    id: 5,
    name: 'Bebida Gelada Grátis',
    description: 'Qualquer bebida gelada (frappé, cold brew, chá gelado)',
    type: 'product',
    pointsCost: 120,
    value: 18,
    category: 'bebida_gelada',
    image: null,
    active: true,
    maxRedemptionsPerDay: 1,
    totalRedemptions: 98,
    createdAt: '2023-09-01',
    expiresAt: null,
  },
  {
    id: 6,
    name: 'Desconto R$ 5',
    description: 'R$ 5 de desconto em pedidos acima de R$ 30',
    type: 'discount_fixed',
    pointsCost: 75,
    value: 5,
    category: 'desconto',
    image: null,
    active: true,
    maxRedemptionsPerDay: 1,
    totalRedemptions: 156,
    createdAt: '2023-10-15',
    expiresAt: null,
  },
]

const categories = [
  { value: 'all', label: 'Todas' },
  { value: 'cafe', label: 'Cafés' },
  { value: 'doce', label: 'Doces' },
  { value: 'salgado', label: 'Salgados' },
  { value: 'bebida_gelada', label: 'Bebidas Geladas' },
  { value: 'desconto', label: 'Descontos' },
  { value: 'credito', label: 'Créditos' },
]

const typeLabels = {
  product: 'Produto Grátis',
  discount_percent: 'Desconto %',
  discount_fixed: 'Desconto R$',
  credit: 'Crédito',
}

const typeIcons = {
  product: Coffee,
  discount_percent: Tag,
  discount_fixed: Tag,
  credit: Gift,
}

export default function Recompensas() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingReward, setEditingReward] = useState(null)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, reward: null })

  const filteredRewards = useMemo(() => {
    return mockRewards
      .filter((reward) => {
        const matchesSearch =
          reward.name.toLowerCase().includes(search.toLowerCase()) ||
          reward.description.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = categoryFilter === 'all' || reward.category === categoryFilter
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'active' && reward.active) ||
          (statusFilter === 'inactive' && !reward.active)
        return matchesSearch && matchesCategory && matchesStatus
      })
      .sort((a, b) => a.pointsCost - b.pointsCost)
  }, [search, categoryFilter, statusFilter])

  const handleOpenModal = (reward = null) => {
    setEditingReward(reward)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setEditingReward(null)
  }

  const handleDelete = (reward) => {
    setDeleteDialog({ open: true, reward })
  }

  const confirmDelete = () => {
    if (deleteDialog.reward) {
      console.log('Deletar recompensa:', deleteDialog.reward.id)
    }
    setDeleteDialog({ open: false, reward: null })
  }

  const toggleStatus = (reward) => {
    console.log('Toggle status:', reward.id, !reward.active)
  }

  const duplicateReward = (reward) => {
    console.log('Duplicar recompensa:', reward.id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Recompensas</h1>
          <p className="page-subtitle">Gerencie o programa de fidelidade e recompensas</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nova Recompensa
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatSummary
          title="Total de Recompensas"
          value={mockRewards.length}
          icon={Gift}
          color="terracota"
        />
        <StatSummary
          title="Ativas"
          value={mockRewards.filter((r) => r.active).length}
          icon={CheckCircle}
          color="verde"
        />
        <StatSummary
          title="Inativas"
          value={mockRewards.filter((r) => !r.active).length}
          icon={XCircle}
          color="marrom"
        />
        <StatSummary
          title="Total de Resgates"
          value={mockRewards.reduce((sum, r) => sum + r.totalRedemptions, 0).toLocaleString()}
          icon={Clock}
          color="azul"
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
              placeholder="Buscar recompensa..."
              className="input-field input-field-search"
              aria-label="Buscar recompensas"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por categoria"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por status"
            >
              <option value="all">Todos</option>
              <option value="active">Ativas</option>
              <option value="inactive">Inativas</option>
            </select>
          </div>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="card-admin">
        <div className="p-4 border-b border-marrom-100">
          <p className="text-sm text-marrom-500">
            {filteredRewards.length} recompensa{filteredRewards.length !== 1 ? 's' : ''} encontrada{filteredRewards.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredRewards.length === 0 ? (
          <div className="p-12 text-center">
            <Gift className="h-12 w-12 text-marrom-300 mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-display text-lg font-medium text-marrom-900 mb-2">Nenhuma recompensa encontrada</h3>
            <p className="text-marrom-500 mb-4">Comece criando sua primeira recompensa para o programa de fidelidade</p>
            <button onClick={() => handleOpenModal()} className="btn-primary">
              <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
              Criar Recompensa
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filteredRewards.map((reward) => (
              <RewardCard
                key={reward.id}
                reward={reward}
                onEdit={() => handleOpenModal(reward)}
                onDelete={() => handleDelete(reward)}
                onToggleStatus={() => toggleStatus(reward)}
                onDuplicate={() => duplicateReward(reward)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <RewardModal
        open={modalOpen}
        onClose={handleCloseModal}
        reward={editingReward}
        onSave={(data) => {
          console.log('Salvar recompensa:', data)
          handleCloseModal()
        }}
      />

      <ConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, reward: null })}
        onConfirm={confirmDelete}
        title="Excluir recompensa"
        message={`Tem certeza que deseja excluir "${deleteDialog.reward?.name}"? Esta ação não pode ser desfeita.`}
        confirmText="Excluir"
        variant="danger"
      />
    </div>
  )
}

function StatSummary({ title, value, icon: Icon, color }) {
  const colorMap = {
    terracota: 'bg-terracota-100 text-terracota-600',
    verde: 'bg-verde-100 text-verde-600',
    marrom: 'bg-marrom-100 text-marrom-600',
    azul: 'bg-blue-100 text-blue-600',
  }

  return (
    <div className="card-admin p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-marrom-500">{title}</p>
          <p className="text-2xl font-bold text-marrom-900 mt-1">{value}</p>
        </div>
        <div className={clsx('flex h-12 w-12 items-center justify-center rounded-xl', colorMap[color] || colorMap.terracota)}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function RewardCard({ reward, onEdit, onDelete, onToggleStatus, onDuplicate }) {
  const TypeIcon = typeIcons[reward.type] || Gift
  const isExpired = reward.expiresAt && new Date(reward.expiresAt) < new Date()

  return (
    <div className={clsx('card-admin p-4 transition-all', !reward.active && 'opacity-60 bg-marrom-50')}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className={clsx('flex h-12 w-12 items-center justify-center rounded-xl', reward.active ? 'bg-terracota-100 text-terracota-600' : 'bg-marrom-100 text-marrom-400')}>
          <TypeIcon className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onEdit} className="btn-ghost p-1.5 h-8 w-8" aria-label="Editar">
            <Edit className="h-4 w-4" aria-hidden="true" />
          </button>
          <button onClick={onToggleStatus} className={clsx('btn-ghost p-1.5 h-8 w-8', reward.active ? 'text-verde-600 hover:bg-verde-50' : 'text-marrom-400 hover:bg-marrom-100')} aria-label={reward.active ? 'Desativar' : 'Ativar'}>
            {reward.active ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="mb-3">
        <h3 className="font-medium text-marrom-900 truncate">{reward.name}</h3>
        <p className="text-sm text-marrom-500 mt-1 line-clamp-2">{reward.description}</p>
      </div>

      <div className="flex items-center gap-3 mb-3 pt-3 border-t border-marrom-100">
        <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-terracota-50 text-terracota-700 text-sm font-medium">
          <span className="text-lg">{reward.pointsCost}</span> pts
        </span>
        <span className="text-sm text-marrom-500">{typeLabels[reward.type]}</span>
      </div>

      <div className="flex items-center justify-between text-xs text-marrom-400">
        <span>Resgates: {reward.totalRedemptions}</span>
        {isExpired && (
          <span className="text-red-500">Expirada</span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 pt-3 border-t border-marrom-100">
        <button onClick={onDuplicate} className="btn-ghost text-xs flex-1" aria-label="Duplicar">
          <Copy className="h-3 w-3 mr-1" aria-hidden="true" />
          Duplicar
        </button>
        <button onClick={onDelete} className="btn-ghost text-xs text-red-600 hover:bg-red-50 flex-1" aria-label="Excluir">
          <Trash2 className="h-3 w-3 mr-1" aria-hidden="true" />
          Excluir
        </button>
      </div>
    </div>
  )
}