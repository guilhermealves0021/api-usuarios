import express from 'express'
import { PrismaClient } from '@prisma/client'
import cors from 'cors'
import { z } from 'zod'

const app = express()
const prisma = new PrismaClient()
const userSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  age: z.string().min(1, 'Idade é obrigatória'),
  sex: z.string().min(1, 'Sexo é obrigatório'),
})

app.use(cors())
app.use(express.json())

// Listar todos os usuários
app.get('/usuarios', async (req, res) => {
  const users = await prisma.user.findMany()
  res.json(users)
})

// Buscar um usuário por ID
app.get('/usuarios/:id', async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id }
  })
  if (!user) return res.status(404).json({ erro: 'Usuário não encontrado' })
  res.json(user)
})

// Criar usuário
app.post('/usuarios', async (req, res) => {
  const result = userSchema.safeParse(req.body)
  
  if (!result.success) {
    return res.status(400).json({ erros: result.error.flatten().fieldErrors })
  }

  const user = await prisma.user.create({
    data: result.data
  })
  res.status(201).json(user)
})

// Atualizar usuário
app.put('/usuarios/:id', async (req, res) => {
  const result = userSchema.safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({ erros: result.error.flatten().fieldErrors })
  }

  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: result.data
  })
  res.json(user)
})
// Deletar usuário
app.delete('/usuarios/:id', async (req, res) => {
  await prisma.user.delete({
    where: { id: req.params.id }
  })
  res.json({ mensagem: 'Usuário deletado com sucesso' })
})

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})