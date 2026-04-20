export interface Destino {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
}

export const destinos: Destino[] = [
  {
    id: "1",
    nome: "Paris, França",
    imagem: "https://picsum.photos/id/1015/600/400",
    descricao: "A Cidade Luz encanta com a Torre Eiffel, o Louvre e uma gastronomia inesquecível.",
  },
  {
    id: "2",
    nome: "Rio de Janeiro, Brasil",
    imagem: "https://picsum.photos/id/1016/600/400",
    descricao: "Cristo Redentor, praias de Copacabana e o famoso Carnaval brasileiro.",
  },
  {
    id: "3",
    nome: "Tóquio, Japão",
    imagem: "https://picsum.photos/id/160/600/400",
    descricao: "Mistura perfeita de tradição e modernidade em uma das maiores metrópoles do mundo.",
  },
  {
    id: "4",
    nome: "Nova York, EUA",
    imagem: "https://picsum.photos/id/201/600/400",
    descricao: "A cidade que nunca dorme: Times Square, Central Park e Estátua da Liberdade.",
  },
];