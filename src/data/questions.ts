export type Block = 1 | 2;

export interface Question {
  id: number;
  block: Block;
  a: string;
  b: string;
}

// Bloco 1 (1-21): mede Temperatura (A = quente, B = frio)
// Bloco 2 (22-33): mede Umidade (A = úmido, B = seco)
export const questions: Question[] = [
  { id: 1, block: 1, a: "Quando sou apresentado a alguém, me sinto confortável e logo desenvolvo uma conversa. Gosto de conhecer pessoas novas.", b: "Até converso, mas não me sinto super confortável." },
  { id: 2, block: 1, a: "Quando chego numa igreja nova, logo tento conhecer as pessoas.", b: "Fico quieto analisando o ambiente." },
  { id: 3, block: 1, a: "Quando me apresentam uma nova ideia, reajo rapidamente dando minha opinião.", b: "Demoro a reagir. Preciso pensar primeiro." },
  { id: 4, block: 1, a: "Numa notícia inesperada, sinto necessidade de ligar para alguém e desabafar.", b: "Numa notícia inesperada, sinto necessidade de me recolher para refletir." },
  { id: 5, block: 1, a: "Processo minhas emoções enquanto falo sobre elas.", b: "Processo minhas emoções enquanto fico sozinho pensando." },
  { id: 6, block: 1, a: "Quando fico com raiva, tendo a explodir com facilidade.", b: "Só explodo depois de muita raiva ou decepção acumuladas." },
  { id: 7, block: 1, a: "Me considero empolgado e até exagerado quando gosto de algo.", b: "Não costumo ficar empolgado." },
  { id: 8, block: 1, a: "Sou extrovertido. Me comunico bem e defendo minhas ideias.", b: "Sou introvertido. Tenho opinião, mas nem tudo precisa ser dito." },
  { id: 9, block: 1, a: "Gosto de estar com pessoas. Gosto de ter a casa cheia.", b: "Até gosto de pessoas, mas preciso da minha solitude e do silêncio." },
  { id: 10, block: 1, a: "Não tenho problema em ser o centro das atenções. Até gosto.", b: "Não gosto de ser o centro das atenções." },
  { id: 11, block: 1, a: "Gosto bastante de conversar e falo com desenvoltura.", b: "Sou mais introspectivo." },
  { id: 12, block: 1, a: "Sou rápido para decidir.", b: "Demoro para decidir. Posso ser indeciso." },
  { id: 13, block: 1, a: "Demonstro meus sentimentos com muita facilidade.", b: "Pareço frio, mas na verdade não demonstro com facilidade." },
  { id: 14, block: 1, a: "Confesso que tenho pavio curto.", b: "Passo raiva, mas consigo me controlar." },
  { id: 15, block: 1, a: "Às vezes me intrometo onde não fui chamado para tentar ajudar.", b: "Espero ter abertura para ajudar. Não gosto que invadam minha privacidade." },
  { id: 16, block: 1, a: "Gosto de ser quem fala mais e comanda o grupo.", b: "Gosto de ouvir as pessoas falarem." },
  { id: 17, block: 1, a: "Sou uma pessoa agitada e cheia de energia.", b: "Sou uma pessoa mais calma e devagar (pelo menos por fora)." },
  { id: 18, block: 1, a: "Considero tudo urgente. As decisões não podem esperar.", b: "Sou mais lento para decidir. Preciso de tempo." },
  { id: 19, block: 1, a: "Tenho atitudes impulsivas. Já errei por impulsividade.", b: "Costumo ponderar antes de agir." },
  { id: 20, block: 1, a: "Gosto de sair, passear e gastar toda a energia que tenho.", b: "Prefiro ficar em casa, descansando, vendo um filme." },
  { id: 21, block: 1, a: "Sou aventureiro. Gosto de movimento.", b: "Sou quieto. Gosto da minha rotina." },

  { id: 22, block: 2, a: "Costumo perdoar muito fácil. Penso que a pessoa teve seus motivos.", b: "Quando me machuco, acho difícil perdoar. Levo muito a sério." },
  { id: 23, block: 2, a: "Não sou muito apegado às regras. A vida precisa ser mais leve.", b: "O certo é certo, o errado é errado. Não existe meio-termo." },
  { id: 24, block: 2, a: "Não sou muito focado. Posso ser meio avoado.", b: "Sou focado nos meus objetivos e vou até o fim." },
  { id: 25, block: 2, a: "Sou meio esquecido. Os acontecimentos não me marcam muito.", b: "Tenho ótima memória. Lembro com detalhes de sentimentos do passado." },
  { id: 26, block: 2, a: "Me considero uma pessoa com mais amigos que o normal. Gosto de fazer amizade.", b: "Sou de pouquíssimos e bons amigos, e muito leal a eles." },
  { id: 27, block: 2, a: "Gosto de mudanças. Sou bem adaptável.", b: "Não gosto de mudanças. Prefiro a estabilidade do que já conheço." },
  { id: 28, block: 2, a: "Ao dar minha opinião, penso em como as pessoas vão se sentir.", b: "Ao dar minha opinião, defendo meus valores e a verdade. Sou 'sim, sim' / 'não, não'." },
  { id: 29, block: 2, a: "Convivo bem com pessoas que pensam diferente de mim.", b: "Prefiro conviver com quem pensa igual a mim." },
  { id: 30, block: 2, a: "Quando algo difícil acontece, sofro muito, mas com o tempo ressignifico.", b: "Sofro por muito tempo. Fico marcado e acho difícil esquecer." },
  { id: 31, block: 2, a: "Costumo ser de boa e flexível.", b: "Costumo ser mais tenso e teimoso." },
  { id: 32, block: 2, a: "Tenho facilidade com opiniões contrárias. Cada um pensa o que quer.", b: "Acho difícil entender pensamentos diferentes. Minha opinião é a correta." },
  { id: 33, block: 2, a: "Perdoo com muita facilidade. Às vezes me sinto bobo.", b: "Não perdoo tão fácil assim." },
];

export const totalQuestions = questions.length;
