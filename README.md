# CRUD NestJS API

API RESTful completa construída com NestJS, TypeORM e PostgreSQL. Projeto de estudo que implementa operações CRUD com múltiplas entidades, relacionamentos, paginação, filtros e documentação Swagger.

## 🚀 Tecnologias

- **NestJS** v11 - Framework Node.js
- **TypeORM** - ORM para TypeScript
- **PostgreSQL** - Banco de dados relacional
- **Swagger** - Documentação da API
- **class-validator** - Validação de DTOs

## 📋 Funcionalidades

### Módulos
- **Users** - Gerenciamento de usuários com perfil
- **Products** - Catálogo de produtos com categorias
- **Categories** - Categorização de produtos
- **Orders** - Pedidos com itens

### Recursos Implementados
- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Soft Delete (exclusão lógica)
- ✅ Paginação com metadados
- ✅ Filtros de busca (nome, preço, categoria)
- ✅ Validação de dados com DTOs
- ✅ Documentação Swagger

### Relacionamentos
- **1:N** - Category → Products (uma categoria tem muitos produtos)
- **N:N** - Order ↔ Products (via OrderItems)
- **1:1** - User ↔ Profile

## 🛠️ Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/crud-nestjs.git
cd crud-nestjs

# Instalar dependências
npm install
```

## ⚙️ Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha_aqui
DB_DATABASE=crud_nestjs
```

Certifique-se de ter o PostgreSQL instalado e criar o banco de dados:

```sql
CREATE DATABASE crud_nestjs;
```

## 🚀 Executando

```bash
# Desenvolvimento (watch mode)
npm run start:dev

# Produção
npm run start:prod
```

## 📖 Documentação da API

Após iniciar o servidor, acesse a documentação Swagger:

```
http://localhost:3000/api
```

## 📁 Estrutura do Projeto

```
src/
├── common/
│   └── dto/
│       └── pagination.dto.ts
├── users/
│   ├── dto/
│   ├── entities/
│   │   ├── user.entity.ts
│   │   └── profile.entity.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── products/
│   ├── dto/
│   ├── entities/
│   │   └── product.entity.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── categories/
│   ├── dto/
│   ├── entities/
│   │   └── category.entity.ts
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
├── orders/
│   ├── dto/
│   ├── entities/
│   │   ├── order.entity.ts
│   │   └── order-item.entity.ts
│   ├── orders.controller.ts
│   ├── orders.service.ts
│   └── orders.module.ts
├── app.module.ts
└── main.ts
```

## 🔗 Endpoints

### Users
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /users | Criar usuário |
| GET | /users | Listar usuários |
| GET | /users/:id | Buscar usuário |
| PATCH | /users/:id | Atualizar usuário |
| DELETE | /users/:id | Remover usuário (soft delete) |
| PATCH | /users/:id/restore | Restaurar usuário |
| POST | /users/:id/profile | Criar perfil |
| GET | /users/:id/profile | Buscar perfil |
| PATCH | /users/:id/profile | Atualizar perfil |

### Products
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /products | Criar produto |
| GET | /products | Listar produtos (com filtros e paginação) |
| GET | /products/:id | Buscar produto |
| PATCH | /products/:id | Atualizar produto |
| DELETE | /products/:id | Remover produto (soft delete) |
| PATCH | /products/:id/restore | Restaurar produto |

**Query params para filtros:**
- `name` - Filtrar por nome
- `minPrice` / `maxPrice` - Filtrar por faixa de preço
- `categoryId` - Filtrar por categoria
- `page` / `limit` - Paginação

### Categories
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /categories | Criar categoria |
| GET | /categories | Listar categorias |
| GET | /categories/:id | Buscar categoria |
| PATCH | /categories/:id | Atualizar categoria |
| DELETE | /categories/:id | Remover categoria (soft delete) |
| PATCH | /categories/:id/restore | Restaurar categoria |

### Orders
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /orders | Criar pedido |
| GET | /orders | Listar pedidos |
| GET | /orders?status=pending | Filtrar por status |
| GET | /orders/:id | Buscar pedido |
| PATCH | /orders/:id | Atualizar pedido |
| DELETE | /orders/:id | Remover pedido (soft delete) |
| PATCH | /orders/:id/restore | Restaurar pedido |

## 📝 Próximos Passos (Nível Avançado)

- [ ] Autenticação JWT
- [ ] Guards e decoradores customizados
- [ ] Controle de acesso por roles (RBAC)
- [ ] Hash de senhas com bcrypt

## 📄 Licença

Este projeto está sob a licença MIT.
