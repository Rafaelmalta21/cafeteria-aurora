import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Coffee, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react'
import { clsx } from 'clsx'
import { storeConfig } from '../../config/store'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Demo credentials from config
  const demoEmail = import.meta.env.VITE_DEMO_EMAIL || 'admin@cafeaurora.com'
  const demoPassword = import.meta.env.VITE_DEMO_PASSWORD || '123456'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulação de autenticação
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (email === demoEmail && password === demoPassword) {
      localStorage.setItem('auth_token', 'demo-token-' + Date.now())
      setSuccess(true)
      setTimeout(() => navigate('/admin/dashboard'), 1000)
    } else {
      setError(`E-mail ou senha incorretos. Use: ${demoEmail} / ${demoPassword}`)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-creme-100 px-4">
      <div className="w-full max-w-md">
        {/* Card principal */}
        <div className="card-admin p-8 sm:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary mb-4">
              <Coffee className="h-8 w-8 text-white" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-medium text-marrom-900">{storeConfig.name}</h1>
            <p className="text-marrom-500 mt-1">Painel do Gerente</p>
          </div>

          {/* Alertas */}
          {error && (
            <div className="mb-6 flex items-center gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700" role="alert">
              <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-center gap-3 p-4 rounded-lg bg-verde-50 border border-verde-200 text-verde-700" role="status">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <p className="text-sm">Login realizado com sucesso! Redirecionando...</p>
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="label-field">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder={demoEmail}
                autoComplete="email"
                required
                disabled={loading}
                aria-describedby="email-hint"
              />
              <p id="email-hint" className="mt-1 text-xs text-marrom-400">
                Use: {demoEmail}
              </p>
            </div>

            <div>
              <label htmlFor="password" className="label-field">
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={clsx('input-field pr-10')}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  aria-describedby="password-hint"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-marrom-400 hover:text-marrom-600"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p id="password-hint" className="mt-1 text-xs text-marrom-400">
                Use: {demoPassword}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={clsx('btn-primary-dynamic w-full py-3', loading && 'opacity-75')}
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Entrando...
                </>
              ) : (
                'Entrar no painel'
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 p-4 rounded-lg bg-marrom-50 border border-marrom-100">
            <p className="text-xs font-medium text-marrom-700 mb-2">Credenciais de demonstração:</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-marrom-600 font-mono">
              <div>
                <span className="text-marrom-400">E-mail:</span> {demoEmail}
              </div>
              <div>
                <span className="text-marrom-400">Senha:</span> {demoPassword}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-marrom-400 mt-6">
          © {new Date().getFullYear()} {storeConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </div>
  )
}