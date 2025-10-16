import { TiDeleteOutline } from "react-icons/ti"
import { FaRegEdit } from "react-icons/fa"
import type { PropostaType } from "../../utils/PropostaType"
import { useAdminStore } from "../context/AdminContext"

type ItemPropostaProps = {
  proposta: PropostaType
  propostas: PropostaType[]
  setPropostas: React.Dispatch<React.SetStateAction<PropostaType[]>>
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemProposta({ proposta, propostas, setPropostas }: ItemPropostaProps) {
  const { admin } = useAdminStore()

  // Excluir proposta
  async function excluirProposta() {
    if (!admin) return alert("Você precisa estar logado como admin")

    if (confirm(`Confirma exclusão da proposta "${proposta.descricao}"?`)) {
      try {
        const response = await fetch(`${apiUrl}/propostas/${proposta.id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admin.token}`,
          },
        })

        if (response.ok) {
          setPropostas(propostas.filter(p => p.id !== proposta.id))
          alert("Proposta excluída com sucesso")
        } else {
          const erro = await response.json().catch(() => ({}))
          console.error("Erro ao excluir proposta:", erro)
          alert(`Erro ao excluir proposta: ${erro.erro || erro.message || "Erro desconhecido"}`)
        }

      } catch (err) {
        console.error(err)
        alert("Erro ao conectar com o servidor")
      }
    }
  }

  // Responder proposta
  async function responderProposta() {
    if (!admin) return alert("Você precisa estar logado como admin")

    const respostaRevenda = prompt(`Resposta da revenda para "${proposta.descricao}"`)
    if (!respostaRevenda?.trim()) return

    try {
      const response = await fetch(`${apiUrl}/propostas/responder/${proposta.id}`, {
        // 👈 endpoint corrigido
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}`,
        },
        body: JSON.stringify({ resposta: respostaRevenda }),
      })

      if (response.ok) {
        setPropostas(
          propostas.map(p => (p.id === proposta.id ? { ...p, resposta: respostaRevenda } : p))
        )
        alert("Proposta respondida com sucesso")
      } else {
        const erro = await response.json()
        console.error("Erro ao responder:", erro)
        alert("Erro ao responder proposta: " + (erro.erro || response.status))
      }
    } catch (err) {
      console.error(err)
      alert("Erro ao conectar com o servidor")
    }
  }

  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
        <img src={proposta.miniatura.imagem} alt={`Foto de ${proposta.miniatura.personagem}`} style={{ width: 200 }} />
      </th>
      <td className="px-6 py-4">{proposta.miniatura.personagem}</td>
      <td className="px-6 py-4">
        {Number(proposta.miniatura.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}
      </td>
      <td className="px-6 py-4">{proposta.cliente.nome}</td>
      <td className="px-6 py-4">{proposta.descricao}</td>
      <td className="px-6 py-4">{proposta.resposta || "-"}</td>
      <td className="px-6 py-4 flex gap-2">
        {proposta.resposta ? (
          <img src="/ok.png" alt="Respondido" style={{ width: 60 }} />
        ) : (
          <>
            <TiDeleteOutline
              className="text-3xl text-red-600 cursor-pointer"
              title="Excluir"
              onClick={excluirProposta}
            />
            <FaRegEdit
              className="text-3xl text-yellow-600 cursor-pointer"
              title="Responder"
              onClick={responderProposta}
            />
          </>
        )}
      </td>
    </tr>
  )
}
