import './AdminDashboard.css'
import { useEffect, useState } from "react";
import { VictoryPie, VictoryTheme } from "victory";

const apiUrl = import.meta.env.VITE_API_URL;

type GraficoClienteType = {
  cidade: string;
  num: number;
};

type GeralDadosType = {
  clientes: number;
  miniaturas: number;
  propostas: number;
};

export default function AdminDashboard() {
  const [clientesCidade, setClientesCidade] = useState<GraficoClienteType[]>([]);
  const [dados, setDados] = useState<GeralDadosType>({ clientes: 0, miniaturas: 0, propostas: 0 });

  useEffect(() => {
    // Dados gerais
    async function getDadosGerais() {
      try {
        const response = await fetch(`${apiUrl}/dashboard/gerais`);
        const dadosGeral = await response.json();
        setDados({
          clientes: dadosGeral.clientes ?? 0,
          miniaturas: dadosGeral.miniaturas ?? dadosGeral.carros ?? 0,
          propostas: dadosGeral.propostas ?? 0,
        });
      } catch (err) {
        console.error(err);
      }
    }

    // Clientes por cidade
    async function getClientesCidade() {
      try {
        const response = await fetch(`${apiUrl}/dashboard/clientesCidade`);
        const dados = await response.json();
        setClientesCidade(dados);
      } catch (err) {
        console.error(err);
      }
    }

    getDadosGerais();
    getClientesCidade();
  }, []);

  const listaClientes = clientesCidade.map(item => ({
    x: item.cidade,
    y: item.num
  }));

  const cores = ["#FF6B6B", "#4ECDC4", "#FFD93D", "#556270", "#C7F464", "#FF6F61", "#6B5B95"];

  return (
    <div className="container mt-24 bg-gray-100 p-6 rounded-lg shadow-lg">
      <h2 className="text-3xl mb-6 font-bold text-gray-800">Visão Geral do Sistema</h2>

      <div className="w-2/3 flex justify-between mx-auto mb-10">
        <div className="border-blue-600 border rounded p-6 w-1/3 me-3 bg-gray-200">
          <span className="text-xl font-bold block px-2.5 py-5 text-center text-blue-800">
            {dados.clientes}
          </span>
          <p className="font-bold mt-2 text-center">Nº Clientes</p>
        </div>
        <div className="border-red-600 border rounded p-6 w-1/3 me-3 bg-gray-200">
          <span className="text-xl font-bold block px-2.5 py-5 text-center text-red-800">
            {dados.miniaturas}
          </span>
          <p className="font-bold mt-2 text-center">Nº Miniaturas</p>
        </div>
        <div className="border-green-600 border rounded p-6 w-1/3 bg-gray-200">
          <span className="text-xl font-bold block px-2.5 py-5 text-center text-green-800">
            {dados.propostas}
          </span>
          <p className="font-bold mt-2 text-center">Nº Propostas</p>
        </div>
      </div>

      <div className="flex flex-col items-center bg-gray-200 p-6 rounded-lg shadow-md">
        <h3 className="mb-4 text-xl font-bold text-gray-800">Clientes por Cidade</h3>
        {listaClientes.length > 0 ? (
          <VictoryPie
            width={300}
            height={300}
            data={listaClientes}
            colorScale={cores}
            innerRadius={50}
            labelRadius={80}
            theme={VictoryTheme.material}
            style={{
              labels: {
                fontSize: 12,
                fill: "#333",
                fontWeight: "bold"
              }
            }}
          />
        ) : (
          <p className="text-gray-600">Nenhum dado de clientes disponível.</p>
        )}
      </div>
    </div>
  );
}
