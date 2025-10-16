import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { MiniaturaType } from "./../utils/MiniaturaType";
import { useAdminStore } from "./context/AdminContext";

const apiUrl = import.meta.env.VITE_API_URL;

export default function AdminEditarMiniatura() {
  const { id } = useParams(); // pega o id da rota
  const navigate = useNavigate();
  const { admin } = useAdminStore();

  const [miniatura, setMiniatura] = useState<MiniaturaType | null>(null);
  const [personagem, setPersonagem] = useState("");
  const [preco, setPreco] = useState(0);
  const [tamanho, setTamanho] = useState(0);
  const [destaque, setDestaque] = useState(false); // novo estado para destaque

  useEffect(() => {
    async function fetchMiniatura() {
      if (!id) return;
      const res = await fetch(`${apiUrl}/miniaturas/${id}`, {
        headers: { Authorization: `Bearer ${admin?.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMiniatura(data);
        setPersonagem(data.personagem);
        setPreco(data.preco);
        setTamanho(data.tamanho);
        setDestaque(data.destaque || false); // define o valor inicial do checkbox
      } else {
        alert("Miniatura não encontrada");
        navigate("/admin/miniaturas");
      }
    }
    fetchMiniatura();
  }, [id]);

  async function salvarAlteracoes() {
    if (!admin || !miniatura) return;

    try {
      const res = await fetch(`${apiUrl}/miniaturas/${miniatura.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}`,
        },
        body: JSON.stringify({ personagem, preco, tamanho, destaque }),
      });

      if (res.ok) {
        alert("Miniatura atualizada com sucesso!");
        navigate("/admin/miniaturas");
      } else {
        const erro = await res.json();
        alert(`Erro ao atualizar miniatura: ${erro?.erro || "Desconhecido"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  }

  if (!miniatura) return <p>Carregando miniatura...</p>;

  return (
    <div className="m-4 mt-24">
      <h1 className="text-2xl font-bold mb-4">Editar Miniatura</h1>
      <div className="flex flex-col gap-4 max-w-md">
        <label>
          Personagem:
          <input
            type="text"
            value={personagem}
            onChange={e => setPersonagem(e.target.value)}
            className="w-full border px-2 py-1"
          />
        </label>
        <label>
          Preço:
          <input
            type="number"
            value={preco}
            onChange={e => setPreco(Number(e.target.value))}
            className="w-full border px-2 py-1"
          />
        </label>
        <label>
          Tamanho:
          <input
            type="number"
            value={tamanho}
            onChange={e => setTamanho(Number(e.target.value))}
            className="w-full border px-2 py-1"
          />
        </label>
        <button
          onClick={salvarAlteracoes}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  );
}
