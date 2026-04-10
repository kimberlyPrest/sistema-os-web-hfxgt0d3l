import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'

const dataPie = [
  { name: 'Abertas', value: 15 },
  { name: 'Em Reparo', value: 45 },
  { name: 'Aguardando Peça', value: 10 },
  { name: 'Concluídas', value: 30 },
]

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
]

export default function Relatorios() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Relatórios Gerenciais</h2>
        <p className="text-muted-foreground">Análise visual de dados e performance.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de OSs por Status</CardTitle>
            <CardDescription>Visão atualizada da fila de produção</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8">
            <ChartContainer config={{}} className="h-[300px] w-full">
              <PieChart>
                <Pie
                  data={dataPie}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas do Laboratório</CardTitle>
            <CardDescription>KPIs de reparo deste mês</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="space-y-1">
                <p className="font-medium">Tempo Médio de Reparo (TMR)</p>
                <p className="text-sm text-muted-foreground">De equipamentos na bancada</p>
              </div>
              <div className="font-bold text-xl text-primary">3.2 dias</div>
            </div>
            <div className="flex items-center justify-between border-b pb-4">
              <div className="space-y-1">
                <p className="font-medium">Índice de Retorno (Garantia)</p>
                <p className="text-sm text-muted-foreground">Retornos em até 90 dias</p>
              </div>
              <div className="font-bold text-xl text-green-600">1.8%</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Peças Substituídas</p>
                <p className="text-sm text-muted-foreground">Total de itens requisitados</p>
              </div>
              <div className="font-bold text-xl">412 unid.</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
