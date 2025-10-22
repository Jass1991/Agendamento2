/*
  # Sistema de Gerenciamento de Atendimentos

  1. New Tables
    - `customers`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `phone` (text, required)
      - `company` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `tickets`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text, required)
      - `customer_id` (uuid, foreign key)
      - `status` (enum: open, in-progress, resolved, closed)
      - `priority` (enum: low, medium, high, urgent)
      - `category` (enum: technical, billing, general, complaint)
      - `service_date` (timestamp, required)
      - `assigned_to` (text, optional)
      - `tags` (text array)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage all data

  3. Performance
    - Add indexes for frequently queried columns
    - Add triggers for automatic updated_at timestamps
*/

-- Create custom types
CREATE TYPE ticket_status AS ENUM ('open', 'in-progress', 'resolved', 'closed');
CREATE TYPE ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE ticket_category AS ENUM ('technical', 'billing', 'general', 'complaint');

-- Create function for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  company text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create tickets table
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

-- Enable Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Create policies for customers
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

-- Create policies for tickets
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

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(name);
CREATE INDEX IF NOT EXISTS idx_tickets_customer_id ON tickets(customer_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_service_date ON tickets(service_date);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at);

-- Create triggers for updated_at
CREATE TRIGGER update_customers_updated_at
  BEFORE UPDATE ON customers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tickets_updated_at
  BEFORE UPDATE ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample customers
INSERT INTO customers (name, phone, company) VALUES
  ('João Silva', '(11) 99999-9999', 'Tech Corp'),
  ('Maria Santos', '(11) 88888-8888', 'Design Studio'),
  ('Pedro Oliveira', '(11) 77777-7777', 'StartUp Inc'),
  ('Ana Costa', '(11) 66666-6666', 'Marketing Plus'),
  ('Carlos Mendes', '(11) 55555-5555', 'Consultoria ABC');

-- Insert sample tickets
INSERT INTO tickets (title, description, customer_id, status, priority, category, service_date, assigned_to, tags) VALUES
  (
    'Problema com login no sistema',
    'Usuário não consegue acessar sua conta após atualização',
    (SELECT id FROM customers WHERE name = 'João Silva'),
    'open',
    'high',
    'technical',
    '2025-01-27T14:00:00',
    'Carlos Mendes',
    ARRAY['login', 'acesso', 'urgente']
  ),
  (
    'Cobrança indevida na fatura',
    'Cliente questiona valor cobrado no último período',
    (SELECT id FROM customers WHERE name = 'Maria Santos'),
    'in-progress',
    'medium',
    'billing',
    '2025-01-27T10:30:00',
    'Ana Costa',
    ARRAY['fatura', 'cobrança', 'financeiro']
  ),
  (
    'Solicitação de nova funcionalidade',
    'Cliente solicita implementação de relatórios personalizados',
    (SELECT id FROM customers WHERE name = 'Pedro Oliveira'),
    'resolved',
    'low',
    'general',
    '2025-01-28T16:00:00',
    'Bruno Lima',
    ARRAY['funcionalidade', 'relatório', 'desenvolvimento']
  ),
  (
    'Sistema lento para carregar dados',
    'Performance degradada ao acessar dashboard principal',
    (SELECT id FROM customers WHERE name = 'João Silva'),
    'open',
    'urgent',
    'technical',
    '2025-01-27T09:00:00',
    'Carlos Mendes',
    ARRAY['performance', 'lentidão', 'dashboard']
  ),
  (
    'Dúvida sobre funcionalidade de relatórios',
    'Cliente precisa de ajuda para gerar relatório mensal',
    (SELECT id FROM customers WHERE name = 'Ana Costa'),
    'in-progress',
    'medium',
    'general',
    '2025-01-29T15:30:00',
    'Ana Costa',
    ARRAY['relatório', 'dúvida', 'suporte']
  ),
  (
    'Erro ao processar pagamento',
    'Sistema retorna erro 500 ao tentar processar pagamento via cartão',
    (SELECT id FROM customers WHERE name = 'Carlos Mendes'),
    'resolved',
    'high',
    'billing',
    '2025-01-30T11:00:00',
    'Bruno Lima',
    ARRAY['pagamento', 'erro', 'cartão']
  ),
  (
    'Solicitação de integração com API externa',
    'Cliente quer integrar sistema com plataforma de e-commerce',
    (SELECT id FROM customers WHERE name = 'Maria Santos'),
    'open',
    'low',
    'technical',
    '2025-01-28T13:00:00',
    'Carlos Mendes',
    ARRAY['integração', 'api', 'e-commerce']
  ),
  (
    'Problema com backup automático',
    'Backup diário não está sendo executado corretamente',
    (SELECT id FROM customers WHERE name = 'Pedro Oliveira'),
    'in-progress',
    'high',
    'technical',
    '2025-01-31T08:00:00',
    'Bruno Lima',
    ARRAY['backup', 'automação', 'sistema']
  );