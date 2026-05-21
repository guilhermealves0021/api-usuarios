# 👥 API de Usuários — Fullstack

Sistema completo de cadastro de usuários com API REST e interface web, desenvolvido com Node.js, TypeScript, Prisma, MongoDB e React.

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

- ✅ Cadastrar usuários
- ✅ Listar usuários
- ✅ Editar usuários
- ✅ Deletar usuários
- ✅ Seletor de sexo
- ✅ Validação de formulário com mensagens de erro
- ✅ Interface responsiva

## 📁 Estrutura do projeto

    api-usuarios/
    ├── src/
    │   └── server.ts       ← API principal
    ├── prisma/
    │   └── schema.prisma   ← Modelo do banco
    ├── prisma.config.ts    ← Configuração do Prisma
    ├── frontend/
    │   └── src/
    │       └── App.tsx     ← Interface React
    └── README.md

## 🛠️ Como rodar o projeto

### Pré-requisitos
- Node.js instalado
- Conta no MongoDB Atlas

### Backend

​```bash
cd api-usuarios
npm install
npm run dev
​```

### Frontend

​```bash
cd frontend
npm install
npm run dev
​```

## 📡 Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /usuarios | Lista todos os usuários |
| GET | /usuarios/:id | Busca um usuário |
| POST | /usuarios | Cria um usuário |
| PUT | /usuarios/:id | Atualiza um usuários |
| DELETE | /usuarios/:id | Deleta um usuário |

## 📸 Preview

![API Usuarios](docs/preview_1.png)
![API Usuarios](docs/preview_2.png)
![API Usuarios](docs/preview_3.png)
![API Usuarios](docs/preview_4.png)

> Frontend rodando em `http://localhost:5173`
> API rodando em `http://localhost:3000`

---

Desenvolvido por **Guilherme Alves**