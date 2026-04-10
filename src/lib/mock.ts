export type Role = 'admin' | 'seller' | 'lab' | 'pcp'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar?: string
}

export const mockUsers: User[] = [
  { id: '1', name: 'Administrador', email: 'admin@os.com', role: 'admin' },
  { id: '2', name: 'João Vendedor', email: 'vendedor@os.com', role: 'seller' },
  { id: '3', name: 'Téc. Laboratório', email: 'lab@os.com', role: 'lab' },
  { id: '4', name: 'Controle PCP', email: 'pcp@os.com', role: 'pcp' },
]

export interface Empresa {
  id: string
  nome: string
  cnpj: string
  contato: string
  status: 'Ativa' | 'Inativa'
}

export const mockEmpresas: Empresa[] = [
  {
    id: '1',
    nome: 'Tech Solutions Ltda',
    cnpj: '12.345.678/0001-90',
    contato: 'Carlos Silva',
    status: 'Ativa',
  },
  {
    id: '2',
    nome: 'Indústrias Master',
    cnpj: '98.765.432/0001-10',
    contato: 'Ana Paula',
    status: 'Ativa',
  },
  {
    id: '3',
    nome: 'Comércio Global',
    cnpj: '45.678.901/0001-23',
    contato: 'Roberto Costa',
    status: 'Inativa',
  },
]

export interface OS {
  id: string
  empresa: string
  equipamento: string
  status: 'Aberta' | 'Em Reparo' | 'Aguardando Peça' | 'Concluída'
  valor: number
  sellerId: string
  dataEntrada: string
}

export const mockOS: OS[] = [
  {
    id: 'OS-1001',
    empresa: 'Tech Solutions Ltda',
    equipamento: 'Motor AC 15HP',
    status: 'Aberta',
    valor: 1500,
    sellerId: '2',
    dataEntrada: '2023-10-01',
  },
  {
    id: 'OS-1002',
    empresa: 'Indústrias Master',
    equipamento: 'Bomba Hidráulica',
    status: 'Em Reparo',
    valor: 3200,
    sellerId: '2',
    dataEntrada: '2023-10-05',
  },
  {
    id: 'OS-1003',
    empresa: 'Comércio Global',
    equipamento: 'Painel de Controle',
    status: 'Concluída',
    valor: 850,
    sellerId: '1',
    dataEntrada: '2023-09-20',
  },
  {
    id: 'OS-1004',
    empresa: 'Tech Solutions Ltda',
    equipamento: 'Inversor de Frequência',
    status: 'Aguardando Peça',
    valor: 4100,
    sellerId: '2',
    dataEntrada: '2023-10-10',
  },
]

export interface Cliente {
  id: string
  nome: string
  empresa: string
  email: string
  telefone: string
}

export const mockClientes: Cliente[] = [
  {
    id: '1',
    nome: 'Carlos Silva',
    empresa: 'Tech Solutions Ltda',
    email: 'carlos@tech.com',
    telefone: '(11) 99999-1111',
  },
  {
    id: '2',
    nome: 'Ana Paula',
    empresa: 'Indústrias Master',
    email: 'ana@master.com',
    telefone: '(11) 98888-2222',
  },
]
