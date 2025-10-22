import { Ticket, Customer, DashboardStats } from '../types';

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'João Silva',
    phone: '(11) 99999-9999',
    company: 'Tech Corp'
  },
  {
    id: '2',
    name: 'Maria Santos',
    phone: '(11) 88888-8888',
    company: 'Design Studio'
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    phone: '(11) 77777-7777',
    company: 'StartUp Inc'
  },
  {
    id: '4',
    name: 'Ana Costa',
    phone: '(11) 66666-6666',
    company: 'Marketing Plus'
  },
  {
    id: '5',
    name: 'Carlos Mendes',
    phone: '(11) 55555-5555',
    company: 'Consultoria ABC'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Problema com login no sistema',
    description: 'Usuário não consegue acessar sua conta após atualização',
    customer: mockCustomers[0],
    status: 'open',
    priority: 'high',
    category: 'technical',
    createdAt: '2025-01-27T10:30:00Z',
    updatedAt: '2025-01-27T10:30:00Z',
    serviceDate: '2025-01-27T14:00:00',
    assignedTo: 'Carlos Mendes',
    tags: ['login', 'acesso', 'urgente']
  },
  {
    id: '2',
    title: 'Cobrança indevida na fatura',
    description: 'Cliente questiona valor cobrado no último período',
    customer: mockCustomers[1],
    status: 'in-progress',
    priority: 'medium',
    category: 'billing',
    createdAt: '2025-01-27T09:15:00Z',
    updatedAt: '2025-01-27T11:45:00Z',
    serviceDate: '2025-01-27T10:30:00',
    assignedTo: 'Ana Costa',
    tags: ['fatura', 'cobrança', 'financeiro']
  },
  {
    id: '3',
    title: 'Solicitação de nova funcionalidade',
    description: 'Cliente solicita implementação de relatórios personalizados',
    customer: mockCustomers[2],
    status: 'resolved',
    priority: 'low',
    category: 'general',
    createdAt: '2025-01-26T14:20:00Z',
    updatedAt: '2025-01-27T08:30:00Z',
    serviceDate: '2025-01-28T16:00:00',
    assignedTo: 'Bruno Lima',
    tags: ['funcionalidade', 'relatório', 'desenvolvimento']
  },
  {
    id: '4',
    title: 'Sistema lento para carregar dados',
    description: 'Performance degradada ao acessar dashboard principal',
    customer: mockCustomers[0],
    status: 'open',
    priority: 'urgent',
    category: 'technical',
    createdAt: '2025-01-27T13:45:00Z',
    updatedAt: '2025-01-27T13:45:00Z',
    serviceDate: '2025-01-27T09:00:00',
    assignedTo: 'Carlos Mendes',
    tags: ['performance', 'lentidão', 'dashboard']
  },
  {
    id: '5',
    title: 'Dúvida sobre funcionalidade de relatórios',
    description: 'Cliente precisa de ajuda para gerar relatório mensal',
    customer: mockCustomers[3],
    status: 'in-progress',
    priority: 'medium',
    category: 'general',
    createdAt: '2025-01-27T08:20:00Z',
    updatedAt: '2025-01-27T12:15:00Z',
    serviceDate: '2025-01-29T15:30:00',
    assignedTo: 'Ana Costa',
    tags: ['relatório', 'dúvida', 'suporte']
  },
  {
    id: '6',
    title: 'Erro ao processar pagamento',
    description: 'Sistema retorna erro 500 ao tentar processar pagamento via cartão',
    customer: mockCustomers[4],
    status: 'resolved',
    priority: 'high',
    category: 'billing',
    createdAt: '2025-01-26T16:30:00Z',
    updatedAt: '2025-01-27T09:45:00Z',
    serviceDate: '2025-01-30T11:00:00',
    assignedTo: 'Bruno Lima',
    tags: ['pagamento', 'erro', 'cartão']
  },
  {
    id: '7',
    title: 'Solicitação de integração com API externa',
    description: 'Cliente quer integrar sistema com plataforma de e-commerce',
    customer: mockCustomers[1],
    status: 'open',
    priority: 'low',
    category: 'technical',
    createdAt: '2025-01-27T14:10:00Z',
    updatedAt: '2025-01-27T14:10:00Z',
    serviceDate: '2025-01-28T13:00:00',
    assignedTo: 'Carlos Mendes',
    tags: ['integração', 'api', 'e-commerce']
  },
  {
    id: '8',
    title: 'Problema com backup automático',
    description: 'Backup diário não está sendo executado corretamente',
    customer: mockCustomers[2],
    status: 'in-progress',
    priority: 'high',
    category: 'technical',
    createdAt: '2025-01-27T07:45:00Z',
    updatedAt: '2025-01-27T13:20:00Z',
    serviceDate: '2025-01-31T08:00:00',
    assignedTo: 'Bruno Lima',
    tags: ['backup', 'automação', 'sistema']
  }
];

export const mockStats: DashboardStats = {
  totalTickets: 142,
  openTickets: 23,
  inProgressTickets: 15,
  resolvedTickets: 89,
  avgResponseTime: '2.5h',
  customerSatisfaction: 4.7
};