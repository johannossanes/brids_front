import { useEffect, useState } from "react"
import type { PropostaType } from "../utils/PropostaType"
import ItemProposta from "./components/ItemProposta"
import { useAdminStore } from "./context/AdminContext"

const apiUrl = import.meta.env.VITE_API_URL

function ControlePropostas() {
  const [propostas, setPropostas] = useState<PropostaType[]>([])
  const { admin } = useAdminStore() // pega token do admin

  useEffect(() => {
    async function getPropostas() {
      try {
        const response = await fetch(`${apiUrl}/propostas`, {
          headers: {
            Authorization: `Bearer ${admin?.token}`
          }
        })
        const dados = await response.json()
        setPropostas(dados)
      } catch (err) {
        console.error("Erro ao buscar propostas:", err)
      }
    }
    getPropostas()
  }, [admin?.token])

  const listaPropostas = propostas.map(proposta => (
  <ItemProposta 
    key={proposta.id} 
    proposta={proposta} 
    propostas={propostas} 
    setPropostas={setPropostas} 
  />
))

  return (
    <div className='m-4 mt-24'>
      <h1 className="mb-4 text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-white">
        Controle de Propostas
      </h1>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Foto da Miniatura</th>
              <th scope="col" className="px-6 py-3">Personagem</th>
              <th scope="col" className="px-6 py-3">Preço R$</th>
              <th scope="col" className="px-6 py-3">Cliente</th>
              <th scope="col" className="px-6 py-3">Proposta do Cliente</th>
              <th scope="col" className="px-6 py-3">Resposta</th>
              <th scope="col" className="px-6 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaPropostas.length > 0 ? listaPropostas : (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                  Nenhuma proposta cadastrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ControlePropostas
