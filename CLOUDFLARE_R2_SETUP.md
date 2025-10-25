# Cloudflare R2 Setup Guide

Este guia explica como configurar o Cloudflare R2 para upload de imagens de produtos.

## Variáveis de Ambiente Necessárias

Configure as seguintes variáveis de ambiente no Railway:

\`\`\`env
CLOUDFLARE_R2_ACCOUNT_ID=your_account_id
CLOUDFLARE_R2_ACCESS_KEY_ID=your_access_key_id
CLOUDFLARE_R2_SECRET_ACCESS_KEY=your_secret_access_key
CLOUDFLARE_R2_BUCKET_NAME=your_bucket_name
CLOUDFLARE_R2_PUBLIC_URL=https://ssl-cdn-cloudflare.adsensecustomsearchads.com.br
CLOUDFLARE_R2_ENDPOINT=https://<account_id>.r2.cloudflarestorage.com
\`\`\`

## Como Obter as Credenciais

### 1. Account ID
- Acesse o [Cloudflare Dashboard](https://dash.cloudflare.com/)
- No menu lateral, clique em "R2"
- O Account ID está visível no canto superior direito

### 2. Access Key ID e Secret Access Key
- No dashboard do R2, clique em "Manage R2 API Tokens"
- Clique em "Create API Token"
- Dê um nome ao token (ex: "Jesus Pizza Fahrer Upload")
- Selecione as permissões: "Object Read & Write"
- Clique em "Create API Token"
- **IMPORTANTE**: Copie o Access Key ID e Secret Access Key imediatamente (não será mostrado novamente)

### 3. Bucket Name
- No dashboard do R2, clique em "Create bucket"
- Dê um nome ao bucket (ex: "jesus-pizza-fahrer-images")
- Selecione a região
- Clique em "Create bucket"

### 4. Public URL
- Configure um domínio customizado no R2 ou use o domínio público fornecido
- A URL pública será usada para acessar as imagens
- Formato: `https://ssl-cdn-cloudflare.adsensecustomsearchads.com.br`

### 5. Endpoint
- O endpoint segue o formato: `https://<account_id>.r2.cloudflarestorage.com`
- Substitua `<account_id>` pelo seu Account ID

## Estrutura de Arquivos

Os arquivos são salvos na seguinte estrutura:

\`\`\`
bucket/
└── jezus-pizza-fahrer/
    ├── 1234567890-margherita.jpg
    ├── 1234567891-prosciutto.jpg
    └── ...
\`\`\`

## URL Final das Imagens

As imagens terão URLs no formato:

\`\`\`
https://ssl-cdn-cloudflare.adsensecustomsearchads.com.br/jezus-pizza-fahrer/1234567890-margherita.jpg
\`\`\`

## Dependências

O projeto usa o AWS SDK S3 Client, que é compatível com Cloudflare R2:

\`\`\`json
{
  "@aws-sdk/client-s3": "3.917.0"
}
\`\`\`

Já está instalado no `package.json`.

## Testando o Upload

1. Faça login no admin: `/login`
2. Vá para "Produtos": `/admin/products`
3. Clique em "+ Adicionar Produto"
4. Preencha os campos e faça upload de uma imagem
5. Verifique se a URL da imagem foi salva corretamente no banco de dados
6. Acesse a URL da imagem no navegador para confirmar que está acessível

## Troubleshooting

### Erro: "Failed to upload file to R2"
- Verifique se todas as variáveis de ambiente estão configuradas corretamente
- Confirme que o Access Key ID e Secret Access Key estão corretos
- Verifique se o bucket existe e está acessível

### Erro: "Unauthorized"
- Verifique se o token de API tem as permissões corretas (Object Read & Write)
- Confirme que o token não expirou

### Imagem não carrega no navegador
- Verifique se o domínio público está configurado corretamente no R2
- Confirme que o bucket tem permissões públicas de leitura
- Verifique se a URL está correta no banco de dados

## Segurança

- **NUNCA** commite as credenciais no código
- Use variáveis de ambiente para todas as credenciais
- Rotacione os tokens de API periodicamente
- Configure CORS no bucket se necessário para acesso do frontend
