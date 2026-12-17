import { test } from "node:test";
import assert from "node:assert/strict";
import { planejar, ordemDoSet, ErroMusica } from "../src/musica.ts";
import { executarDemo, relatorioDemo, PROJETO_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = () => JSON.parse(JSON.stringify(PROJETO_DEMO));

test("demo is deterministic with known headline numbers", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.pieceCount, 8);
  assert.equal(a.summary.totalSetMinutes, 37);
  assert.equal(a.summary.readyMinutes, 13.5);
  assert.equal(a.summary.rehearsalHoursNeeded, 16.34);
  assert.equal(a.summary.rehearsalHoursAvailable, 18);
  assert.equal(a.summary.totalCost, 871);
  assert.equal(a.summary.budgetRemaining, 629);
  assert.equal(a.summary.readinessScore, 75.04);
  assert.equal(a.summary.band, "nearly-there");
  assert.deepEqual(a.summary.missingInstruments, ["berimbau"]);
  assert.equal(a.summary.piecesWithoutSource, 1);
});

test("alerts cover missing instrument, condition, tuning, source, stretch", () => {
  const types = new Set(executarDemo().alerts.map((x) => x.type));
  for (const t of ["missing-instrument", "instrument-condition", "tuning-mismatch",
    "missing-source", "difficulty-stretch", "set-too-short"])
    assert.ok(types.has(t as never), t);
  const sev = executarDemo().alerts.map((x) => x.severity);
  assert.equal(sev[0], "high"); // sorted most severe first
});

test("over-budget and rehearsal-shortfall fire when numbers say so", () => {
  const p = base(); p.budget = 100; p.weeks = 1; p.weeklyRehearsalHours = 1;
  const plano = planejar(p);
  const types = plano.alerts.map((x) => x.type);
  assert.ok(types.includes("over-budget"));
  assert.ok(types.includes("rehearsal-shortfall"));
  assert.ok(plano.summary.recommendations.includes("trim-budget"));
  assert.ok(plano.summary.recommendations.includes("add-rehearsal-time"));
  assert.ok(plano.summary.budgetRemaining < 0);
});

test("a fully ready project scores stage-ready with no critical alerts", () => {
  const plano = planejar({
    title: "Ready", ensembleSize: 2, weeks: 4, weeklyRehearsalHours: 2, budget: 500,
    repertoire: [{ title: "Song", durationMin: 4, difficulty: 2, energy: 3, status: "ready", instruments: ["voice"], sourceNote: "credited" }],
    instruments: [{ name: "voice", condition: 100, costToReady: 0 }],
  });
  assert.equal(plano.summary.band, "stage-ready");
  assert.ok(plano.summary.readinessScore >= 85);
  assert.equal(plano.alerts.length, 0);
  assert.deepEqual(plano.summary.recommendations, ["keep-polishing"]);
});

test("suggested set order is a permutation, closes on highest energy", () => {
  const plano = executarDemo();
  assert.deepEqual([...plano.suggestedSetOrder].sort(),
    plano.pieces.map((p) => p.title).sort());
  const last = plano.pieces.find((p) => p.title === plano.suggestedSetOrder.at(-1))!;
  assert.equal(last.energy, Math.max(...plano.pieces.map((p) => p.energy)));
  assert.deepEqual(ordemDoSet(plano.pieces.slice(0, 2)),
    plano.pieces.slice(0, 2).map((p) => p.title));
});

test("tuning groups aggregate minutes", () => {
  const g = executarDemo().tuningGroups;
  assert.equal(g.reduce((s, x) => s + x.minutes, 0), 37);
  assert.equal(g[0].tuning, "standard");
  assert.ok(g.some((x) => x.tuning === "DADGAD" && x.pieces === 1));
});

test("validation rejects bad input with ErroMusica", () => {
  const bad: unknown[] = [
    null, [], {}, { ...base(), repertoire: [] },
    { ...base(), budget: -1 },
    { ...base(), ensembleSize: 0 },
    (() => { const p = base(); p.repertoire[0].difficulty = 9; return p; })(),
    (() => { const p = base(); p.repertoire[0].status = "done"; return p; })(),
    (() => { const p = base(); p.repertoire[1].title = p.repertoire[0].title; return p; })(),
    (() => { const p = base(); p.instruments[0].condition = 101; return p; })(),
    (() => { const p = base(); p.repertoire[0].instruments = "fiddle"; return p; })(),
  ];
  for (const b of bad) assert.throws(() => planejar(b), ErroMusica);
});

test("accepts {project: ...} wrapper and defaults", () => {
  const plano = planejar({ project: base() });
  assert.equal(plano.title, "River & Harvest Songs");
  const minimal = planejar({
    title: "Min", ensembleSize: 1, weeks: 1, weeklyRehearsalHours: 1, budget: 0,
    repertoire: [{ title: "A", durationMin: 3, difficulty: 1 }], instruments: [],
  });
  assert.equal(minimal.pieces[0].status, "idea");
  assert.equal(minimal.currency, "USD");
});

test("report speaks en/pt/es and chart is deterministic SVG", () => {
  assert.match(relatorioDemo(executarDemo(), undefined, "en"), /Pieces: 8/);
  assert.match(relatorioDemo(executarDemo(), undefined, "pt"), /Peças: 8/);
  assert.match(relatorioDemo(executarDemo(), undefined, "es"), /Piezas: 8/);
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes("75.04/100"));
});
