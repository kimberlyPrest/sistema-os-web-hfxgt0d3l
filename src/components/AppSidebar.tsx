import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  Wrench,
  Users,
  DollarSign,
  ArrowRightLeft,
  BarChart3,
  LogOut,
  Hexagon,
} from 'lucide-react'

const allMenuItems = [
  { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard', roles: ['admin', 'seller'] },
  { title: 'Empresas', icon: Building2, url: '/empresas', roles: ['admin'] },
  { title: 'Todas as OSs', icon: ClipboardList, url: '/os', roles: ['admin'] },
  { title: 'Minhas OSs', icon: ClipboardList, url: '/os', roles: ['seller'] },
  { title: 'OSs em Reparo', icon: Wrench, url: '/os', roles: ['lab'] },
  { title: 'Meus Clientes', icon: Users, url: '/clientes', roles: ['seller'] },
  { title: 'Custos', icon: DollarSign, url: '/custos', roles: ['lab'] },
  { title: 'Entrada/Saída', icon: ArrowRightLeft, url: '/pcp', roles: ['pcp'] },
  { title: 'Relatórios', icon: BarChart3, url: '/relatorios', roles: ['admin'] },
]

export function AppSidebar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  if (!user) return null

  const filteredItems = allMenuItems.filter((item) => item.roles.includes(user.role))

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 font-semibold text-primary">
          <Hexagon className="h-6 w-6 fill-primary text-primary" />
          <span className="text-lg">Sistema OS</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => {
                const isActive = location.pathname.startsWith(item.url)
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                      <Link to={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={logout}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              <span>Sair do Sistema</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
