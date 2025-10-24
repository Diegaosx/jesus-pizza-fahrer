# Railway Deploy Instructions

## Configuração do Build no Railway

O projeto está configurado para deploy no Railway com PostgreSQL. Siga estas instruções:

### 1. Configurar Variáveis de Ambiente

No Railway, adicione as seguintes variáveis de ambiente:

\`\`\`
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
NODE_ENV=production
\`\`\`

### 2. Configurar Comando de Build

No Railway, vá em **Settings** > **Build** e configure:

**Build Command:**
\`\`\`
pnpm run railway-build
\`\`\`

**Start Command:**
\`\`\`
pnpm start
\`\`\`

### 3. Desabilitar Frozen Lockfile

Se o Railway ainda tentar usar `--frozen-lockfile`, você pode:

**Opção A: Via Dashboard do Railway**
- Vá em Settings > Deploy
- Em "Custom Build Command", adicione: `pnpm install --no-frozen-lockfile && pnpm run build`

**Opção B: Via nixpacks.toml (já configurado)**
- O arquivo `nixpacks.toml` na raiz do projeto já está configurado para remover o lockfile e reinstalar

### 4. Executar Scripts SQL

Após o primeiro deploy bem-sucedido:

1. Conecte-se ao banco de dados PostgreSQL do Railway
2. Execute os scripts na ordem:
   - `scripts/001_create_database_schema.sql`
   - `scripts/002_seed_initial_data.sql`

### 5. Credenciais de Admin Padrão

Após executar os scripts, você pode fazer login com:
- **Email:** admin@jesuspizzafahrer.com
- **Senha:** Admin123!

**IMPORTANTE:** Altere a senha após o primeiro login!

### Troubleshooting

**Erro: "Broken lockfile"**
- Certifique-se de que o Build Command está usando `pnpm run railway-build`
- Ou use o comando customizado: `pnpm install --no-frozen-lockfile && pnpm run build`

**Erro: "node-gyp not found"**
- O arquivo `.npmrc` já está configurado para ignorar dependências opcionais nativas
- Certifique-se de que o arquivo `.npmrc` está commitado no repositório

**Erro de conexão com banco de dados**
- Verifique se a variável `DATABASE_URL` está configurada corretamente
- Certifique-se de que o banco PostgreSQL do Railway está ativo
- Verifique se os scripts SQL foram executados
