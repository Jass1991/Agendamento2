import { useState, useEffect } from 'react';
import { Ticket, Customer } from '../types';
import { supabase, DatabaseTicket, DatabaseCustomer } from '../lib/supabase';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  // Convert database ticket to app ticket
  const convertTicket = (dbTicket: DatabaseTicket): Ticket => ({
    id: dbTicket.id,
    title: dbTicket.title,
    description: dbTicket.description,
    customer: {
      id: dbTicket.customers?.id || dbTicket.customer_id,
      name: dbTicket.customers?.name || 'Cliente não encontrado',
      phone: dbTicket.customers?.phone || '',
      company: dbTicket.customers?.company,
    },
    status: dbTicket.status,
    priority: dbTicket.priority,
    category: dbTicket.category,
    serviceDate: dbTicket.service_date,
    assignedTo: dbTicket.assigned_to,
    tags: dbTicket.tags || [],
    createdAt: dbTicket.created_at,
    updatedAt: dbTicket.updated_at,
  });

  const fetchTickets = async () => {
    try {
      console.log('🔄 Buscando atendimentos...');
      setLoading(true);
      const { data, error } = await supabase
        .from('tickets')
        .select(`
          *,
          customers (
            id,
            name,
            phone,
            company
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching tickets:', error);
        console.error('Detalhes do erro:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        return;
      }

      console.log('✅ Dados recebidos do banco:', data);
      const convertedTickets = data?.map(convertTicket) || [];
      console.log('✅ Atendimentos convertidos:', convertedTickets);
      setTickets(convertedTickets);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      console.error('Erro crítico ao buscar atendimentos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const addTicket = async (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      console.log('🔄 INICIANDO cadastro de atendimento:', ticket);
      
      // Verificar se o Supabase está configurado
      if (!supabase) {
        console.error('❌ Supabase não configurado!');
        alert('Erro: Banco de dados não configurado. Configure o Supabase primeiro.');
        return;
      }
      
      // First, check if customer exists, if not create it
      let customerId = ticket.customer.id;
      
      if (!customerId || customerId === 'new') {
        console.log('🔄 Criando novo cliente:', ticket.customer);
        const { data: customerData, error: customerError } = await supabase
          .from('customers')
          .insert([{
            name: ticket.customer.name,
            phone: ticket.customer.phone,
            company: ticket.customer.company || null,
          }])
          .select()
          .single();

        if (customerError) {
          console.error('❌ ERRO ao criar cliente:', customerError);
          alert('Erro ao criar cliente: ' + customerError.message);
          return;
        }

        console.log('✅ Cliente criado:', customerData);
        customerId = customerData.id;
      }

      console.log('🔄 Criando atendimento com customer_id:', customerId);
      const { data, error } = await supabase
        .from('tickets')
        .insert([{
          title: ticket.title,
          description: ticket.description,
          customer_id: customerId,
          status: ticket.status,
          priority: ticket.priority,
          category: ticket.category,
          service_date: ticket.serviceDate,
          assigned_to: ticket.assignedTo || null,
          tags: ticket.tags || [],
        }])
        .select(`
          *,
          customers (
            id,
            name,
            phone,
            company
          )
        `)
        .single();

      if (error) {
        console.error('❌ ERRO ao criar atendimento:', error);
        console.error('Detalhes do erro:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        
        let errorMessage = 'Erro ao criar atendimento: ';
        if (error.code === 'PGRST116') {
          errorMessage += 'Tabela não encontrada. Verifique se as migrações foram executadas.';
        } else if (error.code === '42501') {
          errorMessage += 'Sem permissão. Verifique as políticas RLS.';
        } else {
          errorMessage += error.message;
        }
        
        alert(errorMessage);
        return;
      }

      console.log('✅ Atendimento criado com sucesso:', data);
      const newTicket = convertTicket(data);
      setTickets(prev => [newTicket, ...prev]);
    } catch (error) {
      console.error('❌ ERRO CRÍTICO ao criar atendimento:', error);
      alert('Erro crítico: ' + (error as Error).message);
    }
  };

  const updateTicket = async (id: string, updates: Partial<Ticket>) => {
    try {
      const updateData: any = {};
      
      if (updates.title !== undefined) updateData.title = updates.title;
      if (updates.description !== undefined) updateData.description = updates.description;
      if (updates.status !== undefined) updateData.status = updates.status;
      if (updates.priority !== undefined) updateData.priority = updates.priority;
      if (updates.category !== undefined) updateData.category = updates.category;
      if (updates.serviceDate !== undefined) updateData.service_date = updates.serviceDate;
      if (updates.assignedTo !== undefined) updateData.assigned_to = updates.assignedTo || null;
      if (updates.tags !== undefined) updateData.tags = updates.tags || [];

      const { data, error } = await supabase
        .from('tickets')
        .update(updateData)
        .eq('id', id)
        .select(`
          *,
          customers (
            id,
            name,
            phone,
            company
          )
        `)
        .single();

      if (error) {
        console.error('Error updating ticket:', error);
        return;
      }

      const updatedTicket = convertTicket(data);
      setTickets(prev =>
        prev.map(ticket =>
          ticket.id === id ? updatedTicket : ticket
        )
      );
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  };

  const deleteTicket = async (id: string) => {
    try {
      const { error } = await supabase
        .from('tickets')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting ticket:', error);
        return;
      }

      setTickets(prev => prev.filter(ticket => ticket.id !== id));
    } catch (error) {
      console.error('Error deleting ticket:', error);
    }
  };

  return {
    tickets,
    loading,
    addTicket,
    updateTicket,
    deleteTicket,
    refetch: fetchTickets,
  };
};