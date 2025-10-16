import { useEffect, useState } from "react"
import type { MiniaturaType } from "../utils/MiniaturaType"
import { Link } from "react-router-dom"
import { useAdminStore } from "./context/AdminContext"

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminMiniaturas() {
  const [miniaturas, setMiniaturas] = useState<MiniaturaType[]>([])
  const { admin } = useAdminStore() // Pega o token do admin

  useEffect(() => {
    async function getMiniaturas() {
      try {
        const response = await fetch(`${apiUrl}/miniaturas`)
        const dados = await response.json()
        setMiniaturas(dados)
      } catch (err) {
        console.error("Erro ao buscar miniaturas:", err)
      }
    }
    getMiniaturas()
  }, [])

  async function deletaMiniatura(id: number) {
    if (!admin || !admin.token) {
      alert("Você não tem permissão para esta ação")
      return
    }

    if (!confirm("Deseja realmente excluir esta miniatura?")) return

    try {
      const response = await fetch(`${apiUrl}/miniaturas/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}` // << Token obrigatório!
        }
      })

      if (response.status === 200) {
        setMiniaturas(prev => prev.filter(m => m.id !== id))
        alert("Miniatura excluída com sucesso")
      } else {
        const err = await response.json()
        alert("Erro ao deletar a miniatura: " + (err?.erro?.message || err?.erro || ""))
      }
    } catch (err) {
      console.error("Erro ao deletar miniatura:", err)
      alert("Erro ao deletar a miniatura")
    }
  }

  return (
    <div className='m-4 mt-24'>
      <div className='flex justify-between'>
        <h1 className="mb-4 text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-white">
          Cadastro de Miniaturas
        </h1>
        <Link to="/admin/miniaturas/novo" 
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-bold rounded-lg text-md px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
          Nova Miniatura
        </Link>
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Foto</th>
              <th className="px-6 py-3">Personagem</th>
              <th className="px-6 py-3">Tamanho (cm)</th>
              <th className="px-6 py-3">Preço R$</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {miniaturas.map(miniatura => (
              <tr key={miniatura.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <td className="px-6 py-4">
                  <img src={miniatura.imagem || "/placeholder.png"} alt={miniatura.personagem} className="w-20 h-20 object-cover rounded"/>
                </td>
                <td className="px-6 py-4">{miniatura.personagem}</td>
                <td className="px-6 py-4">{miniatura.tamanho}</td>
                <td className="px-6 py-4">{miniatura.preco.toLocaleString("pt-br", { minimumFractionDigits: 2 })}</td>
                <td className="px-6 py-4">{miniatura.status}</td>
                <td className="px-6 py-4 flex gap-2">
                  <Link to={`/admin/miniaturas/editar/${miniatura.id}`} className="text-white bg-green-600 hover:bg-green-700 px-2 py-1 rounded">Editar</Link>
                  <button 
                    onClick={() => deletaMiniatura(miniatura.id)} 
                    className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
