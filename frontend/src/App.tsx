import { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:3000'

type User = {
  id: string
  name: string
  email: string
  age: string
  sex: string
}

export default function App() {
  const [users, setUsers] = useState<User[]>([])
  const [form, setForm] = useState({ name: '', email: '', age: '', sex: '' })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})


  async function fetchUsers() {
    const res = await axios.get(`${API}/usuarios`)
    setUsers(res.data)
  }

async function createUser() {
  try {
    await axios.post(`${API}/usuarios`, form)
    setForm({ name: '', email: '', age: '', sex: '' })
    setErrors({})
    fetchUsers()
  } catch (err: any) {
    if (err.response?.data?.erros) {
      setErrors(err.response.data.erros)
    }
  }
}
async function updateUser() {
  try {
    await axios.put(`${API}/usuarios/${editingId}`, form)
    setForm({ name: '', email: '', age: '', sex: '' })
    setErrors({})
    setEditingId(null)
    fetchUsers()
  } catch (err: any) {
    if (err.response?.data?.erros) {
      setErrors(err.response.data.erros)
    }
  }
}

  async function deleteUser(id: string) {
    await axios.delete(`${API}/usuarios/${id}`)
    fetchUsers()
  }

  function startEdit(u: User) {
    setEditingId(u.id)
    setForm({ name: u.name, email: u.email, age: u.age, sex: u.sex })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm({ name: '', email: '', age: '', sex: '' })
  }

  useEffect(() => { fetchUsers() }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">👥 Usuários</h1>

        {/* Formulário */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-8 flex flex-col gap-3">
          <input
            className="bg-gray-800 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Nome"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name[0]}</p>}
          <input
            className="bg-gray-800 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <p className="text-red-400 text-sm">{errors.email[0]}</p>}
          <input
            className="bg-gray-800 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Idade"
            value={form.age}
            onChange={e => setForm({ ...form, age: e.target.value })}
          />
          {errors.age && <p className="text-red-400 text-sm">{errors.age[0]}</p>}
          <select
            className="bg-gray-800 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 text-white"
            value={form.sex}
            onChange={e => setForm({ ...form, sex: e.target.value })}
          >
            <option value="">Selecione o sexo</option>
            <option value="Masculino">Masculino</option>
            <option value="Feminino">Feminino</option>
          </select>
        {errors.sex && <p className="text-red-400 text-sm">{errors.sex[0]}</p>}
          <div className="flex gap-2">
            <button
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 transition rounded-lg py-3 font-semibold"
              onClick={editingId ? updateUser : createUser}
            >
              {editingId ? '💾 Salvar edição' : 'Criar usuário'}
            </button>
            {editingId && (
              <button
                className="bg-gray-700 hover:bg-gray-600 transition rounded-lg px-4 font-semibold"
                onClick={cancelEdit}
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        {/* Lista */}
        <div className="flex flex-col gap-3">
          {users.map(u => (
            <div key={u.id} className="bg-gray-900 rounded-2xl px-6 py-4 flex justify-between items-center">
              <div>
                <p className="font-semibold text-lg">{u.name}</p>
                <p className="text-gray-400 text-sm">{u.email} · {u.age} anos · {u.sex}</p>
              </div>
              <div className="flex gap-2">
                <button
                  className="bg-indigo-600 hover:bg-indigo-500 transition rounded-lg px-4 py-2 text-sm font-semibold"
                  onClick={() => startEdit(u)}
                >
                  Editar
                </button>
                <button
                  className="bg-red-600 hover:bg-red-500 transition rounded-lg px-4 py-2 text-sm font-semibold"
                  onClick={() => deleteUser(u.id)}
                >
                  Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}