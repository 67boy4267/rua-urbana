import bone from "@/assets/p-bone.jpg";
import camisetaBoxy from "@/assets/p-camiseta-boxy.jpg";
import camisetaTie from "@/assets/p-camiseta-tie.jpg";
import cargo from "@/assets/p-cargo.jpg";
import cortaVento from "@/assets/p-corta-vento.jpg";
import jorts from "@/assets/p-jorts.jpg";
import moletom from "@/assets/p-moletom.jpg";
import shoulderBag from "@/assets/p-shoulder-bag.jpg";

export const categories = [
  { id: "camisetas", label: "Camisetas" },
  { id: "moletons", label: "Moletons e jaquetas" },
  { id: "calcas", label: "Calças e bermudas" },
  { id: "acessorios", label: "Acessórios" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  /** Price in cents (BRL). */
  price: number;
  image: string;
  tag?: string;
  description: string;
  details: string[];
  sizes: string[];
};

const roupa = ["P", "M", "G", "GG"];
const unico = ["Único"];

export const products: Product[] = [
  {
    slug: "camiseta-boxy-chiclete",
    name: "Camiseta Boxy Chiclete",
    category: "camisetas",
    price: 12990,
    image: camisetaBoxy,
    tag: "Novo",
    description: "Corte quadradão, ombro caído e malha pesada que não deforma. Rosa pra ninguém passar batido.",
    details: ["100% algodão 240 g", "Modelagem oversized", "Gola reforçada"],
    sizes: roupa,
  },
  {
    slug: "moletom-limao",
    name: "Moletom Limão",
    category: "moletons",
    price: 28990,
    image: moletom,
    tag: "Mais vendido",
    description: "Moletom felpudo por dentro, capuz duplo e bolso canguru. Verde limão ligado no 220.",
    details: ["Moletom flanelado", "Capuz duplo com cordão grosso", "Punhos em ribana"],
    sizes: roupa,
  },
  {
    slug: "calca-cargo-uva",
    name: "Calça Cargo Uva",
    category: "calcas",
    price: 24990,
    image: cargo,
    description: "Perna larga, seis bolsos e cintura com ajuste. Feita pra andar de skate e pra não andar também.",
    details: ["Sarja lavada", "Bolsos laterais com aba", "Barra com regulagem"],
    sizes: roupa,
  },
  {
    slug: "corta-vento-replay",
    name: "Corta-vento Replay",
    category: "moletons",
    price: 31990,
    image: cortaVento,
    tag: "Novo",
    description: "Recortes coloridos direto de 2003. Leve, com meio zíper e capuz embutido na gola.",
    details: ["Nylon resistente à água", "Meio zíper frontal", "Forro em tela"],
    sizes: roupa,
  },
  {
    slug: "camiseta-tie-dye-sol",
    name: "Camiseta Tie-dye Sol",
    category: "camisetas",
    price: 13990,
    image: camisetaTie,
    description: "Tingida à mão, peça por peça. Nenhuma sai igual à outra.",
    details: ["100% algodão", "Tingimento artesanal", "Modelagem oversized"],
    sizes: roupa,
  },
  {
    slug: "jorts-baggy",
    name: "Jorts Baggy",
    category: "calcas",
    price: 19990,
    image: jorts,
    description: "Bermuda jeans larga, abaixo do joelho, com pesponto amarelo aparente.",
    details: ["Jeans 100% algodão", "Lavagem clara", "Cinco bolsos"],
    sizes: roupa,
  },
  {
    slug: "bone-five-panel",
    name: "Boné Five Panel",
    category: "acessorios",
    price: 8990,
    image: bone,
    description: "Cinco gomos, aba reta e fecho de fivela. Laranja com aba azul.",
    details: ["Sarja de algodão", "Regulagem traseira", "Tamanho único"],
    sizes: unico,
  },
  {
    slug: "shoulder-bag-neon",
    name: "Shoulder Bag Neon",
    category: "acessorios",
    price: 9990,
    image: shoulderBag,
    tag: "Últimas peças",
    description: "Cabe celular, carteira e chave. O resto fica em casa.",
    details: ["Nylon brilhante", "Alça regulável", "Zíper contrastante"],
    sizes: unico,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function isCategory(value: unknown): value is CategoryId {
  return categories.some((category) => category.id === value);
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(cents: number): string {
  return brl.format(cents / 100);
}
