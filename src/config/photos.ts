import { photoMeta } from "./photoMeta";

/**
 * GALERIA — para adicionar uma foto nova:
 *  1) coloque o arquivo em /public/photos
 *  2) rode: python3 scripts/gen_photo_meta.py   (gera tamanho + blur)
 *  3) adicione uma linha abaixo com o nome do arquivo, descrição (alt) e legenda.
 */
export type Photo = { file: string; alt: string; caption: string };

export const photos: Photo[] = [
  { file: "por-do-sol.jpg", alt: "Angel e Lice caminhando de mãos dadas ao pôr do sol", caption: "Caminhar ao seu lado faz até o pôr do sol parecer pouco." },
  { file: "risadas.jpg", alt: "Angel e Lice rindo com as mãos na boca", caption: "Rir com você é o meu som favorito." },
  { file: "mirante.jpg", alt: "Angel e Lice no mirante do lago ao entardecer", caption: "Quando o céu pinta o fim do dia, só penso em ficar mais um pouco com você." },
  { file: "retrato-v.jpg", alt: "Angel e Lice fazendo o sinal de paz", caption: "A gente junto: zero seriedade, cem por cento felicidade." },
  { file: "quase-beijo.jpg", alt: "Angel e Lice em silhueta, quase se beijando", caption: "O silêncio mais bonito é o que existe antes de um beijo." },
  { file: "abraco-olhar.jpg", alt: "Um abraço apertado com um olhar de canto", caption: "Um abraço que esconde o rosto, mas entrega o coração." },
  { file: "abraco-lado.jpg", alt: "Angel e Lice abraçadas", caption: "Seu abraço é o meu lugar favorito." },
  { file: "carinho.jpg", alt: "Um cafuné carinhoso no ombro", caption: "Um cafuné, e o mundo inteiro desacelera." },
  { file: "sussurro.jpg", alt: "Um segredo sussurrado ao ouvido", caption: "Algumas palavras só cabem sussurradas." },
];

export function getPhoto(file: string) {
  const m = photoMeta[file];
  return { src: `/photos/${file}`, w: m?.w ?? 1200, h: m?.h ?? 1600, blur: m?.blur };
}
