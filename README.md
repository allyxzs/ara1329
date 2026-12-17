# ARA 1329 · Traditional Music Atelier

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1329 logo">

> A luthier's bench for projects inspired by traditional music — repertoire,
> instruments, tunings, rehearsals and budget, planned locally and privately.

Family ARA 13xx (Culture, Memory & Future). TypeScript on Node 22+ (native
type stripping), **zero dependencies**, server only on `127.0.0.1:13290`.
Trilingual interface **EN / PT / ES** (English default, selector, preference
saved in localStorage).

## What it does

You describe a project inspired by traditional music; the atelier plans it:

- **Repertoire on the fretboard** — each piece (duration, difficulty, energy,
  tuning, instruments needed, status idea→ready, source/credit note) gets a
  readiness % and rehearsal hours needed.
- **Instruments on the bench** — condition, tuning, count and cost to get
  ready; bench state ready / service / repair; how many pieces use each one.
- **Readiness score (0–100)** — repertoire 40, bench 25, rehearsal coverage
  20, budget 15 → stage-ready / nearly-there / on-the-bench / early-sketch.
- **Suggested set order** — opens mid-energy, alternates energy, prefers
  keeping the same tuning back-to-back, closes on the highest energy.
- **Tuning groups** and **bench alerts**: missing instrument, poor condition,
  retuning needed, over budget, rehearsal shortfall, set too short, missing
  source/credit, difficulty above the ensemble's experience.
- **Budget & time** — instrument costs + rehearsal hours × rate + materials
  against your budget; rehearsal hours needed vs. weeks × weekly hours.

## Demo (deterministic, offline, fictional)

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

Also: `./bin/ara1329 demo --json`, `./bin/ara1329 demo --lang pt|es`.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Run it

```bash
./bin/ara1329 serve                 # http://127.0.0.1:13290/
./bin/ara1329 plan exemplo/projeto.json
./bin/ara1329 plan my-project.json --json
./bin/ara1329 grafico > assets/grafico.svg
./bin/ara1329 --version
make check                          # tests + deterministic chart diff
```

Input JSON: one project object (or `{"project": {...}}`) — `title`,
`tradition`, `ensembleSize`, `experienceLevel` (1–5), `weeks`,
`weeklyRehearsalHours`, `rehearsalCostPerHour`, `materialsCost`, `budget`,
`currency`, `targetSetMinutes`, `repertoire[]` (`title`, `origin`,
`durationMin`, `difficulty` 1–5, `energy` 1–5, `tuning`, `instruments[]`,
`status` idea|learning|rehearsing|ready, `sourceNote`) and `instruments[]`
(`name`, `family`, `count`, `condition` 0–100, `tuning`, `costToReady`).
See `exemplo/projeto.json`.

## API (local only)

- `GET /api/health` → `{"ok":true,"agente":"ara1329","porta":13290}`
- `GET /api/demo` → the fictional demo plan as JSON
- `POST /api/plan` → plan a project from a JSON body

## Tests

```bash
node --test tests/*.test.ts   # core, server, trilingual EN/PT/ES
```

## Privacy

Local and private: binds only `127.0.0.1:13290`, no account, no telemetry,
no external network, no CDN. Your project data never leaves the machine.

## Honest limits

This atelier only plans with numbers you provide. It composes nothing,
records nothing and knows no tradition by itself — it cannot judge
authenticity, and **credits, permissions and cultural context are the
project's duty**, not the tool's. Readiness and rehearsal estimates are
simple transparent formulas, not a teacher's ear. The demo project, pieces
and tradition are fictional; replace them with your own, credited sources.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
