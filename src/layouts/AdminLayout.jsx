import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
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
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Clientes', href: '/admin/clientes', icon: Users },
  { name: 'Recompensas', href: '/admin/recompensas', icon: Gift },
  { name: 'Balcão', href: '/admin/balcao', icon: ShoppingBag },
  { name: 'Configurações', href: '/admin/configuracoes', icon: Settings },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    navigate('/login')
  }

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
            <NavLink to="/admin/dashboard" className="flex items-center gap-2" aria-label="Café Aurora - Início">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracota-500">
                <Coffee className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              {sidebarOpen && (
                <span className="font-display font-medium text-xl text-marrom-900">Café Aurora</span>
              )}
            </NavLink>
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
                    isActive && 'sidebar-link-active',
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
              <h1 className="text-lg font-display font-medium text-marrom-900">
                Painel do Gerente
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-marrom-50">
                <Coffee className="h-4 w-4 text-terracota-500" aria-hidden="true" />
                <span className="text-sm font-medium text-marrom-700">Café Aurora</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-terracota-100 flex items-center justify-center">
                <span className="text-sm font-medium text-terracota-700">G</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="container-admin py-6 sm:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}