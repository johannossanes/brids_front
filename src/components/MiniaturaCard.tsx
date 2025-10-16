import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { MiniaturaType } from '../utils/MiniaturaType';
import { useClienteStore } from '../context/ClienteContext';

interface MiniaturaCardProps {
  data: MiniaturaType;
}

export const CardMiniatura: React.FC<MiniaturaCardProps> = ({ data }) => {
  const navigate = useNavigate();
  const { cliente } = useClienteStore();

  const handleProposta = () => {
    if (!cliente?.id) {
      alert("Você precisa estar logado para enviar uma proposta!");
      return;
    }
    navigate(`/detalhes/${data.id}`);
  };

  return (
    <div className="bg-[#0B0B0B] border border-[#39FF14] rounded-lg p-4 hover:shadow-[0_0_10px_#39FF14] transition-shadow duration-300">
      <div className="w-full h-40 bg-gray-800 flex items-center justify-center rounded-md mb-2">
        <span className="text-gray-500">Imagem da miniatura</span>
      </div>
      <h2 className="text-[#39FF14] font-bold text-lg">{data.personagem}</h2>
      <p className="text-gray-300 text-sm">
        Tamanho: {data.tamanho} cm<br />
        Preço: R$ {Number(data.preco).toFixed(2)}<br />
        Status: {data.status}
      </p>
      {data.obs && <p className="text-gray-400 text-xs mt-1">Obs: {data.obs}</p>}

      {cliente?.id && data.status !== 'vendida' && (
        <button
          className="mt-2 w-full text-white bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2"
          onClick={handleProposta}
        >
          Fazer Proposta
        </button>
      )}
    </div>
  );
};
