/*
  # Corrigir Políticas RLS

  1. Políticas Atualizadas
    - Permitir inserção para usuários autenticados
    - Permitir leitura, atualização e exclusão
    - Políticas mais permissivas para desenvolvimento

  2. Segurança
    - RLS habilitado em ambas as tabelas
    - Acesso completo para usuários autenticados
    - Bloqueio para usuários não autenticados
*/

-- Remover políticas existentes se houver
DROP POLICY IF EXISTS "Users can read own data" ON customers;
DROP POLICY IF EXISTS "Usuários podem ver todos os clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem inserir clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem atualizar clientes" ON customers;
DROP POLICY IF EXISTS "Usuários podem deletar clientes" ON customers;

DROP POLICY IF EXISTS "Users can read own data" ON tickets;
DROP POLICY IF EXISTS "Usuários podem ver todos os atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem inserir atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem atualizar atendimentos" ON tickets;
DROP POLICY IF EXISTS "Usuários podem deletar atendimentos" ON tickets;

-- Políticas para a tabela customers
CREATE POLICY "Enable all access for authenticated users" ON customers
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Políticas para a tabela tickets
CREATE POLICY "Enable all access for authenticated users" ON tickets
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Garantir que RLS está habilitado
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Política adicional para acesso público (caso necessário para desenvolvimento)
-- Descomente as linhas abaixo se quiser permitir acesso sem autenticação

-- CREATE POLICY "Enable all access for anonymous users" ON customers
--   FOR ALL
--   TO anon
--   USING (true)
--   WITH CHECK (true);

-- CREATE POLICY "Enable all access for anonymous users" ON tickets
--   FOR ALL
--   TO anon
--   USING (true)
--   WITH CHECK (true);