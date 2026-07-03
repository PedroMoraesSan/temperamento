import { questions } from "../data/questions";
import { TemperamentKey } from "../data/temperaments";

export type Answer = "A" | "B";
export type Answers = Record<number, Answer>;

export interface Result {
  key: TemperamentKey;
  temperature: "quente" | "frio";
  humidity: "umido" | "seco";
  block1: { a: number; b: number };
  block2: { a: number; b: number };
}

export function calculateResult(answers: Answers): Result {
  let b1a = 0;
  let b1b = 0;
  let b2a = 0;
  let b2b = 0;

  for (const q of questions) {
    const ans = answers[q.id];
    if (!ans) continue;
    if (q.block === 1) {
      ans === "A" ? b1a++ : b1b++;
    } else {
      ans === "A" ? b2a++ : b2b++;
    }
  }

  const temperature = b1a >= b1b ? "quente" : "frio";
  const humidity = b2a >= b2b ? "umido" : "seco";

  let key: TemperamentKey;
  if (temperature === "quente" && humidity === "umido") key = "sanguineo";
  else if (temperature === "quente" && humidity === "seco") key = "colerico";
  else if (temperature === "frio" && humidity === "umido") key = "fleumatico";
  else key = "melancolico";

  return {
    key,
    temperature,
    humidity,
    block1: { a: b1a, b: b1b },
    block2: { a: b2a, b: b2b },
  };
}
