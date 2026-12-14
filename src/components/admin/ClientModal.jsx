import { useEffect, useState } from 'react'
import { X, User, Mail, Phone, Calendar, MapPin, Star, Award, Loader2 } from 'lucide-react'
import { clsx } from 'clsx'

const tiers = [
  { value: 'bronze', label: 'Bronze', minPoints: 0 },
  { value: 'silver', label: 'Prata', minPoints: 100 },
  { value: 'gold', label: 'Ouro', minPoints: 300 },
  { value: 'platinum', label: 'Platina', minPoints: 500 },
]

export default function ClientModal({ open, onClose, client, onSave }) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    points: 0,
    tier: 'bronze',
    status: 'active',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      if (client) {
        setFormData({
          name: client.name,
          email: client.email,
          phone: client.phone,
          birthDate: client.birthDate,
          address: client.address,
          points: client.points,
          tier: client.tier,
          status: client.status,
        })
      } else {
        setFormData({
          name: '',
          email: '',
          phone: '',
          birthDate: '',
          address: '',
          points: 0,
          tier: 'bronze',
          status: 'active',
        })
      }
      setErrors({})
    }
  }, [open, client])

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório'
    if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido'
    if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)

    onSave({
      ...formData,
      id: client?.id || Date.now(),
      totalSpent: client?.totalSpent || 0,
      visits: client?.visits || 0,
      lastVisit: client?.lastVisit || new Date().toISOString().split('T')[0],
      favoriteProduct: client?.favoriteProduct || '',
    })
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-marrom-100">
            <h2 id="modal-title" className="font-display text-lg font-medium text-marrom-900">
              {client ? 'Editar Cliente' : 'Novo Cliente'}
            </h2>
            <button
              onClick={onClose}
              className="btn-ghost p-2 h-8 w-8"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="md:col-span-2">
                <label htmlFor="name" className="label-field">
                  Nome completo <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400" aria-hidden="true" />
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={clsx('input-field pl-10', errors.name && 'border-red-500 focus:ring-red-500')}
                    placeholder="Maria Silva"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                </div>
                {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="label-field">
                  E-mail <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400" aria-hidden="true" />
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={clsx('input-field pl-10', errors.email && 'border-red-500 focus:ring-red-500')}
                    placeholder="maria@email.com"
                    autoComplete="email"
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                </div>
                {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="label-field">
                  Telefone <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400" aria-hidden="true" />
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={clsx('input-field pl-10', errors.phone && 'border-red-500 focus:ring-red-500')}
                    placeholder="(11) 99999-9999"
                    autoComplete="tel"
                    required
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                </div>
                {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">{errors.phone}</p>}
              </div>

              {/* Birth Date */}
              <div>
                <label htmlFor="birthDate" className="label-field">
                  Data de nascimento
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400" aria-hidden="true" />
                  <input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => handleChange('birthDate', e.target.value)}
                    className="input-field pl-10"
                    max={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label htmlFor="address" className="label-field">
                  Endereço
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-marrom-400" aria-hidden="true" />
                  <input
                    id="address"
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    className="input-field pl-10"
                    placeholder="Rua das Flores, 123 - Centro"
                    autoComplete="street-address"
                  />
                </div>
              </div>

              {/* Points */}
              <div>
                <label htmlFor="points" className="label-field">
                  Pontos de fidelidade
                </label>
                <input
                  id="points"
                  type="number"
                  value={formData.points}
                  onChange={(e) => handleChange('points', parseInt(e.target.value) || 0)}
                  className="input-field"
                  min="0"
                  step="1"
                />
              </div>

              {/* Tier */}
              <div>
                <label htmlFor="tier" className="label-field">
                  Nível de fidelidade
                </label>
                <select
                  id="tier"
                  value={formData.tier}
                  onChange={(e) => handleChange('tier', e.target.value)}
                  className="input-field"
                >
                  {tiers.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label} ({t.minPoints}+ pts)
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label htmlFor="status" className="label-field">
                  Status
                </label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  className="input-field"
                >
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3 border-t border-marrom-100 pt-4">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancelar
              </button>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Salvando...
                  </>
                ) : (
                  client ? 'Atualizar' : 'Criar'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}