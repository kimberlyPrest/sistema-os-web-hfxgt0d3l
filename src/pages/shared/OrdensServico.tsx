import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { mockOS, mockEmpresas } from '@/lib/mock'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Search, Plus, ExternalLink } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Aberta: 'secondary',
  Entrada: 'secondary',
  'Em Reparo': 'default',
  'Aguardando Peça': 'destructive',
  Concluída: 'outline',
  Finalizada: 'outline',
}

export default function OrdensServico() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [searchCliente, setSearchCliente] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('todos')

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedEmpresaId, setSelectedEmpresaId] = useState<string>('')

  const today = new Date().toISOString().split('T')[0]

  let title = 'Gerenciamento de Ordens de Serviço'
  let description = 'Visualize, filtre e gerencie todas as OSs do sistema.'
  let baseOsList = mockOS

  if (user?.role === 'seller') {
    title = 'Minhas OSs'
    description = 'Ordens de serviço sob sua responsabilidade.'
    baseOsList = mockOS.filter((os) => os.sellerId === user.id)
  } else if (user?.role === 'lab') {
    title = 'OSs em Reparo'
    description = 'Equipamentos atualmente no laboratório.'
    baseOsList = mockOS.filter((os) => os.status === 'Em Reparo' || os.status === 'Aguardando Peça')
  }

  const filtered = baseOsList.filter((os) => {
    const matchCliente =
      os.empresa.toLowerCase().includes(searchCliente.toLowerCase()) ||
      os.id.toLowerCase().includes(searchCliente.toLowerCase())
    const matchStatus = statusFilter === 'todos' || os.status === statusFilter

    return matchCliente && matchStatus
  })

  const selectedEmpresa = useMemo(
    () => mockEmpresas.find((e) => e.id === selectedEmpresaId),
    [selectedEmpresaId],
  )

  const handleCreateOS = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: 'OS Criada com Sucesso!',
      description: 'A nova Ordem de Serviço foi registrada no sistema.',
    })
    setIsDialogOpen(false)
    setSelectedEmpresaId('')
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            {title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">{description}</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
              <Plus className="mr-2 h-4 w-4" /> Nova OS
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Criar Nova Ordem de Serviço</DialogTitle>
              <DialogDescription>
                Preencha os dados abaixo para registrar uma nova entrada de equipamento.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateOS} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="cliente">Cliente</Label>
                <Select value={selectedEmpresaId} onValueChange={setSelectedEmpresaId} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um cliente..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockEmpresas.map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.razaoSocial}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedEmpresa && (
                  <div className="text-sm mt-2 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-md flex items-center gap-2 animate-fade-in">
                    <span className="font-medium">Nível de Preço do Cliente:</span>
                    <Badge
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                    >
                      Nível {selectedEmpresa.nivelPreco}
                    </Badge>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="equipamento">Equipamento</Label>
                  <Input id="equipamento" placeholder="Ex: Motor Elétrico" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marca">Marca</Label>
                  <Input id="marca" placeholder="Ex: WEG" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="modelo">Modelo</Label>
                  <Input id="modelo" placeholder="Ex: W22" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroSerie">Número de Série</Label>
                  <Input id="numeroSerie" placeholder="Ex: 10293847" required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Input
                    id="status"
                    value="Entrada"
                    disabled
                    className="bg-slate-50/50 dark:bg-slate-900/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataEntrada">Data de Entrada</Label>
                  <Input
                    id="dataEntrada"
                    type="date"
                    value={today}
                    disabled
                    className="bg-slate-50/50 dark:bg-slate-900/50"
                  />
                </div>
              </div>

              <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Registrar OS
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Buscar Cliente ou ID da OS..."
            className="pl-9 bg-slate-50/50 dark:bg-slate-900/50"
            value={searchCliente}
            onChange={(e) => setSearchCliente(e.target.value)}
          />
        </div>
        <div className="w-full sm:w-[220px]">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="bg-slate-50/50 dark:bg-slate-900/50">
              <SelectValue placeholder="Filtrar por Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os Status</SelectItem>
              <SelectItem value="Entrada">Entrada</SelectItem>
              <SelectItem value="Aberta">Aberta</SelectItem>
              <SelectItem value="Em Reparo">Em Reparo</SelectItem>
              <SelectItem value="Aguardando Peça">Aguardando Peça</SelectItem>
              <SelectItem value="Finalizada">Finalizada</SelectItem>
              <SelectItem value="Concluída">Concluída</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/80 dark:bg-slate-900/80">
            <TableRow className="border-slate-200 dark:border-slate-800">
              <TableHead className="font-semibold text-slate-700 dark:text-slate-300">
                OS ID
              </TableHead>
              <TableHead className="font-semibold text-slate-700 dark:text-slate-300">
                Cliente
              </TableHead>
              <TableHead className="font-semibold text-slate-700 dark:text-slate-300">
                Equipamento
              </TableHead>
              <TableHead className="font-semibold text-slate-700 dark:text-slate-300">
                Data Entrada
              </TableHead>
              <TableHead className="font-semibold text-slate-700 dark:text-slate-300">
                Status
              </TableHead>
              <TableHead className="text-right font-semibold text-slate-700 dark:text-slate-300">
                Ação
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-slate-500">
                  Nenhuma OS encontrada com os filtros atuais.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((os) => (
                <TableRow
                  key={os.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50 transition-colors border-slate-100 dark:border-slate-800"
                >
                  <TableCell className="font-medium text-blue-600 dark:text-blue-400">
                    {os.id}
                  </TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">{os.empresa}</TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">
                    {os.equipamento}
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">
                    {new Date(os.dataEntrada).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusColors[os.status] || 'default'}>{os.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                      onClick={() => navigate(`/os/${os.id}`)}
                    >
                      Abrir <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
