import type { MiniaturaType } from "./MiniaturaType";
import type { ClienteType } from "./ClienteType";

export type PropostaType = {
  id: number;
  clienteId: string;
  miniaturaId: number;
  miniatura: MiniaturaType;
  cliente: ClienteType;
  descricao: string;
  resposta: string | null;
  createdAt: string;
  updatedAt: string | null;
};
