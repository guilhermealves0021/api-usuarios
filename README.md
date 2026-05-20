# 👥 API de Usuários

API REST completa com frontend para gerenciamento de usuários, desenvolvida para aprendizado de desenvolvimento web fullstack.

## 🚀 Tecnologias

**Backend**
- Node.js + TypeScript
- Express
- Prisma ORM
- MongoDB Atlas
- Zod (validação)

**Frontend**
- React + TypeScript
- Tailwind CSS
- Axios
- Vite

## ✅ Funcionalidades

- Cadastrar usuários
- Listar usuários
- Editar usuários
- Deletar usuários
- Validação de formulário
- Mensagens de erro

## 🛠️ Como rodar o projeto

### Pré-requisitos
- Node.js instalado
- Conta no MongoDB Atlas

### Backend

```bash
# Entrar na pasta
cd api-usuarios

# Instalar dependências
npm install

# Criar arquivo .env com sua URL do MongoDB
DATABASE_URL="sua_url_aqui"

# Sincronizar banco
npx prisma db push

# Rodar o servidor
npm run dev
```

### Frontend

```bash
# Entrar na pasta
cd frontend

# Instalar dependências
npm install

# Rodar o projeto
npm run dev
```

## 📡 Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /usuarios | Lista todos os usuários |
| GET | /usuarios/:id | Busca um usuário |
| POST | /usuarios | Cria um usuário |
| PUT | /usuarios/:id | Atualiza um usuário |
| DELETE | /usuarios/:id | Deleta um usuário |

## 📸 Preview

> Frontend rodando em `http://localhost:5173`
> API rodando em `http://localhost:3000`

---

Desenvolvido por **Guilherme Alves**