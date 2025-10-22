@@ .. @@
  CREATE TABLE IF NOT EXISTS customers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
-    email text,
    phone text NOT NULL,
    company text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
  );

@@ .. @@
  -- Insert sample customers
  INSERT INTO customers (name, phone, company) VALUES
-  ('João Silva', '(11) 99999-9999', 'Tech Corp'),
-  ('Maria Santos', '(11) 88888-8888', 'Design Studio'),
-  ('Pedro Oliveira', '(11) 77777-7777', 'StartUp Inc'),
-  ('Ana Costa', '(11) 66666-6666', 'Marketing Plus'),
-  ('Carlos Mendes', '(11) 55555-5555', 'Consultoria ABC');
+    ('João Silva', '(11) 99999-9999', 'Tech Corp'),
+    ('Maria Santos', '(11) 88888-8888', 'Design Studio'),
+    ('Pedro Oliveira', '(11) 77777-7777', 'StartUp Inc'),
+    ('Ana Costa', '(11) 66666-6666', 'Marketing Plus'),
+    ('Carlos Mendes', '(11) 55555-5555', 'Consultoria ABC')
+  ON CONFLICT (id) DO NOTHING;