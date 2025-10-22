import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('🔧 SUPABASE CONFIG:');
console.log('URL:', supabaseUrl || 'MISSING');
console.log('Anon Key:', supabaseAnonKey ? 'Present ✅' : 'MISSING ❌');
console.log('Environment variables:', import.meta.env);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ ERRO: Variáveis de ambiente do Supabase não configuradas!');
  console.error('Configure o Supabase clicando no botão de configurações');
  throw new Error('Missing Supabase environment variables - Configure Supabase first!');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test connection and authentication
console.log('🔍 Testing Supabase connection and auth...');

// Check if we need to authenticate
const checkAuth = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  console.log('👤 Current user:', user ? `${user.email} (${user.id})` : 'Not authenticated');
  
  if (!user) {
    console.log('🔐 No user authenticated - attempting anonymous access...');
    // For development, we might need to sign in anonymously or create a user
    // This is just for testing - in production you'd have proper auth flow
  }
  
  return user;
};

checkAuth();

supabase.from('customers').select('*').limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error('❌ ERRO DE CONEXÃO/PERMISSÃO:', error);
      console.error('Possíveis causas:');
      console.error('1. Variáveis de ambiente não configuradas');
      console.error('2. Tabelas não criadas no banco');
      console.error('3. Políticas RLS bloqueando acesso (mais provável)');
      console.error('4. Usuário não autenticado');
      
      if (error.code === '42501') {
        console.error('🔒 ERRO RLS: Execute a migração fix_rls_policies.sql');
      }
    } else {
      console.log('✅ Conexão com Supabase OK!');
      console.log('📊 Dados de teste:', data);
    }
  })
  .catch(err => {
    console.error('❌ ERRO CRÍTICO:', err);
  });

// Test tickets table
supabase.from('tickets').select('*').limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error('❌ ERRO na tabela tickets:', error);
    } else {
      console.log('✅ Tabela tickets OK!');
    }
  });

// Types for database
export interface DatabaseCustomer {
  id: string;
  name: string;
  phone: string;
  company?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseTicket {
  id: string;
  title: string;
  description: string;
  customer_id: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'general' | 'complaint';
  service_date: string;
  assigned_to?: string;
  tags: string[];
  created_at: string;
  updated_at: string;
  customers?: DatabaseCustomer;
}