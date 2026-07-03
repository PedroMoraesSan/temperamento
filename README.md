# Saiba seu Temperamento 🧭

App web (React Native + Expo) que descobre o temperamento da pessoa a partir de 33 perguntas simples (A ou B). Sem login e sem banco de dados — tudo roda no cliente.

## Como funciona

1. **Boas-vindas**: a pessoa lê as instruções e coloca o nome.
2. **Quiz**: 33 perguntas em 2 blocos, uma por vez, com barra de progresso.
   - Bloco 1 (1–21) mede a **Temperatura**: mais A → quente, mais B → frio.
   - Bloco 2 (22–33) mede a **Umidade**: mais A → úmido, mais B → seco.
3. **Resultado**: combina as duas dimensões e mostra o temperamento com pontos fortes, pontos de atenção e uma mensagem final.

| Temperatura | Umidade | Temperamento |
|-------------|---------|--------------|
| Quente      | Úmido   | Sanguíneo    |
| Quente      | Seco    | Colérico     |
| Frio        | Úmido   | Fleumático   |
| Frio        | Seco    | Melancólico  |

## Rodando localmente

```bash
npm install
npm run web      # dev em http://localhost:8081
```

## Deploy no Netlify

O projeto já inclui `netlify.toml`. Conecte o repositório no Netlify e o deploy roda automaticamente:

- **Build command:** `npm run build:web`
- **Publish directory:** `dist`

Ou faça deploy manual:

```bash
npm run build:web
# publique a pasta dist/ no Netlify
```

## Estrutura

```
App.tsx                  # fluxo (welcome → quiz → result) + fontes
src/theme.ts             # cores e fontes (Caveat + Nunito)
src/data/questions.ts    # as 33 perguntas
src/data/temperaments.ts # descrições dos 4 temperamentos
src/logic/calculate.ts   # cálculo do resultado
src/components/          # componentes cartoon (botão, card, opção, progresso)
src/screens/             # telas Welcome, Quiz, Result
```

## Design

Tom leve e divertido, estilo cartoon com contornos grossos e sombras "adesivo".
Fontes do Google: **Caveat** (manuscrita, para títulos) e **Nunito** (arredondada, para texto).
