export type QuizOption = { id: string; label: string; locked?: boolean };
export type QuizQuestion = {
  id: string;
  text: string;
  options: QuizOption[];
  correct: string; // id da alternativa correta
  correctMessage?: string; // mensagem especial ao acertar (opcional)
};

export const POINTS_PER_QUESTION = 20;
export const MSG_CORRECT = "Muito bem, meu amor! ❤️";
export const MSG_WRONG = "Opsss, essa não era a resposta! ❤️";
export const MSG_LOCKED = "NÃO É POSSÍVEL ENVIAR ESSA RESPOSTA!";
export const FINAL_DECLARATION =
  "Não importa quantas respostas você acertou. Se existe uma única coisa que quero que você saiba, é que eu escolheria você em todas as vidas, em todos os mundos e em todas as histórias. Você é minha escolha, meu amor e minha família.";

export const questions: QuizQuestion[] = [
  {
    id: "q1",
    text: "Quando começou oficialmente nossa história?",
    options: [
      { id: "A", label: "04/12/2025" },
      { id: "B", label: "14/12/2025" },
      { id: "C", label: "04/11/2025" },
      { id: "D", label: "24/12/2025" },
    ],
    correct: "A",
  },
  {
    id: "q2",
    text: "Qual foi o dia do primeiro beijo?",
    options: [
      { id: "A", label: "19/11/2025" },
      { id: "B", label: "20/10/2025" },
      { id: "C", label: "04/12/2025" },
      { id: "D", label: "16/10/2025" },
    ],
    correct: "A",
  },
  {
    id: "q3",
    text: "Que dia começamos a conversar?",
    options: [
      { id: "A", label: "05/11/2024" },
      { id: "B", label: "19/07/2025" },
      { id: "C", label: "16/12/2025" },
      { id: "D", label: "16/10/2025" },
    ],
    correct: "D",
  },
  {
    // PERGUNTA ESPECIAL: a alternativa A (Angel) é impossível de selecionar.
    id: "q4",
    text: "QUEM AMA MAIS?",
    options: [
      { id: "A", label: "Angel", locked: true },
      { id: "B", label: "Lice" },
    ],
    correct: "B",
    correctMessage: "ACERTOU! É CLARO QUE SOU EU! ❤️",
  },
  {
    id: "q5",
    text: "O que eu mais gosto em você?",
    options: [
      { id: "A", label: "Personalidade" },
      { id: "B", label: "Sorriso" },
      { id: "C", label: "Cabelo" },
    ],
    correct: "C",
  },
];
