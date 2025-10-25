# Como Resetar a Senha do Admin

## Opção 1: Via SQL Direto (Recomendado)

Execute o script SQL no Railway:

\`\`\`sql
UPDATE users 
SET password_hash = '$2a$12$38Z6mqNqY9NXiaYhDBBdAushDVAfPMBWKlz/5Bf8W4kkznf17hsyy',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'admin@jesuspizzafahrer.ch';
\`\`\`

**Credenciais:**
- Email: `admin@jesuspizzafahrer.ch`
- Senha: `New2025`

## Opção 2: Gerar Nova Hash

Execute localmente:

\`\`\`bash
pnpm tsx scripts/generate-password-hash.ts
\`\`\`

Isso vai gerar uma nova hash bcrypt que você pode copiar e colar no SQL.

## Opção 3: Via API (Requer ADMIN_SECRET)

1. Adicione a variável de ambiente no Railway:
   \`\`\`
   ADMIN_SECRET=seu-secret-super-seguro-aqui
   \`\`\`

2. Faça uma requisição POST:

\`\`\`bash
curl -X POST https://seu-app.railway.app/api/admin/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@jesuspizzafahrer.ch",
    "newPassword": "New2025",
    "adminSecret": "seu-secret-super-seguro-aqui"
  }'
\`\`\`

## Importante sobre Hashes Bcrypt

- Hashes bcrypt sempre começam com `$2a$` ou `$2b$`
- Contêm caracteres especiais como `$`, `/`, `.`
- PostgreSQL aceita esses caracteres normalmente em campos VARCHAR
- O tamanho da hash é sempre 60 caracteres
- **NUNCA** remova o prefixo `$2a$12$` da hash

## Verificar se a Senha Está Correta

Execute no banco:

\`\`\`sql
SELECT 
  id, 
  email, 
  password_hash,
  LENGTH(password_hash) as hash_length,
  SUBSTRING(password_hash, 1, 4) as hash_prefix
FROM users 
WHERE email = 'admin@jesuspizzafahrer.ch';
\`\`\`

A hash deve:
- Ter 60 caracteres de comprimento
- Começar com `$2a$` ou `$2b$`
