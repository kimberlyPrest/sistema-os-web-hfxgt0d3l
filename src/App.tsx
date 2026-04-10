import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import Layout from './components/Layout'
import Auth from './pages/Auth'
import NotFound from './pages/NotFound'
import RoleDashboard from './pages/dashboard/RoleDashboard'
import Empresas from './pages/admin/Empresas'
import OrdensServico from './pages/shared/OrdensServico'
import OrdensServicoDetalhes from './pages/shared/OrdensServicoDetalhes'
import Relatorios from './pages/admin/Relatorios'
import MeusClientes from './pages/seller/MeusClientes'
import Custos from './pages/lab/Custos'
import EntradaSaida from './pages/pcp/EntradaSaida'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route path="/login" element={<Auth />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<RoleDashboard />} />
              <Route path="/empresas" element={<Empresas />} />
              <Route path="/os" element={<OrdensServico />} />
              <Route path="/os/:id" element={<OrdensServicoDetalhes />} />
              <Route path="/relatorios" element={<Relatorios />} />
              <Route path="/clientes" element={<MeusClientes />} />
              <Route path="/custos" element={<Custos />} />
              <Route path="/pcp" element={<EntradaSaida />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
