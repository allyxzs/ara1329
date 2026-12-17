# ARA 1329 · Atelier de Música Tradicional

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo de ARA 1329">

> Un banco de luthería para proyectos inspirados en la música tradicional:
> repertorio, instrumentos, afinaciones, ensayos y presupuesto, planificados
> localmente y con privacidad.

Familia ARA 13xx (Cultura, Memoria y Futuro). TypeScript en Node 22+
(type stripping nativo), **cero dependencias**, servidor solo en
`127.0.0.1:13290`. Interfaz trilingüe **EN / PT / ES** (inglés por defecto,
selector, preferencia guardada en localStorage).

## Qué hace

Describes un proyecto inspirado en la música tradicional; el atelier lo planifica:

- **Repertorio en el mástil** — cada pieza (duración, dificultad, energía,
  afinación, instrumentos necesarios, estado idea→lista, fuente/crédito)
  recibe preparación % y horas de ensayo necesarias.
- **Instrumentos en el banco** — condición, afinación, cantidad y costo para
  dejarlo listo; estado listo / revisión / reparación; en cuántas piezas se usa.
- **Preparación (0–100)** — repertorio 40, banco 25, cobertura de ensayos 20,
  presupuesto 15 → listo para el escenario / casi listo / en el banco / boceto inicial.
- **Orden sugerido del concierto** — abre con energía media, alterna energía,
  prefiere mantener la misma afinación seguida, cierra con la mayor energía.
- **Grupos de afinación** y **alertas de banco**: instrumento faltante, mala
  condición, reafinación necesaria, sobre el presupuesto, ensayos
  insuficientes, concierto corto, falta fuente/crédito, dificultad sobre el
  nivel del grupo.
- **Presupuesto y tiempo** — costos de instrumentos + horas de ensayo × tarifa
  + materiales contra tu presupuesto; horas necesarias vs. semanas × horas.

## Demo (determinística, offline, ficticia)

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

También: `./bin/ara1329 demo --json`, `./bin/ara1329 demo --lang pt|es`.

![print](assets/print.png)

![gráfico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1329 serve                 # http://127.0.0.1:13290/
./bin/ara1329 plan exemplo/projeto.json
./bin/ara1329 plan mi-proyecto.json --json
./bin/ara1329 grafico > assets/grafico.svg
./bin/ara1329 --version
make check                          # tests + diff del gráfico determinístico
```

JSON de entrada: un objeto de proyecto (o `{"project": {...}}`) —
`title`, `tradition`, `ensembleSize`, `experienceLevel` (1–5), `weeks`,
`weeklyRehearsalHours`, `rehearsalCostPerHour`, `materialsCost`, `budget`,
`currency`, `targetSetMinutes`, `repertoire[]` (`title`, `origin`,
`durationMin`, `difficulty` 1–5, `energy` 1–5, `tuning`, `instruments[]`,
`status` idea|learning|rehearsing|ready, `sourceNote`) e `instruments[]`
(`name`, `family`, `count`, `condition` 0–100, `tuning`, `costToReady`).
Mira `exemplo/projeto.json`.

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1329","porta":13290}`
- `GET /api/demo` → plan de la demo ficticia en JSON
- `POST /api/plan` → planifica un proyecto desde el cuerpo JSON

## Tests

```bash
node --test tests/*.test.ts   # núcleo, servidor, trilingüe EN/PT/ES
```

## Privacidad

Local y privado: escucha solo en `127.0.0.1:13290`, sin cuenta, sin
telemetría, sin red externa, sin CDN. Los datos de tu proyecto no salen
de la máquina.

## Límites honestos

Este atelier solo planifica con los números que tú aportas. No compone, no
graba y no conoce ninguna tradición por sí mismo: no juzga autenticidad, y
**créditos, permisos y contexto cultural son deber del proyecto**, no de la
herramienta. La preparación y las estimaciones de ensayo son fórmulas
simples y transparentes, no el oído de un profesor. El proyecto, las piezas
y la tradición de la demo son ficticios; reemplázalos por tus fuentes, con crédito.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
