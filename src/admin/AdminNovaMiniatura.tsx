import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { useAdminStore } from "./context/AdminContext"

const apiUrl = import.meta.env.VITE_API_URL

type Inputs = {
  personagem: string
  tamanho: number
  preco: number
  imagem: string
  status: string
  obs?: string
  previsao?: string
  adminId: string
}

export default function AdminNovaMiniatura() {
  const { admin } = useAdminStore()

  const { register, handleSubmit, reset, setFocus } = useForm<Inputs>()

  // Foca no campo personagem ao carregar
  setFocus("personagem")

  async function incluirMiniatura(data: Inputs) {
    const novaMiniatura: Inputs = {
      personagem: data.personagem,
      tamanho: Number(data.tamanho),
      preco: Number(data.preco),
      imagem: data.imagem,
      status: data.status,
      obs: data.obs,
      previsao: data.previsao,
      adminId: admin.id
    }

    const response = await fetch(`${apiUrl}/miniaturas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admin.token}`
      },
      body: JSON.stringify(novaMiniatura)
    })

    if (response.status === 201) {
      toast.success("Ok! Miniatura cadastrada com sucesso")
      reset()
    } else {
      toast.error("Erro no cadastro da miniatura...")
    }
  }

  return (
    <>
      <h1 className="mb-4 mt-24 text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-black">
        Inclusão de Miniaturas
      </h1>

      <form className="max-w-xl mx-auto" onSubmit={handleSubmit(incluirMiniatura)}>
        <div className="mb-3">
          <label htmlFor="personagem" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
            Personagem</label>
          <input type="text" id="personagem"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
            {...register("personagem")}
          />
        </div>

        <div className="grid gap-6 mb-3 md:grid-cols-2">
          <div className="mb-3">
            <label htmlFor="tamanho" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
              Tamanho (cm)</label>
            <input type="number" id="tamanho"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
              {...register("tamanho")}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="preco" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
              Preço R$</label>
            <input type="number" id="preco"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
              {...register("preco")}
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="imagem" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
            URL da Imagem</label>
          <input type="text" id="imagem"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
            {...register("imagem")}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="status" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
            Status</label>
          <select id="status"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
            {...register("status")}
          >
            <option>Disponível</option>
            <option>Vendido</option>
            <option>Reservado</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="obs" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
            Observações</label>
          <textarea id="obs" rows={3}
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            {...register("obs")}></textarea>
        </div>

        <div className="mb-3">
          <label htmlFor="previsao" className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">
            Previsão de Entrega</label>
          <input type="date" id="previsao"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            {...register("previsao")}
          />
        </div>

        <button type="submit" className="text-black bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
          Incluir</button>
      </form>
    </>
  )
}
