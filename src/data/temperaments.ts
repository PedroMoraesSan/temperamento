import { colors } from "../theme";

export type TemperamentKey = "sanguineo" | "colerico" | "fleumatico" | "melancolico";

export interface Temperament {
  key: TemperamentKey;
  name: string;
  emoji: string;
  tagline: string;
  color: string;
  strengths: string[];
  weaknesses: string[];
}

export const temperaments: Record<TemperamentKey, Temperament> = {
  sanguineo: {
    key: "sanguineo",
    name: "Sanguíneo",
    emoji: "🎉",
    tagline: "Quente + Úmido — a alma da festa",
    color: colors.sun,
    strengths: [
      "Comunicativo e sociável, cria conexões facilmente",
      "Entusiasta e otimista, traz ânimo aos outros",
      "Flexível e adaptável a diferentes situações",
      "Empático e caloroso, com carinho genuíno",
    ],
    weaknesses: [
      "Impulsivo, age sem pensar nas consequências",
      "Dificuldade em manter o foco",
      "Tende a desistir quando fica difícil",
      "Luta para estabelecer limites",
    ],
  },
  colerico: {
    key: "colerico",
    name: "Colérico",
    emoji: "🔥",
    tagline: "Quente + Seco — o líder nato",
    color: colors.coral,
    strengths: [
      "Determinado e motivado, líder natural",
      "Eficiente e focado em metas",
      "Corajoso e resiliente, inspira confiança",
      "Assertivo e direto na comunicação",
    ],
    weaknesses: [
      "Pode parecer dominador ou autoritário",
      "Impaciente com quem não acompanha seu ritmo",
      "Propenso a conflitos por ser competitivo",
      "Às vezes negligencia as emoções alheias",
    ],
  },
  fleumatico: {
    key: "fleumatico",
    name: "Fleumático",
    emoji: "🌿",
    tagline: "Frio + Úmido — a paz em pessoa",
    color: colors.mint,
    strengths: [
      "Calmo e equilibrado, traz estabilidade",
      "Paciente e tolerante, lida com tudo com serenidade",
      "Gentil e compassivo, oferece conforto",
      "Observador e atento às necessidades alheias",
    ],
    weaknesses: [
      "Pode parecer passivo ou indiferente",
      "Evita confrontos e decisões difíceis",
      "Dificuldade em expressar as próprias necessidades",
      "Propenso à inércia e à falta de motivação",
    ],
  },
  melancolico: {
    key: "melancolico",
    name: "Melancólico",
    emoji: "🎨",
    tagline: "Frio + Seco — o profundo e leal",
    color: colors.lilac,
    strengths: [
      "Profundo e reflexivo, com perspectiva ponderada",
      "Caprichoso, faz tudo bem feito",
      "Leal e comprometido com relacionamentos",
      "Sensível e empático, conecta-se com a dor dos outros",
    ],
    weaknesses: [
      "Propenso a preocupações e ansiedades excessivas",
      "Perfeccionista, sofre com a autocrítica",
      "Retraído, luta para compartilhar suas lutas",
      "Tende a se isolar quando sobrecarregado",
    ],
  },
};

export const finalMessage =
  "Você TEM um temperamento, mas você É filho(a) de um Deus que com amor te ama.";
