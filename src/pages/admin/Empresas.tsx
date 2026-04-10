import { useState } from 'react'
import { Empresa, mockEmpresas } from '@/lib/mock'
import { EmpresaForm, type EmpresaFormData } from './EmpresaForm'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, MoreHorizontal, Edit, Trash } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useToast } from '@/hooks/use-toast'

export default function Empresas() {
  const { toast } = useToast()
  const [empresas, setEmpresas] = useState<Empresa[]>(mockEmpresas)
  const [search, setSearch] = useState('')
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [editingEmpresa, setEditingEmpresa] = useState<Empresa | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = empresas.filter(
    (e) =>
      e.nomeFantasia.toLowerCase().includes(search.toLowerCase()) ||
      e.cnpj.includes(search) ||
      e.razaoSocial.toLowerCase().includes(search.toLowerCase()),
  )

  const handleOpenForm = (empresa?: Empresa) => {
    setEditingEmpresa(empresa || null)
    setIsSheetOpen(true)
  }

  const handleSave = (data: EmpresaFormData) => {
    if (editingEmpresa) {
      setEmpresas(empresas.map((e) => (e.id === editingEmpresa.id ? { ...data, id: e.id } : e)))
      toast({ title: 'Empresa atualizada', description: 'Os dados foram salvos com sucesso.' })
    } else {
      const newEmpresa = { ...data, id: Math.random().toString(36).substring(7) }
      setEmpresas([newEmpresa, ...empresas])
      toast({ title: 'Empresa cadastrada', description: 'A nova empresa foi adicionada à lista.' })
    }
    setIsSheetOpen(false)
  }

  const handleDelete = () => {
    if (deleteId) {
      setEmpresas(empresas.filter((e) => e.id !== deleteId))
      toast({ title: 'Empresa removida', description: 'O registro da empresa foi apagado.' })
      setDeleteId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Empresas</h2>
          <p className="text-muted-foreground">
            Gerencie os clientes, fornecedores e parceiros do sistema.
          </p>
        </div>
        <Button onClick={() => handleOpenForm()}>
          <Plus className="h-4 w-4 mr-2" /> Nova Empresa
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou CNPJ..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome Fantasia</TableHead>
              <TableHead>CNPJ</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  Nenhuma empresa encontrada.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((empresa) => (
                <TableRow key={empresa.id}>
                  <TableCell className="font-medium">{empresa.nomeFantasia}</TableCell>
                  <TableCell>{empresa.cnpj}</TableCell>
                  <TableCell>{empresa.tipo}</TableCell>
                  <TableCell>
                    <Badge variant={empresa.status === 'Ativo' ? 'default' : 'secondary'}>
                      {empresa.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleOpenForm(empresa)}>
                          <Edit className="mr-2 h-4 w-4" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setDeleteId(empresa.id)}
                        >
                          <Trash className="mr-2 h-4 w-4" /> Deletar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-xl overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>{editingEmpresa ? 'Editar Empresa' : 'Nova Empresa'}</SheetTitle>
            <SheetDescription>Preencha os dados da empresa no formulário abaixo.</SheetDescription>
          </SheetHeader>
          <EmpresaForm initialData={editingEmpresa} onSubmit={handleSave} />
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isso excluirá permanentemente os dados da empresa e a
              removerá dos nossos servidores.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Deletar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
