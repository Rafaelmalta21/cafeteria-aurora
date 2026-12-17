import { useState, useEffect } from 'react'
import { X, User, Mail, Phone, Calendar, MapPin, Star, Award, Loader2 } from 'lucide-react'
import { clsx } from 'clsx'
import { useFormValidation, validators } from '../../hooks/useFormValidation'
import { useToast } from '../../hooks/useToast'

const tiers = [
  { value: 'bronze', label: 'Bronze', minPoints: 0 },
  { value: 'silver', label: 'Prata', minPoints: 100 },
  { value: 'gold', label: 'Ouro', minPoints: 300 },
  { value: 'platinum', label: 'Platina', minPoints: 500 },
]

export default function ClientModal({ open, onClose, client, onSave }) {
  const { success } = useToast()
  const [loading, setLoading] = useState(false)

  const initialValues = {
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    points: 0,
    tier: 'bronze',
    status: 'active',
  }

  const validationRules = {
    name: [validators.required('Nome é obrigatório')],
    email: [validators.required('E-mail é obrigatório'), validators.email('E-mail inválido')],
    phone: [validators.required('Telefone é obrigatório'), validators.phone('Telefone inválido')],
    birthDate: [],
    address: [],
    points: [validators.min(0, 'Pontos não podem ser negativos')],
    tier: [validators.required('Selecione um nível')],
    status: [validators.required('Selecione um status')],
  }

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    validateAll,
    reset,
  } = useFormValidation(initialValues, validationRules)

  // Sync with client prop
  useEffect(() => {
    if (open) {
      if (client) {
        reset({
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
        reset(initialValues)
      }
    }
  }, [open, client, reset])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateAll()) return

    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      onSave({
        ...values,
        id: client?.id || Date.now(),
        totalSpent: client?.totalSpent || 0,
        visits: client?.visits || 0,
        lastVisit: client?.lastVisit || new Date().toISOString().split('T')[0],
        favoriteProduct: client?.favoriteProduct || '',
      })
      success(client ? 'Cliente atualizado!' : 'Cliente criado!')
      onClose()
    } catch (err) {
      // Error handled by onSave if needed
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    onClose()
    reset(initialValues)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={handleClose}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-marrom-100 flex-shrink-0">
            <h2 id="modal-title" className="font-display text-lg font-medium text-marrom-900">
              {client ? 'Editar Cliente' : 'Novo Cliente'}
            </h2>
            <button
              onClick={handleClose}
              className="btn-ghost p-2 h-8 w-8"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto flex-1" noValidate>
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
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={clsx('input-field pl-10', errors.name && touched.name && 'border-red-500 focus:ring-red-500')}
                    placeholder="Maria Silva"
                    autoComplete="name"
                    required
                    aria-invalid={!!(errors.name && touched.name)}
                    aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                  />
                </div>
                {errors.name && touched.name && <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>}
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
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={clsx('input-field pl-10', errors.email && touched.email && 'border-red-500 focus:ring-red-500')}
                    placeholder="maria@email.com"
                    autoComplete="email"
                    required
                    aria-invalid={!!(errors.email && touched.email)}
                    aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                  />
                </div>
                {errors.email && touched.email && <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>}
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
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={clsx('input-field pl-10', errors.phone && touched.phone && 'border-red-500 focus:ring-red-500')}
                    placeholder="(11) 99999-9999"
                    autoComplete="tel"
                    required
                    aria-invalid={!!(errors.phone && touched.phone)}
                    aria-describedby={errors.phone && touched.phone ? 'phone-error' : undefined}
                  />
                </div>
                {errors.phone && touched.phone && <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">{errors.phone}</p>}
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
                    value={values.birthDate}
                    onChange={handleChange}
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
                    value={values.address}
                    onChange={handleChange}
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
                  value={values.points}
                  onChange={(e) => handleChange('points', parseInt(e.target.value) || 0)}
                  onBlur={handleBlur}
                  className={clsx('input-field', errors.points && touched.points && 'border-red-500 focus:ring-red-500')}
                  min="0"
                  step="1"
                  aria-invalid={!!(errors.points && touched.points)}
                  aria-describedby={errors.points && touched.points ? 'points-error' : undefined}
                />
                {errors.points && touched.points && <p id="points-error" className="mt-1 text-sm text-red-600" role="alert">{errors.points}</p>}
              </div>

              {/* Tier */}
              <div>
                <label htmlFor="tier" className="label-field">
                  Nível de fidelidade <span className="text-red-500">*</span>
                </label>
                <select
                  id="tier"
                  value={values.tier}
                  onChange={(e) => handleChange('tier', e.target.value)}
                  onBlur={handleBlur}
                  className={clsx('input-field', errors.tier && touched.tier && 'border-red-500 focus:ring-red-500')}
                  aria-invalid={!!(errors.tier && touched.tier)}
                  aria-describedby={errors.tier && touched.tier ? 'tier-error' : undefined}
                >
                  {tiers.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label} ({t.minPoints}+ pts)
                    </option>
                  ))}
                </select>
                {errors.tier && touched.tier && <p id="tier-error" className="mt-1 text-sm text-red-600" role="alert">{errors.tier}</p>}
              </div>

              {/* Status */}
              <div>
                <label htmlFor="status" className="label-field">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  id="status"
                  value={values.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  onBlur={handleBlur}
                  className={clsx('input-field', errors.status && touched.status && 'border-red-500 focus:ring-red-500')}
                  aria-invalid={!!(errors.status && touched.status)}
                  aria-describedby={errors.status && touched.status ? 'status-error' : undefined}
                >
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                </select>
                {errors.status && touched.status && <p id="status-error" className="mt-1 text-sm text-red-600" role="alert">{errors.status}</p>}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3 border-t border-marrom-100 pt-4 flex-shrink-0">
              <button type="button" onClick={handleClose} className="btn-secondary" disabled={loading}>
                Cancelar
              </button>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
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