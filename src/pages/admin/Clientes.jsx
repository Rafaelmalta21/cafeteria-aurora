import { useState, useMemo } from 'react'
import { Search, Filter, Plus, MoreHorizontal, Edit, Trash2, Mail, Phone, MapPin, Star, Award } from 'lucide-react'
import { clsx } from 'clsx'
import ClientModal from '../../components/admin/ClientModal'
import ConfirmDialog from '../../components/admin/ConfirmDialog'

// Mock data
const mockClients = [
  {
    id: 1,
    name: 'Maria Silva',
    email: 'maria@email.com',
    phone: '(11) 99999-1234',
    birthDate: '1990-05-15',
    address: 'Rua das Flores, 123 - Centro',
    points: 240,
    tier: 'gold',
    totalSpent: 1250.00,
    visits: 45,
    lastVisit: '2024-01-15',
    status: 'active',
    favoriteProduct: 'Cappuccino',
  },
  {
    id: 2,
    name: 'João Santos',
    email: 'joao@email.com',
    phone: '(11) 98888-5678',
    birthDate: '1985-11-22',
    address: 'Av. Paulista, 1000 - Bela Vista',
    points: 85,
    tier: 'silver',
    totalSpent: 420.50,
    visits: 18,
    lastVisit: '2024-01-14',
    status: 'active',
    favoriteProduct: 'Espresso',
  },
  {
    id: 3,
    name: 'Ana Costa',
    email: 'ana@email.com',
    phone: '(11) 97777-9012',
    birthDate: '1992-03-08',
    address: 'Rua Augusta, 500 - Consolação',
    points: 520,
    tier: 'platinum',
    totalSpent: 3200.00,
    visits: 120,
    lastVisit: '2024-01-15',
    status: 'active',
    favoriteProduct: 'Latte',
  },
  {
    id: 4,
    name: 'Pedro Oliveira',
    email: 'pedro@email.com',
    phone: '(11) 96666-3456',
    birthDate: '1988-07-30',
    address: 'Rua Oscar Freire, 200 - Jardins',
    points: 15,
    tier: 'bronze',
    totalSpent: 89.90,
    visits: 4,
    lastVisit: '2023-12-20',
    status: 'inactive',
    favoriteProduct: 'Pão de Queijo',
  },
  {
    id: 5,
    name: 'Carla Mendes',
    email: 'carla@email.com',
    phone: '(11) 95555-7890',
    birthDate: '1995-09-12',
    address: 'Al. Santos, 800 - Jardim Paulista',
    points: 380,
    tier: 'gold',
    totalSpent: 1890.00,
    visits: 67,
    lastVisit: '2024-01-13',
    status: 'active',
    favoriteProduct: 'Mocha',
  },
]

const tiers = [
  { value: 'bronze', label: 'Bronze', color: 'amber', minPoints: 0 },
  { value: 'silver', label: 'Prata', color: 'gray', minPoints: 100 },
  { value: 'gold', label: 'Ouro', color: 'yellow', minPoints: 300 },
  { value: 'platinum', label: 'Platina', color: 'purple', minPoints: 500 },
]

export default function Clientes() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [tierFilter, setTierFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [selectedClients, setSelectedClients] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingClient, setEditingClient] = useState(null)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, client: null })

  const filteredClients = useMemo(() => {
    return mockClients
      .filter((client) => {
        const matchesSearch =
          client.name.toLowerCase().includes(search.toLowerCase()) ||
          client.email.toLowerCase().includes(search.toLowerCase()) ||
          client.phone.includes(search)
        const matchesStatus = statusFilter === 'all' || client.status === statusFilter
        const matchesTier = tierFilter === 'all' || client.tier === tierFilter
        return matchesSearch && matchesStatus && matchesTier
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name)
        if (sortBy === 'points') return b.points - a.points
        if (sortBy === 'spent') return b.totalSpent - a.totalSpent
        if (sortBy === 'visits') return b.visits - a.visits
        if (sortBy === 'lastVisit') return new Date(b.lastVisit) - new Date(a.lastVisit)
        return 0
      })
  }, [search, statusFilter, tierFilter, sortBy])

  const handleOpenModal = (client = null) => {
    setEditingClient(client)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setEditingClient(null)
  }

  const handleDelete = (client) => {
    setDeleteDialog({ open: true, client })
  }

  const confirmDelete = () => {
    if (deleteDialog.client) {
      // Em produção: await api.deleteClient(deleteDialog.client.id)
      console.log('Deletar cliente:', deleteDialog.client.id)
    }
    setDeleteDialog({ open: false, client: null })
  }

  const toggleSelect = (id) => {
    setSelectedClients((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedClients.length === filteredClients.length) {
      setSelectedClients([])
    } else {
      setSelectedClients(filteredClients.map((c) => c.id))
    }
  }

  const tierConfig = {
    bronze: { label: 'Bronze', color: 'bg-amber-100 text-amber-700', icon: Award },
    silver: { label: 'Prata', color: 'bg-gray-100 text-gray-700', icon: Award },
    gold: { label: 'Ouro', color: 'bg-yellow-100 text-yellow-700', icon: Star },
    platinum: { label: 'Platina', color: 'bg-purple-100 text-purple-700', icon: Star },
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="page-title">Clientes</h1>
            <p className="page-subtitle">Gerencie sua base de clientes e programa de fidelidade</p>
          </div>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Novo Cliente
        </button>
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
              placeholder="Buscar por nome, e-mail ou telefone..."
              className="input-field input-field-search"
              aria-label="Buscar clientes"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por status"
            >
              <option value="all">Todos os status</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </select>

            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="input-field w-auto"
              aria-label="Filtrar por nível"
            >
              <option value="all">Todos os níveis</option>
              {tiers.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-auto"
              aria-label="Ordenar por"
            >
              <option value="name">Nome (A-Z)</option>
              <option value="points">Pontos (Maior)</option>
              <option value="spent">Gasto total (Maior)</option>
              <option value="visits">Visitas (Maior)</option>
              <option value="lastVisit">Última visita (Recente)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card-admin">
        <div className="table-container">
          <table className="table-admin">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedClients.length === filteredClients.length && filteredClients.length > 0}
                    indeterminate={selectedClients.length > 0 && selectedClients.length < filteredClients.length}
                    onChange={selectAll}
                    className="w-4 h-4 rounded border-marrom-300 text-terracota-500 focus:ring-terracota-500"
                    aria-label="Selecionar todos"
                  />
                </th>
                <th>Cliente</th>
                <th className="hidden md:table-cell">Contato</th>
                <th className="hidden lg:table-cell">Nível</th>
                <th className="text-right">Pontos</th>
                <th className="hidden lg:table-cell text-right">Total Gasto</th>
                <th className="hidden md:table-cell text-right">Visitas</th>
                <th className="text-right">Última Visita</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-marrom-500">
                    Nenhum cliente encontrado
                  </td>
                </tr>
              ) : (
                filteredClients.map((client) => {
                  const tier = tierConfig[client.tier]
                  const TierIcon = tier.icon
                  const isSelected = selectedClients.includes(client.id)

                  return (
                    <tr
                      key={client.id}
                      className={clsx(isSelected && 'bg-terracota-50/50')}
                    >
                      <td>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(client.id)}
                          className="w-4 h-4 rounded border-marrom-300 text-terracota-500 focus:ring-terracota-500"
                          aria-label={`Selecionar ${client.name}`}
                        />
                      </td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-terracota-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-terracota-700">
                              {client.name.split(' ').map((n) => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-marrom-900">{client.name}</p>
                            <p className="text-xs text-marrom-500">
                              {client.favoriteProduct} • {client.address.split(',')[0]}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-1 text-marrom-600">
                            <Mail className="h-3 w-3 text-marrom-400" aria-hidden="true" />
                            <span className="truncate max-w-xs">{client.email}</span>
                          </div>
                          <div className="flex items-center gap-1 text-marrom-600">
                            <Phone className="h-3 w-3 text-marrom-400" aria-hidden="true" />
                            <span>{client.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className={clsx('inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium', tier.color)}>
                          <TierIcon className="h-3 w-3" aria-hidden="true" />
                          {tier.label}
                        </span>
                      </td>
                      <td className="text-right font-medium text-marrom-900">
                        {client.points.toLocaleString()}
                      </td>
                      <td className="hidden lg:table-cell text-right text-sm text-marrom-700">
                        R$ {client.totalSpent.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="hidden md:table-cell text-right text-sm text-marrom-600">
                        {client.visits}
                      </td>
                      <td className="text-right">
                        <span className={clsx('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs', client.status === 'active' ? 'bg-verde-100 text-verde-700' : 'bg-marrom-100 text-marrom-700')}>
                          {client.status === 'active' ? (
                            <>
                              <span className="h-1.5 w-1.5 rounded-full bg-verde-500" aria-hidden="true" />
                              {new Date(client.lastVisit).toLocaleDateString('pt-BR')}
                            </>
                          ) : (
                            `Inativo desde ${new Date(client.lastVisit).toLocaleDateString('pt-BR')}`
                          )}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center justify-end">
                          <div className="relative">
                            <button
                              onClick={() => handleOpenModal(client)}
                              className="btn-ghost p-2 h-8 w-8"
                              aria-label={`Editar ${client.name}`}
                            >
                              <Edit className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-marrom-100 flex items-center justify-between">
          <p className="text-sm text-marrom-500">
            Mostrando {filteredClients.length} de {mockClients.length} clientes
          </p>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" disabled>Anterior</button>
            <button className="btn-primary text-sm" disabled>Próximo</button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ClientModal
        open={modalOpen}
        onClose={handleCloseModal}
        client={editingClient}
        onSave={(data) => {
          console.log('Salvar cliente:', data)
          handleCloseModal()
        }}
      />

      <ConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, client: null })}
        onConfirm={confirmDelete}
        title="Excluir cliente"
        message={`Tem certeza que deseja excluir "${deleteDialog.client?.name}"? Esta ação não pode ser desfeita.`}
        confirmText="Excluir"
        variant="danger"
      />
    </div>
  )
}