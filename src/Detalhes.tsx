import type { MiniaturaType } from "./utils/MiniaturaType";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const apiUrl = import.meta.env.VITE_API_URL;

type Inputs = {
  descricao: string;
};

export default function DetalhesMiniatura() {
  const { id } = useParams();
  const [miniatura, setMiniatura] = useState<MiniaturaType | null>(null);
  const { cliente } = useClienteStore();
  const { register, handleSubmit, reset } = useForm<Inputs>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function buscaMiniatura() {
      try {
        setLoading(true);
        const response = await fetch(`${apiUrl}/miniaturas/${id}`);
        if (!response.ok) throw new Error("Erro ao buscar miniatura");
        const dados = await response.json();
        setMiniatura(dados);
      } catch (err) {
        console.error(err);
        toast.error("Não foi possível carregar a miniatura");
      } finally {
        setLoading(false);
      }
    }
    buscaMiniatura();
  }, [id]);

  const enviaProposta = async (data: Inputs) => {
    if (!cliente?.id || !miniatura) {
      toast.error("Você precisa estar logado para enviar uma proposta");
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/propostas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clienteId: cliente.id,
          miniaturaId: miniatura.id,
          descricao: data.descricao,
        }),
      });

      const dataResp = await response.json();

      if (response.status === 201) {
        toast.success(dataResp.message || "Proposta enviada com sucesso!");
        reset();
      } else {
        toast.error(dataResp.error || "Erro ao enviar proposta");
      }
    } catch (err) {
      console.error(err);
      toast.error("Erro de conexão com o servidor");
    }
  };

  if (loading) return <p className="text-center mt-10">Carregando miniatura...</p>;
  if (!miniatura) return <p className="text-center mt-10">Miniatura não encontrada</p>;

  return (
    <section className="flex mt-6 mx-auto flex-col items-center bg-white border border-gray-200 rounded-lg shadow md:flex-row md:max-w-5xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
      <img
        className="object-cover w-full rounded-t-lg h-96 md:h-2/4 md:w-2/4 md:rounded-none md:rounded-s-lg"
        src={miniatura.imagem || "/placeholder.png"}
        alt={`Miniatura ${miniatura.personagem}`}
      />
      <div className="flex flex-col justify-between p-4 leading-normal w-full">
        <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
          {miniatura.personagem} - {miniatura.tamanho} cm
        </h2>
        <h3 className="mb-2 text-xl text-gray-900 dark:text-white">
          Preço R$: {Number(miniatura.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}
        </h3>
        {miniatura.obs && (
          <p className="mb-3 text-gray-700 dark:text-gray-400">{miniatura.obs}</p>
        )}

        {cliente?.id ? (
          <form onSubmit={handleSubmit(enviaProposta)} className="w-full mt-4">
            <input
              type="text"
              className="mb-2 w-full p-2.5 text-sm text-gray-900 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400"
              value={cliente.nome}
              disabled
            />
            <input
              type="email"
              className="mb-2 w-full p-2.5 text-sm text-gray-900 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400"
              value={cliente.email}
              disabled
            />
            <textarea
              placeholder="Descreva a sua proposta"
              className="mb-2 block w-full p-2.5 text-sm text-gray-900 bg-gray-50 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              {...register("descricao")}
              required
            />
            <button
              type="submit"
              className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg px-5 py-2.5"
              disabled={miniatura.status === 'vendida'}
            >
              Enviar Proposta
            </button>
          </form>
        ) : (
          <h3 className="text-xl text-gray-900 dark:text-white">
            😎 Faça login para enviar uma proposta!
          </h3>
        )}
      </div>
    </section>
  );
}
