# Debug do Sistema de Login

## Problema
O login não está funcionando - não mostra erro nem sucesso, apenas retorna 401.

## Passos para Diagnosticar

### 1. Verificar Variáveis de Ambiente

Certifique-se de que as seguintes variáveis estão configuradas no arquivo `.env.local`:

\`\`\`env
DATABASE_URL=postgresql://usuario:senha@host:porta/database
JWT_SECRET=sua-chave-secreta-aqui-minimo-32-caracteres
\`\`\`

### 2. Verificar Conexão com Banco de Dados

Execute o script de verificação:

\`\`\`bash
pnpm run check-db
\`\`\`

Este script vai verificar:
- ✅ Se a conexão com o banco está funcionando
- ✅ Se a tabela `users` existe
- ✅ Se o usuário admin existe

### 3. Criar Estrutura do Banco (se necessário)

Se o script acima mostrar que as tabelas não existem, execute os scripts SQL:

**No Railway:**
1. Vá para o seu projeto no Railway
2. Clique no serviço PostgreSQL
3. Vá em "Data" → "Query"
4. Execute os scripts na ordem:
   - `scripts/001_create_database_schema.sql`
   - `scripts/002_seed_initial_data.sql`

**Localmente (se tiver psql instalado):**
\`\`\`bash
psql $DATABASE_URL -f scripts/001_create_database_schema.sql
psql $DATABASE_URL -f scripts/002_seed_initial_data.sql
\`\`\`

### 4. Credenciais Padrão

Após executar os scripts de seed, use estas credenciais:

- **Email:** `admin@jesuspizzafahrer.ch`
- **Senha:** `admin123`

### 5. Ver Logs de Debug

Com os logs adicionados, você verá no console do navegador e no terminal do servidor:

**Console do Navegador (F12):**
\`\`\`
[v0] Login form submitted
[v0] Email: admin@jesuspizzafahrer.ch
[v0] Sending login request...
[v0] Response status: 200
[v0] Response data: {...}
\`\`\`

**Terminal do Servidor:**
\`\`\`
[v0] Login attempt started
[v0] Login attempt for email: admin@jesuspizzafahrer.ch
[v0] DATABASE_URL is configured
[v0] Querying database for user...
[v0] Query result: User found
[v0] User found: admin@jesuspizzafahrer.ch
[v0] Verifying password...
[v0] Password verification result: true
[v0] Creating JWT token...
[v0] JWT token created
[v0] Setting auth cookie...
[v0] Login successful
\`\`\`

### 6. Erros Comuns

**Erro: "DATABASE_URL not configured"**
- Solução: Adicione a variável DATABASE_URL no arquivo .env.local

**Erro: "Users table does not exist"**
- Solução: Execute os scripts SQL de criação do banco

**Erro: "Invalid credentials"**
- Solução: Verifique se o usuário admin foi criado (execute o script de seed)
- Ou tente resetar a senha executando novamente o script de seed

**Erro: "Internal server error"**
- Solução: Verifique os logs do servidor para ver o erro específico
- Pode ser problema de conexão com o banco ou JWT_SECRET não configurado

### 7. Resetar Senha do Admin

Se precisar resetar a senha do admin, execute este SQL:

\`\`\`sql
UPDATE users 
SET password_hash = '$2a$10$YourNewHashHere'
WHERE email = 'admin@jesuspizzafahrer.ch';
\`\`\`

Ou delete e recrie executando novamente o script de seed.

## Próximos Passos

Depois que o login funcionar:
1. Remova os console.log("[v0] ...") dos arquivos para produção
2. Configure as variáveis de ambiente no Railway
3. Faça deploy da aplicação
