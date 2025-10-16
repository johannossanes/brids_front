// utils/MiniaturaType.ts
export type MiniaturaType = {
  id: number
  personagem: string
  tamanho: number
  preco: number
  status: string
  imagem?: string
  obs?: string
  destaque?: boolean  // <- adicione esta linha
}
