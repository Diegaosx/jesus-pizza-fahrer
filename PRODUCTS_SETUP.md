# Configuração de Produtos / Products Setup

## ⚠️ IMPORTANTE: Executar Scripts SQL na Ordem Correta

### 1. Migrar/Criar Tabela de Produtos / Migrate/Create Products Table
\`\`\`bash
# No Railway, vá para a aba "Data" do seu banco PostgreSQL
# Execute PRIMEIRO o script de migração: scripts/004_migrate_products_table.sql
# Este script irá dropar e recriar a tabela com a estrutura correta
\`\`\`

### 2. Inserir Produtos Iniciais / Insert Initial Products
\`\`\`bash
# DEPOIS execute o script de inserção: scripts/005_insert_initial_products.sql
# Este script irá inserir todos os 40+ produtos (pizzas, bebidas, saladas, extras, sobremesas)
\`\`\`

## Por que usar o script de migração? / Why use the migration script?

Se você receber o erro: `column "ingredients_de" of relation "products" does not exist`

Isso significa que a tabela `products` já existe mas não tem todas as colunas necessárias. O script `004_migrate_products_table.sql` resolve isso dropando e recriando a tabela com a estrutura completa.

## Categorias de Produtos / Product Categories

- **PIZZAS** - Pizzas (32cm e 50cm)
- **BEBIDAS** - Bebidas (500ml e outras)
- **SALADA** - Saladas
- **EXTRAS** - Extras (Alho, Picante)
- **SOBREMESA** - Sobremesas

## Funcionalidades / Features

### Upload de Imagens / Image Upload
- Suporte a upload de imagens via **Cloudflare R2**
- Imagens são armazenadas no bucket R2
- Preview de imagens no formulário
- URLs públicas geradas automaticamente
- Estrutura: `https://ssl-cdn-cloudflare.adsensecustomsearchads.com.br/jezus-pizza-fahrer/[filename]`

**Configuração necessária:**
- Configure as variáveis de ambiente do Cloudflare R2 (veja `CLOUDFLARE_R2_SETUP.md`)
- As credenciais devem estar no Railway em "Variables"

### Multilíngue / Multilingual
- Todos os produtos têm traduções em 3 idiomas (DE, EN, PT)
- Nomes, descrições e ingredientes traduzidos
- Interface do admin respeita o idioma selecionado

### Gerenciamento / Management
- Criar novos produtos
- Editar produtos existentes
- Excluir produtos
- Organizar por categoria
- Definir ordem de exibição
- Preços para tamanho normal e família (pizzas)

## Estrutura de Dados / Data Structure

\`\`\`typescript
interface Product {
  id: number
  name_de: string
  name_en: string
  name_pt: string
  description_de: string
  description_en: string
  description_pt: string
  ingredients_de: string
  ingredients_en: string
  ingredients_pt: string
  price: number
  price_family?: number  // Para pizzas tamanho família
  currency: string       // CHF
  category: string       // PIZZAS, BEBIDAS, etc.
  image_url?: string
  is_active: boolean
  display_order: number
  created_at: timestamp
  updated_at: timestamp
}
\`\`\`

## APIs Disponíveis / Available APIs

- `GET /api/products` - Listar todos os produtos ativos
- `POST /api/products` - Criar novo produto (requer autenticação)
- `GET /api/products/[id]` - Obter produto específico
- `PUT /api/products/[id]` - Atualizar produto (requer autenticação)
- `DELETE /api/products/[id]` - Excluir produto (requer autenticação)
- `POST /api/upload` - Upload de imagem para Cloudflare R2 (requer autenticação)

## Variáveis de Ambiente Necessárias / Required Environment Variables

### Cloudflare R2 (para upload de imagens)
\`\`\`env
CLOUDFLARE_R2_ACCOUNT_ID=your_account_id
CLOUDFLARE_R2_ACCESS_KEY_ID=your_access_key_id
CLOUDFLARE_R2_SECRET_ACCESS_KEY=your_secret_access_key
CLOUDFLARE_R2_BUCKET_NAME=your_bucket_name
CLOUDFLARE_R2_PUBLIC_URL=https://ssl-cdn-cloudflare.adsensecustomsearchads.com.br
CLOUDFLARE_R2_ENDPOINT=https://<account_id>.r2.cloudflarestorage.com
\`\`\`

**Veja o guia completo em `CLOUDFLARE_R2_SETUP.md`**

## Próximos Passos / Next Steps

1. Execute os scripts SQL no Railway
2. Configure as variáveis de ambiente do Cloudflare R2
3. Acesse `/admin/products` no dashboard
4. Verifique se os produtos foram carregados
5. Teste criar/editar/excluir produtos
6. Teste upload de imagens
