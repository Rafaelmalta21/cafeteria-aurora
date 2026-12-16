import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import {
  LayoutDashboard,
  Users,
  Gift,
  ShoppingBag,
  Settings,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Coffee,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Wifi,
  WifiOff,
  Search,
  Command,
} from 'lucide-react'
import { clsx } from 'clsx'
import { storeConfig } from '../config/store'
import { useTitle } from '../hooks/useTitle'
import { useToast } from '../hooks/useToast'

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Clientes', href: '/admin/clientes', icon: Users },
  { name: 'Recompensas', href: '/admin/recompensas', icon: Gift },
  { name: 'Balcão', href: '/admin/balcao', icon: ShoppingBag },
  { name: 'Configurações', href: '/admin/configuracoes', icon: Settings },
]

const pageTitles = {
  '/admin/dashboard': 'Dashboard',
  '/admin/clientes': 'Clientes',
  '/admin/recompensas': 'Recompensas',
  '/admin/balcao': 'Balcão',
  '/admin/configuracoes': 'Configurações',
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => storeConfig.features.darkModeDefault)
  const [isOnline, setIsOnline] = useState(true)
  const [mounted, setMounted] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { updateTitle } = useTitle()
  const { success, error, warning, info } = useToast()

  // Page transition state
  const [pageKey, setPageKey] = useState(0)

  // Sync dark mode with localStorage
  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) {
      setDarkMode(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Online/offline detection
  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine)
    updateOnlineStatus()
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  // Update title on route change
  useEffect(() => {
    const title = pageTitles[location.pathname] || 'Painel do Gerente'
    updateTitle(title)
    // Trigger page transition animation
    setPageKey(prev => prev + 1)
  }, [location.pathname, updateTitle])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd/Ctrl + K -> Focus search (if on page with search)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        const searchInput = document.querySelector('input[aria-label*="Buscar"], input[placeholder*="Buscar"]')
        if (searchInput) {
          searchInput.focus()
          searchInput.select()
        }
      }
      // Escape -> Close modals/sidebars
      if (e.key === 'Escape') {
        if (mobileSidebarOpen) setMobileSidebarOpen(false)
        // Could also close modals here via a context
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileSidebarOpen])

  // Initial mount for loading splash
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    navigate('/login')
  }

  // Logo component
  const Logo = ({ size = 'h-9 w-9', showText = true }) => (
    <NavLink to="/admin/dashboard" className="flex items-center gap-2" aria-label={`${storeConfig.name} - Início`}>
      <div className={`flex items-center justify-center rounded-xl bg-primary ${size}`}>
        <Coffee className="h-5 w-5 text-white" aria-hidden="true" />
      </div>
      {showText && sidebarOpen && (
        <span className="font-display font-medium text-xl text-marrom-900 truncate">{storeConfig.name}</span>
      )}
    </NavLink>
  )

  return (
    <div className="min-h-screen bg-creme-50">
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed top-0 left-0 z-50 h-screen bg-white border-r border-marrom-100 transition-all duration-300 ease-in-out lg:translate-x-0',
          sidebarOpen ? 'w-64' : 'w-20',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="Menu principal"
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className={clsx('flex h-16 items-center px-4 border-b border-marrom-100', sidebarOpen ? 'justify-start' : 'justify-center')}>
            <Logo size="h-9 w-9" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Navegação principal">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  clsx(
                    'sidebar-link group',
                    isActive && 'sidebar-link-active-dynamic',
                    !sidebarOpen && 'justify-center px-2'
                  )
                }
                title={sidebarOpen ? undefined : item.name}
                onClick={() => setMobileSidebarOpen(false)}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {sidebarOpen && <span className="truncate">{item.name}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Bottom section */}
          <div className="border-t border-marrom-100 p-3 space-y-2">
            {/* Theme toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={clsx(
                'sidebar-link group',
                !sidebarOpen && 'justify-center px-2'
              )}
              title={sidebarOpen ? undefined : darkMode ? 'Modo claro' : 'Modo escuro'}
              aria-label={darkMode ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              {sidebarOpen && (
                <span>{darkMode ? 'Modo claro' : 'Modo escuro'}</span>
              )}
            </button>

            {/* Collapse/Expand sidebar (desktop) */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={clsx(
                'sidebar-link group',
                !sidebarOpen && 'justify-center px-2'
              )}
              aria-label={sidebarOpen ? 'Recolher menu' : 'Expandir menu'}
              title={sidebarOpen ? 'Recolher menu' : 'Expandir menu'}
            >
              {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              {sidebarOpen && <span>Recolher menu</span>}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className={clsx(
                'sidebar-link group text-red-600 hover:bg-red-50 hover:text-red-700',
                !sidebarOpen && 'justify-center px-2'
              )}
              title={sidebarOpen ? undefined : 'Sair'}
              aria-label="Sair do sistema"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
              {sidebarOpen && <span>Sair</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile menu button */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-white shadow-md border border-marrom-200"
        onClick={() => setMobileSidebarOpen(true)}
        aria-label="Abrir menu"
        aria-expanded={mobileSidebarOpen}
      >
        <Menu className="h-6 w-6 text-marrom-700" aria-hidden="true" />
      </button>

      {/* Online/Offline indicator */}
      <div className="fixed top-4 right-4 z-50 lg:hidden flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-colors"
        style={{ backgroundColor: isOnline ? 'var(--color-verde-100)' : 'var(--color-red-100)', color: isOnline ? 'var(--color-verde-700)' : 'var(--color-red-700)' }}
        role="status"
        aria-live="polite"
      >
        {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
        <span>{isOnline ? 'Online' : 'Offline'}</span>
      </div>

      {/* Keyboard shortcut hint (desktop only) */}
      <div className="hidden lg:fixed bottom-4 right-4 z-40 bg-white/90 backdrop-blur-sm rounded-lg border border-marrom-200 p-3 text-xs text-marrom-500">
        <div className="flex items-center gap-2 mb-1">
          <Command className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-marrom-700">Atalhos</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-marrom-600">
          <div><kbd className="px-1.5 py-0.5 bg-marrom-100 rounded text-xs font-mono">⌘K</kbd> Buscar</div>
          <div><kbd className="px-1.5 py-0.5 bg-marrom-100 rounded text-xs font-mono">Esc</kbd> Fechar</div>
        </div>
      </div>

      {/* Main content */}
      <main
        className={clsx(
          'min-h-screen transition-all duration-300 ease-in-out',
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        )}
      >
        {/* Top header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-sm border-b border-marrom-100">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <Logo size="h-8 w-8" showText={false} />
              <h1 className="text-lg font-display font-medium text-marrom-900">
                Painel do Gerente
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-marrom-50">
                <Coffee className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium text-marrom-700">{storeConfig.name}</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center">
                <span className="text-sm font-medium text-primary-dark">G</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content with animated transitions */}
        <div className="container-admin py-6 sm:py-8">
          <div
            key={pageKey}
            className="animate-fade-in"
            role="main"
          >
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}