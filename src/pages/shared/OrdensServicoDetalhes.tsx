import { useParams, useNavigate } from 'react-router-dom'
import { mockOS, mockEmpresas } from '@/lib/mock'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowLeft, Printer, Wrench, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Aberta: 'secondary',
  Entrada: 'secondary',
  'Em Reparo': 'default',
  'Aguardando Peça': 'destructive',
  Concluída: 'outline',
  Finalizada: 'outline',
}

export default function OrdensServicoDetalhes() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const os = mockOS.find((o) => o.id === id)

  if (!os) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 animate-fade-in-up">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">OS não encontrada</h2>
        <p className="text-slate-500 dark:text-slate-400">
          A Ordem de Serviço {id} não existe ou foi removida.
        </p>
        <Button onClick={() => navigate('/os')} variant="outline" className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para lista
        </Button>
      </div>
    )
  }

  const empresa = mockEmpresas.find(
    (e) => e.razaoSocial === os.empresa || e.nomeFantasia === os.empresa,
  )

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/os')} className="h-9 w-9">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-3">
              Detalhes da {os.id}
              <Badge variant={statusColors[os.status] || 'default'} className="text-sm shadow-sm">
                {os.status}
              </Badge>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Registrada em {new Date(os.dataEntrada).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none bg-white dark:bg-slate-950">
            <Printer className="mr-2 h-4 w-4" /> Imprimir
          </Button>
          <Button className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
            <Wrench className="mr-2 h-4 w-4" /> Atualizar Status
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
              <CardTitle className="text-lg">Informações do Equipamento</CardTitle>
              <CardDescription>Dados técnicos do item recebido para serviço.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Equipamento</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                    {os.equipamento}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Marca</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                    {os.marca || 'Não informada'}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Modelo</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                    {os.modelo || 'Não informado'}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">
                    Número de Série
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                    {os.numeroSerie || 'Não informado'}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
              <CardTitle className="text-lg">Histórico e Observações</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="flex gap-4 items-start relative">
                  <div className="absolute left-[19px] top-8 bottom-[-24px] w-px bg-slate-200 dark:bg-slate-800"></div>
                  <div className="relative z-10 bg-blue-100 dark:bg-blue-900/50 p-2.5 rounded-full text-blue-600 dark:text-blue-400 ring-4 ring-white dark:ring-slate-950">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      Entrada do Equipamento
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {new Date(os.dataEntrada).toLocaleDateString('pt-BR')} - Recebido para análise
                      inicial.
                    </p>
                  </div>
                </div>

                {os.status !== 'Entrada' && os.status !== 'Aberta' && (
                  <div className="flex gap-4 items-start relative">
                    {os.status !== 'Concluída' && os.status !== 'Finalizada' && (
                      <div className="absolute left-[19px] top-8 bottom-[-24px] w-px bg-slate-200 dark:bg-slate-800"></div>
                    )}
                    <div className="relative z-10 bg-slate-100 dark:bg-slate-800 p-2.5 rounded-full text-slate-600 dark:text-slate-400 ring-4 ring-white dark:ring-slate-950">
                      <Wrench className="h-4 w-4" />
                    </div>
                    <div className="pt-1">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        Orçamento Aprovado
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Início dos reparos autorizados pelo cliente.
                      </p>
                    </div>
                  </div>
                )}

                {os.status === 'Aguardando Peça' && (
                  <div className="flex gap-4 items-start relative">
                    <div className="relative z-10 bg-red-100 dark:bg-red-900/30 p-2.5 rounded-full text-red-600 dark:text-red-400 ring-4 ring-white dark:ring-slate-950">
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div className="pt-1">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        Aguardando Fornecedor
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Peça de reposição solicitada, aguardando entrega.
                      </p>
                    </div>
                  </div>
                )}

                {(os.status === 'Concluída' || os.status === 'Finalizada') && (
                  <div className="flex gap-4 items-start relative">
                    <div className="relative z-10 bg-green-100 dark:bg-green-900/30 p-2.5 rounded-full text-green-600 dark:text-green-400 ring-4 ring-white dark:ring-slate-950">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div className="pt-1">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        Serviço Concluído
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Equipamento reparado, testado e pronto para retirada.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
              <CardTitle className="text-lg">Cliente</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
                    {os.empresa}
                  </h4>
                  {empresa && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      CNPJ: {empresa.cnpj}
                    </p>
                  )}
                </div>
                <Separator className="bg-slate-100 dark:bg-slate-800" />
                {empresa ? (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Nível de Preço
                    </span>
                    <Badge
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                    >
                      Nível {empresa.nivelPreco}
                    </Badge>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 italic">
                    Detalhes adicionais do cliente não encontrados.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-blue-50/30 dark:bg-slate-900/30">
            <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <CardTitle className="text-lg">Valores Estimados</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Serviços Técnicos</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    R$ {(os.valor * 0.6).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Peças e Materiais</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    R$ {(os.valor * 0.4).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <Separator className="my-3 bg-slate-200 dark:bg-slate-700" />
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Total</span>
                  <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
                    R$ {os.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
