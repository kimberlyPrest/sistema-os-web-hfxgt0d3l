import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { mockOS, OS } from '@/lib/mock'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Search, Eye, Filter } from 'lucide-react'

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Aberta: 'secondary',
  'Em Reparo': 'default',
  'Aguardando Peça': 'destructive',
  Concluída: 'outline',
}

export default function OrdensServico() {
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [selectedOs, setSelectedOs] = useState<OS | null>(null)

  let title = 'Todas as Ordens de Serviço'
  let description = 'Visão geral de todas as OSs.'
  let osList = mockOS

  if (user?.role === 'seller') {
    title = 'Minhas OSs'
    description = 'Ordens de serviço sob sua responsabilidade.'
    osList = mockOS.filter((os) => os.sellerId === user.id)
  } else if (user?.role === 'lab') {
    title = 'OSs em Reparo'
    description = 'Equipamentos atualmente no laboratório.'
    osList = mockOS.filter((os) => os.status === 'Em Reparo' || os.status === 'Aguardando Peça')
  }

  const filtered = osList.filter(
    (os) =>
      os.id.toLowerCase().includes(search.toLowerCase()) ||
      os.empresa.toLowerCase().includes(search.toLowerCase()) ||
      os.equipamento.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar ID, Empresa ou Equipamento..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" /> Filtros
        </Button>
      </div>

      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Empresa</TableHead>
              <TableHead>Equipamento</TableHead>
              <TableHead>Data Entrada</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Nenhuma OS encontrada.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((os) => (
                <TableRow
                  key={os.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => setSelectedOs(os)}
                >
                  <TableCell className="font-medium">{os.id}</TableCell>
                  <TableCell>{os.empresa}</TableCell>
                  <TableCell>{os.equipamento}</TableCell>
                  <TableCell>{new Date(os.dataEntrada).toLocaleDateString('pt-BR')}</TableCell>
                  <TableCell>
                    <Badge variant={statusColors[os.status] || 'default'}>{os.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    R$ {os.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selectedOs} onOpenChange={(open) => !open && setSelectedOs(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Detalhes da {selectedOs?.id}</DialogTitle>
            <DialogDescription>Informações completas da ordem de serviço.</DialogDescription>
          </DialogHeader>
          {selectedOs && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Empresa</h4>
                  <p>{selectedOs.empresa}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Equipamento</h4>
                  <p>{selectedOs.equipamento}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Status Atual</h4>
                  <Badge variant={statusColors[selectedOs.status]}>{selectedOs.status}</Badge>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    Valor do Serviço
                  </h4>
                  <p className="font-semibold text-primary">
                    R$ {selectedOs.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <div className="bg-muted p-4 rounded-lg mt-4 text-sm">
                <h4 className="font-semibold mb-2 flex items-center gap-2">Histórico Técnico</h4>
                <p className="text-muted-foreground">Nenhuma nota técnica registrada ainda.</p>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSelectedOs(null)}>
              Fechar
            </Button>
            {user?.role === 'lab' && <Button>Atualizar Status</Button>}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
