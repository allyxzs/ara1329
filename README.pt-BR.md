# ARA 1329 · Ateliê de Música Tradicional

[English](README.md) · **Português** · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo do ARA 1329">

> Uma bancada de luteria para projetos inspirados em música tradicional —
> repertório, instrumentos, afinações, ensaios e orçamento, planejados
> localmente e com privacidade.

Família ARA 13xx (Cultura, Memória & Futuro). TypeScript em Node 22+
(type stripping nativo), **zero dependências**, servidor só em
`127.0.0.1:13290`. Interface trilíngue **EN / PT / ES** (inglês padrão,
seletor, preferência salva em localStorage).

## O que faz

Você descreve um projeto inspirado em música tradicional; o ateliê planeja:

- **Repertório na escala** — cada peça (duração, dificuldade, energia,
  afinação, instrumentos necessários, estado ideia→pronta, fonte/crédito)
  ganha prontidão % e horas de ensaio necessárias.
- **Instrumentos na bancada** — condição, afinação, quantidade e custo para
  deixar pronto; estado pronto / revisão / reparo; em quantas peças é usado.
- **Prontidão (0–100)** — repertório 40, bancada 25, cobertura de ensaios 20,
  orçamento 15 → pronto para o palco / quase lá / na bancada / esboço inicial.
- **Ordem sugerida do show** — abre em energia média, alterna energia,
  prefere manter a mesma afinação em sequência, fecha na maior energia.
- **Grupos de afinação** e **alertas de bancada**: instrumento faltando,
  condição ruim, reafinação necessária, acima do orçamento, ensaios
  insuficientes, show curto, fonte/crédito faltando, dificuldade acima do
  nível do grupo.
- **Orçamento e tempo** — custos de instrumentos + horas de ensaio × valor +
  materiais contra seu orçamento; horas necessárias vs. semanas × horas.

## Demo (determinística, offline, fictícia)

```console
$ ./bin/ara1329 demo
ARA 1329 Traditional Music Atelier — demo (fictional project) (2026-12-17)
"River & Harvest Songs" · fictional river-valley folk (demo)
Pieces: 8 · Set: 37 min (13.5 min ready) · Readiness: 75.04/100 (nearly-there)
Rehearsal: 16.34h needed / 18h available (110.16%)
Budget: total 871 USD / 1500 (remaining 629)

Suggested set order: Ferryman's Dawn → Lullaby for the Mill → Night Market
Dance → Drought Chant → Wedding Procession → Rain on Tin Roofs →
Farewell at the Station → Harvest Reel

Alerts:
  [high] instrument-condition · fiddle · condition=38 used-by=3
  [high] missing-instrument · berimbau · needed-by=Drought Chant
  [medium] set-too-short · set=37min target=45min
  [medium] tuning-mismatch · Harvest Reel · piece-tuning=open D
  [low] missing-source · Drought Chant · no source/credit note
Recommendations: find-missing-instruments, repair-bench-first,
credit-sources, plan-retuning
```

Também: `./bin/ara1329 demo --json`, `./bin/ara1329 demo --lang pt|es`.

![print](assets/print.png)

![gráfico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1329 serve                 # http://127.0.0.1:13290/
./bin/ara1329 plan exemplo/projeto.json
./bin/ara1329 plan meu-projeto.json --json
./bin/ara1329 grafico > assets/grafico.svg
./bin/ara1329 --version
make check                          # testes + diff do gráfico determinístico
```

JSON de entrada: um objeto de projeto (ou `{"project": {...}}`) —
`title`, `tradition`, `ensembleSize`, `experienceLevel` (1–5), `weeks`,
`weeklyRehearsalHours`, `rehearsalCostPerHour`, `materialsCost`, `budget`,
`currency`, `targetSetMinutes`, `repertoire[]` (`title`, `origin`,
`durationMin`, `difficulty` 1–5, `energy` 1–5, `tuning`, `instruments[]`,
`status` idea|learning|rehearsing|ready, `sourceNote`) e `instruments[]`
(`name`, `family`, `count`, `condition` 0–100, `tuning`, `costToReady`).
Veja `exemplo/projeto.json`.

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1329","porta":13290}`
- `GET /api/demo` → plano da demo fictícia em JSON
- `POST /api/plan` → planeja um projeto a partir do corpo JSON

## Testes

```bash
node --test tests/*.test.ts   # núcleo, servidor, trilíngue EN/PT/ES
```

## Privacidade

Local e privado: escuta só em `127.0.0.1:13290`, sem conta, sem telemetria,
sem rede externa, sem CDN. Os dados do seu projeto não saem da máquina.

## Limites honestos

Este ateliê só planeja com os números que você fornece. Não compõe, não
grava e não conhece tradição alguma por si — não julga autenticidade, e
**créditos, permissões e contexto cultural são dever do projeto**, não da
ferramenta. Prontidão e estimativas de ensaio são fórmulas simples e
transparentes, não o ouvido de um professor. Projeto, peças e tradição da
demo são fictícios; substitua pelas suas fontes, com crédito.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
