import { useEffect, useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isValidCNPJ, maskCNPJ } from '@/lib/utils'
import { Empresa, mockUsers } from '@/lib/mock'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Search, Loader2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const formSchema = z.object({
  razaoSocial: z.string().min(1, 'A Razão Social é obrigatória'),
  nomeFantasia: z.string().min(1, 'O Nome Fantasia é obrigatório'),
  cnpj: z.string().refine(isValidCNPJ, 'CNPJ inválido'),
  tipo: z.enum(['Cliente', 'Fornecedor', 'Laboratório', 'Transportadora']),
  nivelPreco: z.enum(['1', '2', '3']),
  vendedorId: z.string().min(1, 'O Vendedor é obrigatório'),
  status: z.enum(['Ativo', 'Inativo']),
})

export type EmpresaFormData = z.infer<typeof formSchema>

interface Props {
  initialData?: Empresa | null
  onSubmit: (data: EmpresaFormData) => void
}

export function EmpresaForm({ initialData, onSubmit }: Props) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const form = useForm<EmpresaFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      razaoSocial: '',
      nomeFantasia: '',
      cnpj: '',
      tipo: 'Cliente',
      nivelPreco: '1',
      vendedorId: '',
      status: 'Ativo',
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset(initialData)
    } else {
      form.reset({
        razaoSocial: '',
        nomeFantasia: '',
        cnpj: '',
        tipo: 'Cliente',
        nivelPreco: '1',
        vendedorId: '',
        status: 'Ativo',
      })
    }
  }, [initialData, form])

  const handleCnpjSearch = async () => {
    const cnpj = form.getValues('cnpj').replace(/\D/g, '')
    if (cnpj.length !== 14) {
      toast({ title: 'Atenção', description: 'CNPJ incompleto.', variant: 'destructive' })
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      form.setValue('razaoSocial', data.razao_social || '')
      form.setValue('nomeFantasia', data.nome_fantasia || data.razao_social || '')
      form.trigger(['razaoSocial', 'nomeFantasia'])
      toast({ title: 'Sucesso', description: 'Dados preenchidos automaticamente.' })
    } catch {
      toast({
        title: 'Erro',
        description: 'Não foi possível buscar os dados do CNPJ.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const sellers = mockUsers.filter((u) => ['admin', 'seller'].includes(u.role))

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="cnpj"
          render={({ field }) => (
            <FormItem>
              <FormLabel>CNPJ</FormLabel>
              <div className="flex gap-2">
                <FormControl>
                  <Input
                    placeholder="00.000.000/0000-00"
                    {...field}
                    onChange={(e) => field.onChange(maskCNPJ(e.target.value))}
                  />
                </FormControl>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCnpjSearch}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                  <span className="sr-only">Buscar CNPJ</span>
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="razaoSocial"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Razão Social</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="nomeFantasia"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome Fantasia</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="tipo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Cliente">Cliente</SelectItem>
                    <SelectItem value="Fornecedor">Fornecedor</SelectItem>
                    <SelectItem value="Laboratório">Laboratório</SelectItem>
                    <SelectItem value="Transportadora">Transportadora</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="nivelPreco"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nível de Preço</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1">Nível 1</SelectItem>
                    <SelectItem value="2">Nível 2</SelectItem>
                    <SelectItem value="3">Nível 3</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="vendedorId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vendedor</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um vendedor" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {sellers.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Ativo">Ativo</SelectItem>
                    <SelectItem value="Inativo">Inativo</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit">Salvar Empresa</Button>
        </div>
      </form>
    </Form>
  )
}
