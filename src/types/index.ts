export interface Customer {
  id: string;
  name: string;
  phone: string;
  company?: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  customer: Customer;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'general' | 'complaint';
  createdAt: string;
  updatedAt: string;
  serviceDate: string;
  assignedTo?: string;
  tags: string[];
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  avgResponseTime: string;
  customerSatisfaction: number;
}