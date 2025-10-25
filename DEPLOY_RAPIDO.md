# Deploy Rápido no Railway

## Passos para Deploy

### 1. Remover o lockfile quebrado localmente
\`\`\`bash
del pnpm-lock.yaml
\`\`\`

### 2. Adicionar mudanças ao git
\`\`\`bash
git add .
git commit -m "Remove broken lockfile for Railway deploy"
git push
\`\`\`

### 3. No Railway Dashboard

1. Conecte seu repositório GitHub
2. O Railway vai detectar automaticamente o `nixpacks.toml`
3. Adicione as variáveis de ambiente:
   - `DATABASE_URL` - URL do PostgreSQL do Railway
   - `JWT_SECRET` - Uma string aleatória segura (ex: `sua-chave-secreta-muito-segura-aqui`)

### 4. Executar Scripts SQL

Após o primeiro deploy, conecte ao banco de dados PostgreSQL do Railway e execute os scripts na ordem:

1. `scripts/001_create_database_schema.sql`
2. `scripts/002_seed_initial_data.sql`

### 5. Acessar o Admin

- URL: `https://seu-app.railway.app/login`
- Email: `admin@jesuspizzafahrer.com`
- Senha: `admin123`

**IMPORTANTE:** Mude a senha após o primeiro login!

## O que o nixpacks.toml faz

O arquivo `nixpacks.toml` está configurado para:
- Deletar automaticamente qualquer lockfile quebrado
- Instalar dependências sem usar lockfile congelado
- Gerar um novo lockfile limpo durante o build

Isso resolve o problema do lockfile quebrado automaticamente no Railway.
