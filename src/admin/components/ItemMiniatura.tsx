import { TiDeleteOutline } from "react-icons/ti";
import { FaRegStar } from "react-icons/fa";

import type { MiniaturaType } from "../../utils/MiniaturaType";
import { useAdminStore } from "../context/AdminContext";

type ItemMiniaturaProps = {
  miniatura: MiniaturaType;
  miniaturas: MiniaturaType[];
  setMiniaturas: React.Dispatch<React.SetStateAction<MiniaturaType[]>>;
};

const apiUrl = import.meta.env.VITE_API_URL;

export default function ItemMiniatura({ miniatura, miniaturas, setMiniaturas }: ItemMiniaturaProps) {
  const { admin } = useAdminStore();

  // Excluir miniatura
  async function excluirMiniatura() {
    if (!admin || admin.nivel === 1) {
      alert("Você não tem permissão para excluir miniaturas");
      return;
    }

    if (!confirm(`Confirma a exclusão da miniatura "${miniatura.personagem}"?`)) return;

    try {
      const response = await fetch(`${apiUrl}/miniaturas/${miniatura.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}`,
        },
      });

      if (response.ok) {
        setMiniaturas(miniaturas.filter(x => x.id !== miniatura.id));
        alert("Miniatura excluída com sucesso");
      } else {
        const erro = await response.json();
        alert(`Erro... Miniatura não foi excluída: ${erro?.erro || "Desconhecido"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  }

  // Alterar destaque
  async function alterarDestaque() {
    if (!admin) return alert("Você precisa estar logado como admin");

    try {
      const response = await fetch(`${apiUrl}/miniaturas/destacar/${miniatura.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin.token}`,
        },
      });

      if (!response.ok) {
        const erro = await response.json();
        alert(`Erro ao atualizar destaque: ${erro?.erro || "Desconhecido"}`);
        return;
      }

      const miniAtualizada = await response.json();

      // Atualiza o estado do frontend
      const novasMiniaturas = miniaturas.map(x => ({
        ...x,
        destaque: x.id === miniAtualizada.id, // só a miniatura destacada fica true
      }));

      setMiniaturas(novasMiniaturas);
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  }

  return (
    <tr
      key={miniatura.id}
      className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700"
    >
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
        <img
          src={miniatura.imagem || "/placeholder.png"}
          alt={`Miniatura ${miniatura.personagem}`}
          style={{ width: 150 }}
        />
      </th>
      <td className={`px-6 py-4 ${miniatura.destaque ? "font-extrabold" : ""}`}>{miniatura.personagem}</td>
      <td className={`px-6 py-4 ${miniatura.destaque ? "font-extrabold" : ""}`}>{miniatura.tamanho} cm</td>
      <td className={`px-6 py-4 ${miniatura.destaque ? "font-extrabold" : ""}`}>
        R$ {Number(miniatura.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}
      </td>
      <td className={`px-6 py-4 ${miniatura.destaque ? "font-extrabold" : ""}`}>{miniatura.status}</td>
      <td className="px-6 py-4 flex gap-2">
        <TiDeleteOutline
          className="text-3xl text-red-600 inline-block cursor-pointer"
          title="Excluir"
          onClick={excluirMiniatura}
        />
        <FaRegStar
          className={`text-3xl inline-block cursor-pointer ${miniatura.destaque ? "text-yellow-400" : "text-gray-400"}`}
          title="Destacar"
          onClick={alterarDestaque}
        />
      </td>
    </tr>
  );
}
