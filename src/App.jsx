import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastProvider } from './hooks/useToast'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Clientes from './pages/admin/Clientes'
import Recompensas from './pages/admin/Recompensas'
import Balcao from './pages/admin/Balcao'
import Configuracoes from './pages/admin/Configuracoes'
import Login from './pages/auth/Login'

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/clientes" element={<Clientes />} />
            <Route path="/admin/recompensas" element={<Recompensas />} />
            <Route path="/admin/balcao" element={<Balcao />} />
            <Route path="/admin/configuracoes" element={<Configuracoes />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  )
}

export default App