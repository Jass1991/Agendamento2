/*
  # Sistema de Atendimentos - Schema Completo

  1. Novas Tabelas
    - `customers`
      - `id` (uuid, primary key)
      - `name` (text, obrigatório)
      - `email` (text, opcional)
      - `phone` (text, obrigatório)
      - `company` (text, opcional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `tickets`
      - `id` (uuid, primary key)
      - `title` (text, obrigatório)
      - `description` (text, obrigatório)
      - `customer_id` (uuid, foreign key)
      - `status` (enum: open, in-progress, resolved, closed)
      - `priority` (enum: low, medium, high, urgent)
      - `category` (enum: technical, billing, general, complaint)
      - `service_date` (timestamp, obrigatório)
      - `assigned_to` (text, opcional)
      - `tags` (text array)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Segurança
    - Habilitar RLS em todas as tabelas
    - Políticas para usuários autenticados lerem e modificarem dados
    - Índices para otimização de consultas

  3. Funcionalidades
    - Triggers para atualizar updated_at automaticamente
    - Constraints para validação de dados
    - Relacionamento entre customers e tickets
*/

-- Criar tipos enum
CREATE TYPE ticket_status AS ENUM ('open', 'in-progress', 'resolved', 'closed');
CREATE TYPE ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE ticket_category AS ENUM ('technical', 'billing', 'general', 'complaint');

-- Tabela de clientes
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text NOT NULL,
  company text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela de atendimentos
CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  status ticket_status DEFAULT 'open',
  priority ticket_priority DEFAULT 'medium',
  category ticket_category DEFAULT 'general',
  service_date timestamptz NOT NULL,
  assigned_to text,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_customers_updated_at 
  BEFORE UPDATE ON customers 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tickets_updated_at 
  BEFORE UPDATE ON tickets 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Índices para otimização
CREATE INDEX IF NOT EXISTS idx_tickets_customer_id ON tickets(customer_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_service_date ON tickets(service_date);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);

-- Habilitar Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para customers
CREATE POLICY "Usuários podem ver todos os clientes"
  ON customers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Usuários podem inserir clientes"
  ON customers
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Usuários podem atualizar clientes"
  ON customers
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Usuários podem deletar clientes"
  ON customers
  FOR DELETE
  TO authenticated
  USING (true);

-- Políticas RLS para tickets
CREATE POLICY "Usuários podem ver todos os atendimentos"
  ON tickets
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Usuários podem inserir atendimentos"
  ON tickets
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Usuários podem atualizar atendimentos"
  ON tickets
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Usuários podem deletar atendimentos"
  ON tickets
  FOR DELETE
  TO authenticated
  USING (true);

-- Inserir dados de exemplo
INSERT INTO customers (id, name, email, phone, company) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'João Silva', 'joao@email.com', '(11) 99999-9999', 'Tech Corp'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Maria Santos', 'maria@email.com', '(11) 88888-8888', 'Design Studio'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Pedro Oliveira', 'pedro@email.com', '(11) 77777-7777', 'StartUp Inc'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Ana Costa', 'ana@email.com', '(11) 66666-6666', 'Marketing Plus'),
  ('550e8400-e29b-41d4-a716-446655440005', 'Carlos Mendes', NULL, '(11) 55555-5555', 'Consultoria ABC')
ON CONFLICT (id) DO NOTHING;

-- Inserir atendimentos de exemplo
INSERT INTO tickets (id, title, description, customer_id, status, priority, category, service_date, assigned_to, tags) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Problema com login no sistema', 'Usuário não consegue acessar sua conta após atualização', '550e8400-e29b-41d4-a716-446655440001', 'open', 'high', 'technical', '2025-01-27T14:00:00Z', 'Carlos Mendes', ARRAY['login', 'acesso', 'urgente']),
  ('660e8400-e29b-41d4-a716-446655440002', 'Cobrança indevida na fatura', 'Cliente questiona valor cobrado no último período', '550e8400-e29b-41d4-a716-446655440002', 'in-progress', 'medium', 'billing', '2025-01-27T10:30:00Z', 'Ana Costa', ARRAY['fatura', 'cobrança', 'financeiro']),
  ('660e8400-e29b-41d4-a716-446655440003', 'Solicitação de nova funcionalidade', 'Cliente solicita implementação de relatórios personalizados', '550e8400-e29b-41d4-a716-446655440003', 'resolved', 'low', 'general', '2025-01-28T16:00:00Z', 'Bruno Lima', ARRAY['funcionalidade', 'relatório', 'desenvolvimento']),
  ('660e8400-e29b-41d4-a716-446655440004', 'Sistema lento para carregar dados', 'Performance degradada ao acessar dashboard principal', '550e8400-e29b-41d4-a716-446655440001', 'open', 'urgent', 'technical', '2025-01-27T09:00:00Z', 'Carlos Mendes', ARRAY['performance', 'lentidão', 'dashboard']),
  ('660e8400-e29b-41d4-a716-446655440005', 'Dúvida sobre funcionalidade de relatórios', 'Cliente precisa de ajuda para gerar relatório mensal', '550e8400-e29b-41d4-a716-446655440004', 'in-progress', 'medium', 'general', '2025-01-29T15:30:00Z', 'Ana Costa', ARRAY['relatório', 'dúvida', 'suporte']),
  ('660e8400-e29b-41d4-a716-446655440006', 'Erro ao processar pagamento', 'Sistema retorna erro 500 ao tentar processar pagamento via cartão', '550e8400-e29b-41d4-a716-446655440005', 'resolved', 'high', 'billing', '2025-01-30T11:00:00Z', 'Bruno Lima', ARRAY['pagamento', 'erro', 'cartão']),
  ('660e8400-e29b-41d4-a716-446655440007', 'Solicitação de integração com API externa', 'Cliente quer integrar sistema com plataforma de e-commerce', '550e8400-e29b-41d4-a716-446655440002', 'open', 'low', 'technical', '2025-01-28T13:00:00Z', 'Carlos Mendes', ARRAY['integração', 'api', 'e-commerce']),
  ('660e8400-e29b-41d4-a716-446655440008', 'Problema com backup automático', 'Backup diário não está sendo executado corretamente', '550e8400-e29b-41d4-a716-446655440003', 'in-progress', 'high', 'technical', '2025-01-31T08:00:00Z', 'Bruno Lima', ARRAY['backup', 'automação', 'sistema'])
ON CONFLICT (id) DO NOTHING;