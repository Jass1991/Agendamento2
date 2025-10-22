import { useState, useEffect } from 'react';
import { Customer } from '../types';
import { supabase, DatabaseCustomer } from '../lib/supabase';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  // Convert database customer to app customer
  const convertCustomer = (dbCustomer: DatabaseCustomer): Customer => ({
    id: dbCustomer.id,
    name: dbCustomer.name,
    phone: dbCustomer.phone,
    company: dbCustomer.company,
  });

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching customers:', error);
        return;
      }

      const convertedCustomers = data?.map(convertCustomer) || [];
      setCustomers(convertedCustomers);
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const addCustomer = async (customer: Omit<Customer, 'id'>) => {
    try {
      console.log('🔄 INICIANDO cadastro de cliente:', customer);
      
      // Check authentication status
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      console.log('👤 Status de autenticação:', user ? 'Autenticado' : 'Não autenticado');
      
      if (authError) {
        console.error('❌ Erro de autenticação:', authError);
      }
      
      // Verificar se o Supabase está configurado
      if (!supabase) {
        console.error('❌ Supabase não configurado!');
        alert('Erro: Banco de dados não configurado. Configure o Supabase primeiro.');
        return null;
      }
      
      console.log('📤 Enviando dados para o banco:', {
        name: customer.name,
        phone: customer.phone,
        company: customer.company || null,
      });
      
      const { data, error } = await supabase
        .from('customers')
        .insert([{
          name: customer.name,
          phone: customer.phone,
          company: customer.company || null,
        }])
        .select()
        .single();

      if (error) {
        console.error('❌ ERRO ao cadastrar cliente:', error);
        console.error('Detalhes do erro:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
          statusCode: error.statusCode
        });
        
        let errorMessage = 'Erro ao cadastrar cliente: ';
        if (error.code === 'PGRST116') {
          errorMessage += 'Tabela não encontrada. Verifique se as migrações foram executadas.';
        } else if (error.code === '42501') {
          errorMessage += 'Sem permissão. Execute a migração fix_rls_policies.sql no Supabase.';
        } else if (error.statusCode === 401) {
          errorMessage += 'Não autenticado. Verifique a configuração de autenticação.';
        } else {
          errorMessage += error.message;
        }
        
        alert(errorMessage);
        return null;
      }

      console.log('✅ Cliente cadastrado com sucesso:', data);
      const newCustomer = convertCustomer(data);
      setCustomers(prev => [newCustomer, ...prev]);
      return newCustomer;
    } catch (error) {
      console.error('❌ ERRO CRÍTICO ao cadastrar cliente:', error);
      alert('Erro crítico: ' + (error as Error).message);
      return null;
    }
  };

  const updateCustomer = async (id: string, updates: Partial<Customer>) => {
    try {
      console.log('Updating customer:', id, updates);
      
      const { data, error } = await supabase
        .from('customers')
        .update({
          name: updates.name,
          phone: updates.phone,
          company: updates.company || null
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating customer:', error);
        alert('Erro ao atualizar cliente: ' + error.message);
        return;
      }

      console.log('Customer updated successfully:', data);
      const updatedCustomer = convertCustomer(data);
      setCustomers(prev =>
        prev.map(customer =>
          customer.id === id ? updatedCustomer : customer
        )
      );
    } catch (error) {
      console.error('Error updating customer:', error);
      alert('Erro inesperado ao atualizar cliente');
    }
  };

  const deleteCustomer = async (id: string) => {
    try {
      console.log('Deleting customer:', id);
      
      const { error } = await supabase
        .from('customers')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting customer:', error);
        alert('Erro ao excluir cliente: ' + error.message);
        return;
      }

      console.log('Customer deleted successfully');
      setCustomers(prev => prev.filter(customer => customer.id !== id));
    } catch (error) {
      console.error('Error deleting customer:', error);
      alert('Erro inesperado ao excluir cliente');
    }
  };

  const getCustomerById = (id: string) => {
    return customers.find(customer => customer.id === id);
  };

  return {
    customers,
    loading,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    getCustomerById,
    refetch: fetchCustomers,
  };
};