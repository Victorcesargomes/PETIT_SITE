# PetitCrochet — Vitrine Digital Premium

Site institucional e catálogo premium para a marca **PetitCrochet**, com pedidos sob encomenda e painel administrativo completo.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS |
| Componentes | shadcn/ui (customizado) |
| Animações | Framer Motion |
| CMS / Admin | Payload CMS v3 |
| Banco de dados | PostgreSQL |
| Formulários | React Hook Form + Zod |
| Fontes | Inter, Playfair Display, Cormorant Garamond |

---

## Estrutura de Pastas

```
src/
├── app/
│   ├── (frontend)/           # Site público
│   │   ├── layout.tsx        # Header + Footer
│   │   ├── page.tsx          # Home
│   │   ├── sobre/
│   │   ├── catalogo/
│   │   │   └── [slug]/       # Página de produto
│   │   ├── colecoes/
│   │   │   └── [slug]/       # Página de coleção
│   │   ├── encomenda/        # Formulário de encomenda
│   │   ├── contato/
│   │   ├── privacidade/
│   │   └── termos/
│   ├── (payload)/            # Painel admin (Payload CMS)
│   │   └── admin/
│   └── api/
│       ├── [...slug]/        # Payload REST API
│       ├── encomenda/        # POST pedido
│       └── contato/          # POST contato
├── collections/              # Payload Collections
│   ├── Users.ts
│   ├── Products.ts
│   ├── Collections.ts
│   ├── Categories.ts
│   ├── CustomOrders.ts
│   ├── Contacts.ts
│   └── Media.ts
├── globals/
│   └── SiteSettings.ts       # Configurações globais
├── components/
│   ├── layout/               # Header, Footer
│   ├── home/                 # Seções da home
│   ├── catalog/              # Cards, grid, filtros
│   ├── product/              # Galeria, produtos relacionados
│   ├── order/                # Formulários
│   ├── common/               # Animações, badges
│   └── ui/                   # Componentes base (shadcn)
├── lib/
│   ├── payload.ts            # Helpers de query
│   ├── utils.ts              # Utilitários
│   └── validations.ts        # Schemas Zod
└── seed/
    └── index.ts              # Dados iniciais
```

---

## Pré-requisitos

- Node.js 20+
- PostgreSQL 14+
- npm ou pnpm

---

## Instalação e execução

### 1. Clone o repositório e instale as dependências

```bash
cd PETIT_SITE
npm install
```

### 2. Configure o banco de dados

Crie um banco PostgreSQL:

```sql
CREATE DATABASE petit_crochet;
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o `.env`:

```env
DATABASE_URI=postgresql://SEU_USUARIO:SUA_SENHA@localhost:5432/petit_crochet
PAYLOAD_SECRET=uma-chave-secreta-longa-e-aleatoria
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

### 4. Execute em desenvolvimento

```bash
npm run dev
```

O Payload CMS cria as tabelas automaticamente na primeira execução.

### 5. Popule o banco com dados de exemplo

Em outro terminal (após o servidor estar rodando):

```bash
npm run seed
```

Isso cria:
- Usuário admin
- 3 coleções (Essência, Brisa, Serena)
- 4 categorias
- 8 produtos de exemplo
- 3 pedidos sob encomenda de exemplo

---

## Acesso ao Painel Administrativo

**URL:** `http://localhost:3000/admin`

**Login:** `admin@petitcrochet.com.br`
**Senha:** `PetitCrochet@2025`

> ⚠️ Altere a senha imediatamente em produção.

---

## Páginas do site público

| Rota | Descrição |
|---|---|
| `/` | Home |
| `/catalogo` | Catálogo com filtros |
| `/catalogo/[slug]` | Página de produto |
| `/colecoes` | Listagem de coleções |
| `/colecoes/[slug]` | Página de coleção |
| `/sobre` | Sobre a marca |
| `/encomenda` | Formulário de encomenda |
| `/contato` | Contato |
| `/privacidade` | Política de privacidade |
| `/termos` | Termos de uso |

---

## Funcionalidades

### Site público
- ✅ Home editorial com hero animado, coleções e produtos em destaque
- ✅ Catálogo com filtros por categoria, coleção e disponibilidade
- ✅ Página de produto com galeria, variações, status de estoque
- ✅ Formulário de encomenda validado (React Hook Form + Zod)
- ✅ Página de coleções com imagem de capa editorial
- ✅ Botão flutuante de WhatsApp
- ✅ SEO com metadata dinâmica e Open Graph
- ✅ Animações suaves com Framer Motion
- ✅ Totalmente responsivo

### Painel Administrativo (Payload CMS)
- ✅ Login com roles (admin / editor / viewer)
- ✅ CRUD completo de produtos com galeria de imagens
- ✅ CRUD de coleções e categorias
- ✅ Controle de estoque com alertas de mínimo
- ✅ Gestão de pedidos sob encomenda com status
- ✅ Visualização de contatos e leads
- ✅ Upload de imagens com múltiplos tamanhos automáticos
- ✅ Configurações globais do site (logo, redes sociais, banners)
- ✅ Rich text para descrições longas

---

## Build para produção

```bash
npm run build
npm run start
```

---

## Variáveis de ambiente em produção

Além das já descritas, configure:

```env
DATABASE_URI=postgresql://...
PAYLOAD_SECRET=chave-muito-secreta-de-producao
NEXT_PUBLIC_SERVER_URL=https://seusite.com.br
NEXT_PUBLIC_SITE_URL=https://seusite.com.br
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

---

## Design System

A marca usa os seguintes tokens visuais:

| Token | Valor | Uso |
|---|---|---|
| `brand-cream` | `#F9F6F1` | Background principal |
| `brand-sand` | `#E8DDD0` | Bordas, fundos secundários |
| `brand-taupe` | `#A89080` | Labels, textos suaves |
| `brand-midnight` | `#1C1C2E` | Footer |
| `primary` (navy) | `#1A1A5E` | Texto principal, botões |

Fontes: **Cormorant Garamond** (display/headings), **Playfair Display** (serif), **Inter** (corpo de texto).

---

PetitCrochet® — Crochê Artesanal de Alto Padrão
