import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import ItemMiniatura from "./components/ItemMiniatura" // novo componente para linha da miniatura
import type { MiniaturaType } from "../utils/MiniaturaType"

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminCadMiniaturas() {
  const [miniaturas, setMiniaturas] = useState<MiniaturaType[]>([])

  useEffect(() => {
    async function getMiniaturas() {
      try {
        const response = await fetch(`${apiUrl}/miniaturas`)
        if (!response.ok) throw new Error("Erro ao buscar miniaturas")
        const dados = await response.json()
        setMiniaturas(dados)
      } catch (err) {
        console.error(err)
      }
    }
    getMiniaturas()
  }, [])

  const listaMiniaturas = miniaturas.map(mini => (
    <ItemMiniatura key={mini.id} miniatura={mini} miniaturas={miniaturas} setMiniaturas={setMiniaturas} />
  ))

  return (
    <div className="m-4 mt-24">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-white">
          Cadastro de Miniaturas
        </h1>
        <Link
          to="/admin/miniaturas/novo"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-bold rounded-lg text-md px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
        >
          Nova Miniatura
        </Link>
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Personagem</th>
              <th scope="col" className="px-6 py-3">Tamanho (cm)</th>
              <th scope="col" className="px-6 py-3">Preço (R$)</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaMiniaturas.length > 0 ? listaMiniaturas : (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                  Nenhuma miniatura cadastrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
