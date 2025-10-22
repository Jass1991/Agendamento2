/*
  # Corrigir Políticas RLS

  1. Remove políticas existentes que podem estar causando conflitos
  2. Cria novas políticas permissivas para usuários autenticados
  3. Permite operações CRUD completas para desenvolvimento
*/

-- Remove políticas existentes da tabela customers
DROP POLICY IF EXISTS "Enable all operations for anon users on customers" ON customers;
DROP POLICY IF EXISTS "Enable all operations for authenticated users on customers" ON customers;
DROP POLICY IF EXISTS "Usuários podem ver todos os clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem inserir clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem atualizar clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem deletar clientes" ON customers;

-- Remove políticas existentes da tabela tickets
DROP POLICY IF EXISTS "Enable all operations for anon users on tickets" ON tickets;
DROP POLICY IF EXISTS "Enable all operations for authenticated users on tickets" ON tickets;
DROP POLICY IF EXISTS "Usuários podem ver todos os atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem inserir atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem atualizar atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem deletar atendimentos" ON tickets;

-- Cria políticas permissivas para customers
CREATE POLICY "Enable all operations for authenticated users on customers"
  ON customers
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Cria políticas permissivas para tickets
CREATE POLICY "Enable all operations for authenticated users on tickets"
  ON tickets
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Também permite acesso para usuários anônimos (para desenvolvimento)
CREATE POLICY "Enable all operations for anon users on customers"
  ON customers
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Enable all operations for anon users on tickets"
  ON tickets
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- Verifica se as políticas foram criadas
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('customers', 'tickets');