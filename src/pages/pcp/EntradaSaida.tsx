import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowDownToLine, ArrowUpFromLine, Clock } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function EntradaSaida() {
  const handleAction = (type: string) => {
    toast({
      title: `Ação de ${type} iniciada`,
      description: 'Por favor, escaneie o código de barras ou digite o número da OS.',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Controle PCP</h2>
        <p className="text-muted-foreground">Registro rápido de entrada e saída de equipamentos.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Button
          className="h-32 text-xl bg-blue-600 hover:bg-blue-700 flex flex-col gap-2"
          onClick={() => handleAction('Entrada')}
        >
          <ArrowDownToLine className="h-8 w-8" />
          Registrar Entrada (Check-in)
        </Button>
        <Button
          variant="outline"
          className="h-32 text-xl border-green-600 text-green-700 hover:bg-green-50 flex flex-col gap-2"
          onClick={() => handleAction('Saída')}
        >
          <ArrowUpFromLine className="h-8 w-8" />
          Registrar Saída (Check-out)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" /> Log de Movimentação Recente
          </CardTitle>
          <CardDescription>Últimas entradas e saídas registradas na doca.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-full ${i % 2 === 0 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}
                  >
                    {i % 2 === 0 ? (
                      <ArrowUpFromLine className="h-4 w-4" />
                    ) : (
                      <ArrowDownToLine className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">OS-100{i + 4}</p>
                    <p className="text-sm text-muted-foreground">Motor Trifásico WEG</p>
                  </div>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium">{i % 2 === 0 ? 'Saída' : 'Entrada'}</p>
                  <p className="text-muted-foreground">Hoje, 14:{i}2</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
