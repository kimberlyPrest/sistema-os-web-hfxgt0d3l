import { useAuth } from '@/contexts/AuthContext'
import { Navigate } from 'react-router-dom'
import AdminDashboard from './AdminDashboard'
import SellerDashboard from './SellerDashboard'

export default function RoleDashboard() {
  const { user } = useAuth()

  if (user?.role === 'admin') return <AdminDashboard />
  if (user?.role === 'seller') return <SellerDashboard />
  if (user?.role === 'lab') return <Navigate to="/os" replace />
  if (user?.role === 'pcp') return <Navigate to="/pcp" replace />

  return null
}
