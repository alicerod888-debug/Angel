/**
 * ÁREA CENTRAL DE CONFIGURAÇÃO
 * Textos, datas, carta, música, museu e sonhos ficam aqui.
 * Fotos → photos.ts | Quiz → quiz.ts | 365 motivos → reasons.ts
 */
export const site = {
  name: "Angel",
  partnerName: "Lice",

  // DATA OFICIAL DO NAMORO (única fonte da verdade do contador).
  // O "-03:00" fixa o fuso America/Sao_Paulo (o Brasil não tem mais horário de verão).
  startDate: "2025-12-04T00:00:00-03:00",
  timeZone: "America/Sao_Paulo",

  intro: {
    line1: "04.12.2025 — O dia em que começou a minha história favorita.",
    line2: "Uma história, duas pessoas e infinitos motivos para continuar escolhendo você.",
    button: "ENTRAR NO NOSSO UNIVERSO",
    backgroundPhoto: "por-do-sol.jpg",
  },

  counter: {
    title: "UM ANO DE NÓS",
    phrase: "Talvez para o mundo seja apenas um ano, mas para mim são 365 dias de uma das melhores escolhas da minha vida.",
    backgroundPhoto: "mirante.jpg",
  },

  // NOSSA MÚSICA — coloque o MP3 em /public/music/nossa-musica.mp3
  // Se o arquivo não existir, o site mostra o player do Spotify automaticamente.
  music: {
    title: "Foi assim",
    artist: "Sotam, Rob, Pulim",
    src: "/music/nossa-musica.mp3",
    spotifyTrackId: "6fPALIGFkjmlHKuiiZLRl6",
  },

  // CARTA — edite o texto livremente (use linha em branco para separar parágrafos)
  letter: {
    greeting: "Angel,",
    text: `De todas as coisas que desejo conquistar nesta vida, nenhuma se compara ao sonho de ter você comigo para sempre. Quero ser seu lar nos dias difíceis, seu abraço depois de um dia cansativo e a pessoa com quem você vai compartilhar as maiores alegrias.

Quero ver nossos filhos crescerem, nossa casa se encher de histórias e nosso amor amadurecer com o tempo. Se existe algo que peço a Deus para o meu futuro, é que Ele me permita viver uma vida inteira tendo você como minha escolha, meu amor e minha família.`,
    signature: "Lice",
  },

  finale: {
    backgroundPhoto: "por-do-sol.jpg",
  },
};

/** MUSEU DO NOSSO AMOR — rascunhos para você revisar (títulos, datas, textos e fotos). */
export type Exhibit = {
  id: string;
  title: string;
  date: string;
  file: string; // foto em /public/photos
  focus: string; // ponto de foco do recorte do cartão (CSS object-position)
  teaser: string;
  description: string;
};

export const museum: Exhibit[] = [
  {
    id: "primeiro-encontro",
    title: "Nosso primeiro encontro",
    date: "2025",
    file: "risadas.jpg",
    focus: "50% 30%",
    teaser: "O dia em que o nervosismo virou riso.",
    description:
      "Existem encontros que a gente nunca planeja e que, mesmo assim, mudam tudo. Entre o nervosismo e as risadas, eu já sentia que algo especial estava começando. Foi ali que percebi que queria te ver de novo, e de novo, e de novo.",
  },
  {
    id: "primeiro-beijo",
    title: "Nosso primeiro beijo",
    date: "19.11.2025",
    file: "quase-beijo.jpg",
    focus: "50% 35%",
    teaser: "O mundo ficou em silêncio e só existíamos nós.",
    description:
      "19 de novembro de 2025. Foi um segundo, mas eu guardo como se fosse uma eternidade: o silêncio, o coração acelerado e a certeza de estar exatamente onde eu queria estar. Se existe um momento que eu viveria mil vezes, é esse.",
  },
  {
    id: "primeiras-fotos",
    title: "Nossas primeiras fotos",
    date: "Nosso primeiro ano",
    file: "retrato-v.jpg",
    focus: "35% 25%",
    teaser: "Duas caras de quem ainda estava se descobrindo.",
    description:
      "As primeiras fotos juntos são as minhas favoritas justamente por serem tão verdadeiras: sem pose, sem pressa, só a gente sendo a gente. Cada sorriso ali já carregava o começo de tudo o que viria depois.",
  },
  {
    id: "aventuras",
    title: "Nossas melhores aventuras",
    date: "Nosso primeiro ano",
    file: "por-do-sol.jpg",
    focus: "50% 60%",
    teaser: "Qualquer caminho fica bonito ao seu lado.",
    description:
      "Caminhar de mãos dadas com o sol se despedindo foi um dos presentes mais bonitos que a vida me deu. Não importa para onde a gente vá: com você, todo lugar vira aventura e todo pôr do sol vira nosso.",
  },
  {
    id: "momentos",
    title: "Momentos que nunca esquecerei",
    date: "Para sempre",
    file: "carinho.jpg",
    focus: "50% 40%",
    teaser: "Um carinho no cabelo vale mais que mil palavras.",
    description:
      "Os momentos que eu nunca vou esquecer não são os maiores nem os mais barulhentos. São os pequenos: seu abraço, seu cafuné, a calma que você me dá. É neles que eu me sinto em casa.",
  },
];

/** A NOSSA HISTÓRIA ESTÁ APENAS COMEÇANDO — sonhos e planos (rascunhos baseados nos seus textos). */
export type Dream = { icon: "plane" | "home" | "users" | "calendar" | "sparkles" | "infinity"; title: string; text: string };

export const dreams: Dream[] = [
  { icon: "plane", title: "Conhecer o mundo juntos", text: "Cada cantinho do mundo ganha sentido quando descoberto ao seu lado. Vamos colecionar viagens, paisagens e histórias." },
  { icon: "home", title: "Nossa casa", text: "Um lar cheio de risadas, de cuidado e de fotografias nossas espalhadas pelas paredes." },
  { icon: "users", title: "Nossa família", text: "Ver nossa família crescer cercada de amor, com a casa cheia de histórias para contar." },
  { icon: "calendar", title: "Muitos 4 de dezembro", text: "Celebrar cada aniversário ao seu lado, até que a conta dos anos perca o sentido." },
  { icon: "sparkles", title: "Seus sonhos, nossos sonhos", text: "Estar presente em cada conquista sua e comemorar cada vitória como se fosse minha." },
  { icon: "infinity", title: "Envelhecer juntos", text: "Segurar a sua mão por muitos anos e, um dia, contar nossas histórias para quem vier depois." },
];
