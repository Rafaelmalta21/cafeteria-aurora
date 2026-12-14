import { useEffect, useState } from 'react'
import { X, Loader2, Tag, Coffee, Gift, Image, Trash2 } from 'lucide-react'
import { clsx } from 'clsx'

const types = [
  { value: 'product', label: 'Produto Grátis', icon: Coffee },
  { value: 'discount_percent', label: 'Desconto Percentual (%)', icon: Tag },
  { value: 'discount_fixed', label: 'Desconto Valor Fixo (R$)', icon: Tag },
  { value: 'credit', label: 'Crédito em Conta', icon: Gift },
]

const categories = [
  { value: 'cafe', label: 'Cafés' },
  { value: 'doce', label: 'Doces' },
  { value: 'salgado', label: 'Salgados' },
  { value: 'bebida_gelada', label: 'Bebidas Geladas' },
  { value: 'desconto', label: 'Descontos' },
  { value: 'credito', label: 'Créditos' },
]

export default function RewardModal({ open, onClose, reward, onSave }) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'product',
    pointsCost: 100,
    value: 0,
    category: 'cafe',
    image: null,
    active: true,
    maxRedemptionsPerDay: 1,
    expiresAt: '',
  })
  const [errors, setErrors] = useState({})
  const [imagePreview, setImagePreview] = useState(null)

  useEffect(() => {
    if (open) {
      if (reward) {
        setFormData({
          name: reward.name,
          description: reward.description,
          type: reward.type,
          pointsCost: reward.pointsCost,
          value: reward.value,
          category: reward.category,
          image: reward.image,
          active: reward.active,
          maxRedemptionsPerDay: reward.maxRedemptionsPerDay,
          expiresAt: reward.expiresAt || '',
        })
        if (reward.image) setImagePreview(reward.image)
      } else {
        setFormData({
          name: '',
          description: '',
          type: 'product',
          pointsCost: 100,
          value: 0,
          category: 'cafe',
          image: null,
          active: true,
          maxRedemptionsPerDay: 1,
          expiresAt: '',
        })
        setImagePreview(null)
      }
      setErrors({})
    }
  }, [open, reward])

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrors({ image: 'Imagem deve ter no máximo 2MB' })
        return
      }
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64 = event.target.result
        setImagePreview(base64)
        handleChange('image', base64)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    handleChange('image', null)
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório'
    if (!formData.description.trim()) newErrors.description = 'Descrição é obrigatória'
    if (formData.pointsCost < 1) newErrors.pointsCost = 'Custo em pontos deve ser maior que 0'
    if (formData.type !== 'credit' && formData.value < 0.01) newErrors.value = 'Valor é obrigatório'
    if (formData.maxRedemptionsPerDay < 1) newErrors.maxRedemptionsPerDay = 'Mínimo 1 resgate por dia'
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
      id: reward?.id || Date.now(),
      totalRedemptions: reward?.totalRedemptions || 0,
      createdAt: reward?.createdAt || new Date().toISOString().split('T')[0],
    })
  }

  if (!open) return null

  const showValueField = formData.type !== 'credit'
  const valueLabel = formData.type === 'discount_percent' ? 'Porcentagem (%)' : formData.type === 'discount_fixed' ? 'Valor (R$)' : 'Valor do produto (R$)'

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="reward-modal-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

        <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-marrom-100 flex-shrink-0">
            <h2 id="reward-modal-title" className="font-display text-lg font-medium text-marrom-900">
              {reward ? 'Editar Recompensa' : 'Nova Recompensa'}
            </h2>
            <button onClick={onClose} className="btn-ghost p-2 h-8 w-8" aria-label="Fechar">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 overflow-y-auto flex-1" noValidate>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main fields */}
              <div className="lg:col-span-2 space-y-4">
                {/* Name & Description */}
                <div>
                  <label htmlFor="name" className="label-field">
                    Nome da recompensa <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={clsx('input-field', errors.name && 'border-red-500 focus:ring-red-500')}
                    placeholder="Ex: Café Grátis"
                    required
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="description" className="label-field">
                    Descrição <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    className={clsx('input-field min-h-[80px] resize-y', errors.description && 'border-red-500 focus:ring-red-500')}
                    placeholder="Descreva o que o cliente receberá..."
                    required
                    aria-invalid={!!errors.description}
                  />
                  {errors.description && <p className="mt-1 text-sm text-red-600" role="alert">{errors.description}</p>}
                </div>

                {/* Type & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="type" className="label-field">
                      Tipo de recompensa <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="type"
                      value={formData.type}
                      onChange={(e) => handleChange('type', e.target.value)}
                      className="input-field"
                    >
                      {types.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="category" className="label-field">
                      Categoria
                    </label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => handleChange('category', e.target.value)}
                      className="input-field"
                    >
                      {categories.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Points Cost & Value */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pointsCost" className="label-field">
                      Custo em pontos <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="pointsCost"
                      type="number"
                      value={formData.pointsCost}
                      onChange={(e) => handleChange('pointsCost', parseInt(e.target.value) || 0)}
                      className={clsx('input-field', errors.pointsCost && 'border-red-500 focus:ring-red-500')}
                      min="1"
                      step="1"
                      required
                      aria-invalid={!!errors.pointsCost}
                    />
                    {errors.pointsCost && <p className="mt-1 text-sm text-red-600" role="alert">{errors.pointsCost}</p>}
                  </div>

                  {showValueField && (
                    <div>
                      <label htmlFor="value" className="label-field">
                        {valueLabel} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="value"
                        type="number"
                        value={formData.value}
                        onChange={(e) => handleChange('value', parseFloat(e.target.value) || 0)}
                        className={clsx('input-field', errors.value && 'border-red-500 focus:ring-red-500')}
                        min="0.01"
                        step={formData.type === 'discount_percent' ? '1' : '0.01'}
                        required
                        aria-invalid={!!errors.value}
                      />
                      {errors.value && <p className="mt-1 text-sm text-red-600" role="alert">{errors.value}</p>}
                    </div>
                  )}
                </div>

                {/* Limits */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="maxRedemptionsPerDay" className="label-field">
                      Máx. resgates por dia por cliente <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="maxRedemptionsPerDay"
                      type="number"
                      value={formData.maxRedemptionsPerDay}
                      onChange={(e) => handleChange('maxRedemptionsPerDay', parseInt(e.target.value) || 1)}
                      className={clsx('input-field', errors.maxRedemptionsPerDay && 'border-red-500 focus:ring-red-500')}
                      min="1"
                      step="1"
                      required
                      aria-invalid={!!errors.maxRedemptionsPerDay}
                    />
                    {errors.maxRedemptionsPerDay && <p className="mt-1 text-sm text-red-600" role="alert">{errors.maxRedemptionsPerDay}</p>}
                  </div>

                  <div>
                    <label htmlFor="expiresAt" className="label-field">
                      Data de expiração (opcional)
                    </label>
                    <input
                      id="expiresAt"
                      type="date"
                      value={formData.expiresAt}
                      onChange={(e) => handleChange('expiresAt', e.target.value)}
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>

              {/* Sidebar - Image & Status */}
              <div className="space-y-4 border-l border-marrom-100 pl-6 lg:pl-8">
                {/* Image Upload */}
                <div>
                  <label className="label-field">Imagem (opcional)</label>
                  <div className="relative">
                    <div className="aspect-square rounded-xl border-2 border-dashed border-marrom-200 bg-marrom-50 flex items-center justify-center overflow-hidden">
                      {imagePreview ? (
                        <>
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70"
                            aria-label="Remover imagem"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-marrom-400 p-4">
                          <Image className="h-8 w-8" aria-hidden="true" />
                          <span className="text-sm">Clique para enviar</span>
                          <span className="text-xs">Máx. 2MB • JPG, PNG</span>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        aria-label="Enviar imagem da recompensa"
                      />
                    </div>
                  </div>
                </div>

                {/* Status Toggle */}
                <div className="pt-4 border-t border-marrom-100">
                  <label className="label-field">Status</label>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-marrom-900">{formData.active ? 'Ativa' : 'Inativa'}</p>
                      <p className="text-sm text-marrom-500">
                        {formData.active ? 'Disponível para resgate' : 'Oculta dos clientes'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChange('active', !formData.active)}
                      className={clsx(
                        'relative w-12 h-6 rounded-full transition-colors',
                        formData.active ? 'bg-terracota-500' : 'bg-marrom-200'
                      )}
                      role="switch"
                      aria-checked={formData.active}
                      aria-label={formData.active ? 'Desativar recompensa' : 'Ativar recompensa'}
                    >
                      <span
                        className={clsx(
                          'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform',
                          formData.active ? 'translate-x-6' : 'translate-x-0.5'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3 border-t border-marrom-100 pt-4 flex-shrink-0">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancelar
              </button>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
                    Salvando...
                  </>
                ) : (
                  reward ? 'Atualizar' : 'Criar'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}