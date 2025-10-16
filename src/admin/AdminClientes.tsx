import { useEffect, useState } from "react"
import type { ClienteType } from "../utils/ClienteType"
import { TiDeleteOutline } from "react-icons/ti"
import { useAdminStore } from "./context/AdminContext" // pegar token do admin

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminClientes() {
  const [clientes, setClientes] = useState<ClienteType[]>([])
  const { admin } = useAdminStore() // pega token e nível do admin

  useEffect(() => {
    async function getClientes() {
      try {
        const response = await fetch(`${apiUrl}/clientes`)
        if (!response.ok) throw new Error("Erro ao buscar clientes")
        const dados: ClienteType[] = await response.json()
        setClientes(dados)
      } catch (err) {
        console.error(err)
      }
    }
    getClientes()
  }, [])

  async function excluirCliente(id: string) {
    if (!admin) return alert("Você precisa estar logado como admin")
    if (!confirm("Confirma exclusão do cliente?")) return

    try {
      const response = await fetch(`${apiUrl}/clientes/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}`, // adiciona token
        },
      })

      if (response.ok) {
        setClientes(prev => prev.filter(({ id: clienteId }) => clienteId !== id))
        alert("Cliente excluído com sucesso")
      } else {
        alert("Erro ao excluir cliente")
      }
    } catch (err) {
      console.error(err)
      alert("Erro ao conectar com o servidor")
    }
  }

  return (
    <div className="m-4 mt-24">
      <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Controle de Clientes
      </h1>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Nome</th>
              <th className="px-6 py-3">E-mail</th>
              <th className="px-6 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length > 0 ? (
              clientes.map(({ id, nome, email }) => (
                <tr
                  key={id}
                  className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-900 dark:even:bg-gray-800 border-b dark:border-gray-700"
                >
                  <td className="px-6 py-4">{nome}</td>
                  <td className="px-6 py-4">{email}</td>
                  <td className="px-6 py-4">
                    <TiDeleteOutline
                      className="text-2xl text-red-600 cursor-pointer"
                      onClick={() => excluirCliente(id)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                >
                  Nenhum cliente cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
