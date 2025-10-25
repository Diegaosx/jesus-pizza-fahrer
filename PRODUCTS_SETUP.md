# Configuração de Produtos / Products Setup

## Executar Scripts SQL / Run SQL Scripts

Execute os scripts SQL na ordem para criar a tabela de produtos e inserir os dados iniciais:

### 1. Criar Tabela de Produtos / Create Products Table
\`\`\`bash
# No Railway, vá para a aba "Data" do seu banco PostgreSQL
# Execute o script: scripts/004_create_products_table.sql
\`\`\`

### 2. Inserir Produtos Iniciais / Insert Initial Products
\`\`\`bash
# Execute o script: scripts/005_insert_initial_products.sql
\`\`\`

## Categorias de Produtos / Product Categories

- **PIZZAS** - Pizzas (32cm e 50cm)
- **BEBIDAS** - Bebidas (500ml e outras)
- **SALADA** - Saladas
- **EXTRAS** - Extras (Alho, Picante)
- **SOBREMESA** - Sobremesas

## Funcionalidades / Features

### Upload de Imagens / Image Upload
- Suporte a upload de imagens via Vercel Blob
- Imagens são armazenadas na nuvem
- Preview de imagens no formulário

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
- `POST /api/upload` - Upload de imagem (requer autenticação)

## Próximos Passos / Next Steps

1. Execute os scripts SQL no Railway
2. Acesse `/admin/products` no dashboard
3. Verifique se os produtos foram carregados
4. Teste criar/editar/excluir produtos
5. Teste upload de imagens
