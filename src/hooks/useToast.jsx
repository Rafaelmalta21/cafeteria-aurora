import { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, AlertCircle, Info, Loader2, X } from 'lucide-react'
import { clsx } from 'clsx'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(({ type = 'info', title, message, duration = 4000, action }) => {
    const id = Date.now() + Math.random()
    const newToast = { id, type, title, message, duration, action }
    
    setToasts(prev => [...prev, newToast])
    
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration)
    }
    
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const toast = {
    success: (title, message, options) => addToast({ type: 'success', title, message, ...options }),
    error: (title, message, options) => addToast({ type: 'error', title, message, ...options }),
    warning: (title, message, options) => addToast({ type: 'warning', title, message, ...options }),
    info: (title, message, options) => addToast({ type: 'info', title, message, ...options }),
    loading: (title, message, options) => addToast({ type: 'loading', title, message, duration: 0, ...options }),
    dismiss: removeToast,
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

function ToastContainer({ toasts, onDismiss }) {
  const icons = {
    success: { icon: CheckCircle, color: 'text-verde-600', bg: 'bg-verde-100', border: 'border-verde-200' },
    error: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' },
    warning: { icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
    info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
    loading: { icon: Loader2, color: 'text-terracota-600', bg: 'bg-terracota-100', border: 'border-terracota-200' },
  }

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none" role="region" aria-label="Notificações">
      {toasts.map((toast) => {
        const config = icons[toast.type] || icons.info
        const Icon = config.icon
        
        return (
          <div
            key={toast.id}
            className={clsx(
              'pointer-events-auto flex items-start gap-3 w-80 animate-slide-in',
              'bg-white rounded-xl shadow-lg border',
              config.bg, config.border
            )}
            role="alert"
            aria-live="polite"
          >
            <div className={clsx('flex-shrink-0 mt-0.5 p-1 rounded-lg', config.color)}>
              {toast.type === 'loading' ? (
                <Icon className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <Icon className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div className="flex-1 min-w-0 p-1">
              {toast.title && (
                <p className="font-medium text-marrom-900 text-sm">{toast.title}</p>
              )}
              {toast.message && (
                <p className="text-marrom-600 text-sm mt-0.5">{toast.message}</p>
              )}
              {toast.action && (
                <button
                  onClick={() => { toast.action.onClick(); onDismiss(toast.id); }}
                  className="mt-2 text-xs font-medium text-terracota-600 hover:underline"
                >
                  {toast.action.label}
                </button>
              )}
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="flex-shrink-0 p-1 text-marrom-400 hover:text-marrom-600 rounded-lg hover:bg-marrom-100 transition-colors"
              aria-label="Fechar notificação"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>
  )
}