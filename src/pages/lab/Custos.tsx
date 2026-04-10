import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from '@/hooks/use-toast'

export default function Custos() {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast({ title: 'Custo registrado', description: 'O custo foi alocado à OS com sucesso.' })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Apontamento de Custos</h2>
        <p className="text-muted-foreground">Registre peças e horas trabalhadas por OS.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Lançar Novo Custo</CardTitle>
            <CardDescription>Preencha os dados do material ou serviço.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label>Ordem de Serviço (OS)</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a OS" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="OS-1002">OS-1002 - Bomba Hidráulica</SelectItem>
                    <SelectItem value="OS-1004">OS-1004 - Inversor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tipo de Custo</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="peca">Peça/Material</SelectItem>
                      <SelectItem value="hora">Hora Técnica</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Valor (R$)</Label>
                  <Input type="number" step="0.01" placeholder="0,00" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Descrição / Código da Peça</Label>
                <Input placeholder="Ex: Rolamento SKF 6205" required />
              </div>

              <Button type="submit" className="w-full">
                Registrar Custo
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimos Lançamentos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <div>
                  <p className="font-medium">OS-1002</p>
                  <p className="text-muted-foreground text-xs">Rolamento Traseiro</p>
                </div>
                <div className="font-medium">R$ 120,00</div>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <div>
                  <p className="font-medium">OS-1004</p>
                  <p className="text-muted-foreground text-xs">Placa Lógica Principal</p>
                </div>
                <div className="font-medium">R$ 1.850,00</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
