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
  razaoSocial: string
  nomeFantasia: string
  cnpj: string
  tipo: 'Cliente' | 'Fornecedor' | 'Laboratório' | 'Transportadora'
  nivelPreco: '1' | '2' | '3'
  vendedorId: string
  status: 'Ativo' | 'Inativo'
}

export const mockEmpresas: Empresa[] = [
  {
    id: '1',
    razaoSocial: 'Tech Solutions Ltda',
    nomeFantasia: 'Tech Solutions',
    cnpj: '12.345.678/0001-90',
    tipo: 'Cliente',
    nivelPreco: '1',
    vendedorId: '2',
    status: 'Ativo',
  },
  {
    id: '2',
    razaoSocial: 'Indústrias Master S.A.',
    nomeFantasia: 'Indústrias Master',
    cnpj: '98.765.432/0001-10',
    tipo: 'Fornecedor',
    nivelPreco: '2',
    vendedorId: '2',
    status: 'Ativo',
  },
  {
    id: '3',
    razaoSocial: 'Comércio Global ME',
    nomeFantasia: 'Global Store',
    cnpj: '45.678.901/0001-23',
    tipo: 'Transportadora',
    nivelPreco: '3',
    vendedorId: '1',
    status: 'Inativo',
  },
]

export interface OS {
  id: string
  empresa: string
  equipamento: string
  marca?: string
  modelo?: string
  numeroSerie?: string
  status: 'Aberta' | 'Em Reparo' | 'Aguardando Peça' | 'Concluída' | 'Entrada' | 'Finalizada'
  valor: number
  sellerId: string
  dataEntrada: string
}

export const mockOS: OS[] = [
  {
    id: 'OS-1001',
    empresa: 'Tech Solutions Ltda',
    equipamento: 'Motor AC 15HP',
    marca: 'WEG',
    modelo: 'W22',
    numeroSerie: '10293847',
    status: 'Aberta',
    valor: 1500,
    sellerId: '2',
    dataEntrada: '2023-10-01',
  },
  {
    id: 'OS-1002',
    empresa: 'Indústrias Master',
    equipamento: 'Bomba Hidráulica',
    marca: 'Rexroth',
    modelo: 'A10VSO',
    numeroSerie: 'SN-987654',
    status: 'Em Reparo',
    valor: 3200,
    sellerId: '2',
    dataEntrada: '2023-10-05',
  },
  {
    id: 'OS-1003',
    empresa: 'Comércio Global',
    equipamento: 'Painel de Controle',
    marca: 'Siemens',
    modelo: 'S7-1200',
    numeroSerie: 'S7-123456',
    status: 'Concluída',
    valor: 850,
    sellerId: '1',
    dataEntrada: '2023-09-20',
  },
  {
    id: 'OS-1004',
    empresa: 'Tech Solutions Ltda',
    equipamento: 'Inversor de Frequência',
    marca: 'Danfoss',
    modelo: 'FC-302',
    numeroSerie: 'DF-112233',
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
