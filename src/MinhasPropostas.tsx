import './MinhasPropostas.css'
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";
import type { PropostaType } from "./utils/PropostaType";

const apiUrl = import.meta.env.VITE_API_URL

export default function MinhasPropostas() {
    const [propostas, setPropostas] = useState<PropostaType[]>([])
    const { cliente } = useClienteStore()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function buscaDados() {
            if (!cliente?.id) return; // espera o cliente estar definido
            setLoading(true)

            try {
                // Ajuste da rota para a rota correta do backend
                const response = await fetch(`${apiUrl}/propostas/cliente/${cliente.id}`);
                if (!response.ok) throw new Error("Erro ao buscar propostas");
                const dados = await response.json();
                setPropostas(dados);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false)
            }
        }

        buscaDados();
    }, [cliente?.id]);

    // transforma data do banco: 2024-10-10T22:46:27.227Z => 10/10/2024
    function dataDMA(data?: string) {
        if (!data) return "-/-/-";
        const ano = data.substring(0, 4)
        const mes = data.substring(5, 7)
        const dia = data.substring(8, 10)
        return `${dia}/${mes}/${ano}`
    }

    if (loading) return <p className="text-center mt-10">Carregando propostas...</p>
    if (!cliente) return <p className="text-center mt-10">Faça login para ver suas propostas.</p>

    const propostasTable = propostas.map(proposta => (
        <tr key={proposta.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {proposta.miniatura ? (
                    <>
                        <p><b>{proposta.miniatura.personagem}</b></p>
                        <p className='mt-3'>Tamanho: {proposta.miniatura.tamanho} cm - 
                           R$: {Number(proposta.miniatura.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</p>
                    </>
                ) : (
                    <p>Miniatura não encontrada</p>
                )}
            </th>
            <td className="px-6 py-4">
                {proposta.miniatura?.imagem ? (
                    <img src={proposta.miniatura.imagem} className="fotoMiniatura" alt="Foto Miniatura" />
                ) : (
                    <span>-</span>
                )}
            </td>
            <td className="px-6 py-4">
                <p><b>{proposta.descricao}</b></p>
                <p><i>Enviado em: {dataDMA(proposta.createdAt)}</i></p>
            </td>
            <td className="px-6 py-4">
                {proposta.resposta ? (
                    <>
                        <p><b>{proposta.resposta}</b></p>
                        <p><i>Respondido em: {dataDMA(proposta.updatedAt ?? undefined)}</i></p>
                    </>
                ) : (
                    <i>Aguardando...</i>
                )}
            </td>
        </tr>
    ))

    return (
        <section className="max-w-7xl mx-auto">
            <h1 className="mb-6 mt-4 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl lg:text-5xl dark:text-black">
                Listagem de <span className="underline underline-offset-3 decoration-8 decoration-orange-400 dark:decoration-orange-600">Minhas Propostas</span>
            </h1>

            {propostas.length === 0 ? (
                <h2 className="mb-4 mt-10 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl dark:text-black">
                   &nbsp;&nbsp; Ah... Você ainda não fez propostas para nossas miniaturas. 🙄
                </h2>
            ) : (
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Miniatura</th>
                            <th scope="col" className="px-6 py-3">Foto</th>
                            <th scope="col" className="px-6 py-3">Proposta</th>
                            <th scope="col" className="px-6 py-3">Resposta</th>
                        </tr>
                    </thead>
                    <tbody>
                        {propostasTable}
                    </tbody>
                </table>
            )}
        </section>
    )
}
