import { CardMiniatura } from "./components/MiniaturaCard";
import { InputPesquisa } from "./components/InputPesquisa";
import type { MiniaturaType } from "./utils/MiniaturaType";
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";

const apiUrl = import.meta.env.VITE_API_URL;

export default function App() {
  const [miniaturas, setMiniaturas] = useState<MiniaturaType[]>([]);
  const { logaCliente } = useClienteStore();

  useEffect(() => {
    async function buscaMiniaturas() {
      const response = await fetch(`${apiUrl}/miniaturas`);
      const dados = await response.json();
      setMiniaturas(dados);
    }
    buscaMiniaturas();

    async function buscaCliente(id: string) {
      const response = await fetch(`${apiUrl}/clientes/${id}`);
      const dados = await response.json();
      logaCliente(dados);
    }

    const idCliente = localStorage.getItem("clienteKey");
    if (idCliente) buscaCliente(idCliente);
  }, []);

  const listaMiniaturas = miniaturas.map((miniatura) => (
    <CardMiniatura data={miniatura} key={miniatura.id} />
  ));

  return (
    <>
      {/* Alterado de setCarros para setMiniaturas */}
      <InputPesquisa setMiniaturas={setMiniaturas} />

      <div className="max-w-7xl mx-auto">
        <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-black">
          Miniaturas{" "}
          <span className="underline underline-offset-3 decoration-8 decoration-orange-400 dark:decoration-orange-600">
            em destaque
          </span>
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {listaMiniaturas}
        </div>
      </div>
    </>
  );
}
