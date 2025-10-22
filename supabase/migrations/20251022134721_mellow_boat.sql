/*
  # Sistema de Gerenciamento de Atendimentos

  1. New Tables
    - `customers`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `phone` (text, not null)
      - `company` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `tickets`
      - `id` (uuid, primary key)
      - `title` (text, not null)
      - `description` (text, not null)
      - `customer_id` (uuid, foreign key)
      - `status` (enum: open, in-progress, resolved, closed)
      - `priority` (enum: low, medium, high, urgent)
      - `category` (enum: technical, billing, general, complaint)
      - `service_date` (timestamp, not null)
      - `assigned_to` (text, optional)
      - `tags` (text array)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage all data

  3. Functions
    - Auto-update `updated_at` timestamp on record changes

  4. Sample Data
    - Pre-populate with example customers and tickets
*/

-- Create enum types
CREATE TYPE IF NOT EXISTS ticket_status AS ENUM ('open', 'in-progress', 'resolved', 'closed');
CREATE TYPE IF NOT EXISTS ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE IF NOT EXISTS ticket_category AS ENUM ('technical', 'billing', 'general', 'complaint');

-- Create function to update updated_at timestamp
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
CREATE POLICY IF NOT EXISTS "Usuários podem ver todos os clientes"
  ON customers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY IF NOT EXISTS "Usuários podem inserir clientes"
  ON customers FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Usuários podem atualizar clientes"
  ON customers FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Usuários podem deletar clientes"
  ON customers FOR DELETE
  TO authenticated
  USING (true);

-- Create policies for tickets
CREATE POLICY IF NOT EXISTS "Usuários podem ver todos os atendimentos"
  ON tickets FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY IF NOT EXISTS "Usuários podem inserir atendimentos"
  ON tickets FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Usuários podem atualizar atendimentos"
  ON tickets FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY IF NOT EXISTS "Usuários podem deletar atendimentos"
  ON tickets FOR DELETE
  TO authenticated
  USING (true);

-- Create triggers for updated_at
CREATE TRIGGER IF NOT EXISTS update_customers_updated_at
  BEFORE UPDATE ON customers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER IF NOT EXISTS update_tickets_updated_at
  BEFORE UPDATE ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(name);
CREATE INDEX IF NOT EXISTS idx_tickets_customer_id ON tickets(customer_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_service_date ON tickets(service_date);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at);

-- Insert sample customers
INSERT INTO customers (name, phone, company) VALUES
  ('João Silva', '(11) 99999-9999', 'Tech Corp'),
  ('Maria Santos', '(11) 88888-8888', 'Design Studio'),
  ('Pedro Oliveira', '(11) 77777-7777', 'StartUp Inc'),
  ('Ana Costa', '(11) 66666-6666', 'Marketing Plus'),
  ('Carlos Mendes', '(11) 55555-5555', 'Consultoria ABC')
ON CONFLICT (id) DO NOTHING;

-- Insert sample tickets (using customer IDs from above)
DO $$
DECLARE
  customer_joao uuid;
  customer_maria uuid;
  customer_pedro uuid;
  customer_ana uuid;
  customer_carlos uuid;
BEGIN
  -- Get customer IDs
  SELECT id INTO customer_joao FROM customers WHERE name = 'João Silva' LIMIT 1;
  SELECT id INTO customer_maria FROM customers WHERE name = 'Maria Santos' LIMIT 1;
  SELECT id INTO customer_pedro FROM customers WHERE name = 'Pedro Oliveira' LIMIT 1;
  SELECT id INTO customer_ana FROM customers WHERE name = 'Ana Costa' LIMIT 1;
  SELECT id INTO customer_carlos FROM customers WHERE name = 'Carlos Mendes' LIMIT 1;

  -- Insert sample tickets
  INSERT INTO tickets (title, description, customer_id, status, priority, category, service_date, assigned_to, tags) VALUES
    ('Problema com login no sistema', 'Usuário não consegue acessar sua conta após atualização', customer_joao, 'open', 'high', 'technical', '2025-01-27 14:00:00', 'Carlos Mendes', ARRAY['login', 'acesso', 'urgente']),
    ('Cobrança indevida na fatura', 'Cliente questiona valor cobrado no último período', customer_maria, 'in-progress', 'medium', 'billing', '2025-01-27 10:30:00', 'Ana Costa', ARRAY['fatura', 'cobrança', 'financeiro']),
    ('Solicitação de nova funcionalidade', 'Cliente solicita implementação de relatórios personalizados', customer_pedro, 'resolved', 'low', 'general', '2025-01-28 16:00:00', 'Bruno Lima', ARRAY['funcionalidade', 'relatório', 'desenvolvimento']),
    ('Sistema lento para carregar dados', 'Performance degradada ao acessar dashboard principal', customer_joao, 'open', 'urgent', 'technical', '2025-01-27 09:00:00', 'Carlos Mendes', ARRAY['performance', 'lentidão', 'dashboard']),
    ('Dúvida sobre funcionalidade de relatórios', 'Cliente precisa de ajuda para gerar relatório mensal', customer_ana, 'in-progress', 'medium', 'general', '2025-01-29 15:30:00', 'Ana Costa', ARRAY['relatório', 'dúvida', 'suporte']),
    ('Erro ao processar pagamento', 'Sistema retorna erro 500 ao tentar processar pagamento via cartão', customer_carlos, 'resolved', 'high', 'billing', '2025-01-30 11:00:00', 'Bruno Lima', ARRAY['pagamento', 'erro', 'cartão']),
    ('Solicitação de integração com API externa', 'Cliente quer integrar sistema com plataforma de e-commerce', customer_maria, 'open', 'low', 'technical', '2025-01-28 13:00:00', 'Carlos Mendes', ARRAY['integração', 'api', 'e-commerce']),
    ('Problema com backup automático', 'Backup diário não está sendo executado corretamente', customer_pedro, 'in-progress', 'high', 'technical', '2025-01-31 08:00:00', 'Bruno Lima', ARRAY['backup', 'automação', 'sistema'])
  ON CONFLICT (id) DO NOTHING;
END $$;