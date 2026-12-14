import { X, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react'
import { clsx } from 'clsx'

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'default', // default, danger
  loading = false,
}) {
  if (!open) return null

  const variantStyles = {
    default: 'bg-terracota-500 hover:bg-terracota-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  }

  const iconMap = {
    default: AlertTriangle,
    danger: Trash2,
  }

  const Icon = iconMap[variant]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-start gap-3">
            <div className={clsx('flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0', variant === 'danger' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600')}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 id="confirm-title" className="font-display text-lg font-medium text-marrom-900">
                {title}
              </h3>
              <p className="mt-2 text-sm text-marrom-600">{message}</p>
            </div>
            <button
              onClick={onClose}
              disabled={loading}
              className="btn-ghost p-1.5 h-8 w-8 flex-shrink-0"
              aria-label="Fechar"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={onClose}
              disabled={loading}
              className="btn-secondary"
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={clsx('btn-primary', variantStyles[variant])}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processando...
                </>
              ) : (
                confirmText
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}