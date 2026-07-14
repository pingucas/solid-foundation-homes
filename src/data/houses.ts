import house1 from "@/assets/house-1.jpg";
import house2 from "@/assets/house-2.jpg";
import house3 from "@/assets/house-3.jpg";
import house4 from "@/assets/house-4.jpg";
import house5 from "@/assets/house-5.jpg";
import house6 from "@/assets/house-6.jpg";
import construction1 from "@/assets/house-construction-1.jpg";
import construction2 from "@/assets/house-construction-2.jpg";

export type HouseStatus = "built" | "construction" | "sold";

export interface House {
  id: string;
  name: string;
  zone: string;
  description: string;
  image: string;
  status: HouseStatus;
  bedrooms?: number;
  area?: number;
  progress?: number; // 0-100 for construction
}

export const houses: House[] = [
  {
    id: "villa-atlantica",
    name: "Villa Atlântica",
    zone: "Cascais",
    description: "Moradia contemporânea com piscina infinita e vista para o oceano. Materiais nobres e acabamentos premium.",
    image: house4,
    status: "built",
    bedrooms: 4,
    area: 320,
  },
  {
    id: "casa-serena",
    name: "Casa Serena",
    zone: "Sintra",
    description: "Volumes limpos em betão e madeira. Grandes envidraçados abertos ao jardim privativo.",
    image: house1,
    status: "built",
    bedrooms: 3,
    area: 240,
  },
  {
    id: "casa-horizonte",
    name: "Casa Horizonte",
    zone: "Setúbal",
    description: "Habitação minimalista de piso térreo, com pátio interior e revestimentos naturais.",
    image: house2,
    status: "sold",
    bedrooms: 3,
    area: 195,
  },
  {
    id: "villa-mediterraneo",
    name: "Villa Mediterrâneo",
    zone: "Algarve",
    description: "Inspiração mediterrânica em tons brancos, com piscina e amplos espaços exteriores.",
    image: house3,
    status: "built",
    bedrooms: 5,
    area: 380,
  },
  {
    id: "casa-mirante",
    name: "Casa Mirante",
    zone: "Douro",
    description: "Arquitetura em consola sobre a encosta, com vista panorâmica sobre o vale.",
    image: house5,
    status: "built",
    bedrooms: 4,
    area: 290,
  },
  {
    id: "casa-familia",
    name: "Casa Família",
    zone: "Braga",
    description: "Moradia familiar com fachada em pedra e madeira, jardim generoso e garagem.",
    image: house6,
    status: "sold",
    bedrooms: 4,
    area: 260,
  },
  {
    id: "projeto-atrio",
    name: "Projeto Átrio",
    zone: "Porto",
    description: "Nova construção com estrutura em betão à vista. Entrega prevista para o próximo verão.",
    image: construction1,
    status: "construction",
    bedrooms: 4,
    area: 275,
    progress: 65,
  },
  {
    id: "projeto-vale",
    name: "Projeto Vale",
    zone: "Guimarães",
    description: "Habitação em fase de estrutura, com solução modular em madeira laminada.",
    image: construction2,
    status: "construction",
    bedrooms: 3,
    area: 210,
    progress: 35,
  },
  {
    id: "casa-lume",
    name: "Casa Lume",
    zone: "Aveiro",
    description: "Projeto em fase final de acabamentos, com piscina e área técnica concluídas.",
    image: construction1,
    status: "construction",
    bedrooms: 4,
    area: 250,
    progress: 85,
  },
  {
    id: "casa-margem",
    name: "Casa Margem",
    zone: "Cascais",
    description: "Moradia recentemente entregue ao seu novo proprietário. Localização privilegiada.",
    image: house4,
    status: "sold",
    bedrooms: 4,
    area: 310,
  },
];

export const statusLabels: Record<HouseStatus, string> = {
  built: "Construída",
  construction: "Em Construção",
  sold: "Vendida",
};

export function getZones(list: House[]) {
  return Array.from(new Set(list.map((h) => h.zone))).sort();
}