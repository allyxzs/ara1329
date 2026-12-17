// demo.ts — deterministic offline demo: one fictional project, fixed date.
import { planejar } from "./musica.ts";
import type { Plano, ProjetoEntrada } from "./musica.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const PROJETO_DEMO: ProjetoEntrada = {
  title: "River & Harvest Songs",
  tradition: "fictional river-valley folk (demo)",
  ensembleSize: 6, experienceLevel: 3,
  weeks: 6, weeklyRehearsalHours: 3, rehearsalCostPerHour: 12,
  materialsCost: 180, budget: 1500, currency: "USD", targetSetMinutes: 45,
  repertoire: [
    { title: "Ferryman's Dawn", origin: "river valley (fictional)", durationMin: 4.5, difficulty: 2, energy: 3, tempoBpm: 92, key: "G", mode: "major", tuning: "standard", instruments: ["viola caipira", "frame drum", "voice"], status: "ready", sourceNote: "learned from demo elder A; credit in programme" },
    { title: "Harvest Reel", origin: "hill farms (fictional)", durationMin: 3.5, difficulty: 4, energy: 5, tempoBpm: 132, key: "D", mode: "mixolydian", tuning: "open D", instruments: ["fiddle", "viola caipira", "frame drum"], status: "rehearsing", sourceNote: "demo field recording 12; credit collector" },
    { title: "Lullaby for the Mill", origin: "mill town (fictional)", durationMin: 5, difficulty: 2, energy: 1, tempoBpm: 64, key: "A", mode: "dorian", tuning: "standard", instruments: ["voice", "nylon guitar"], status: "ready", sourceNote: "family song, demo singer B" },
    { title: "Wedding Procession", origin: "market town (fictional)", durationMin: 6, difficulty: 3, energy: 4, tempoBpm: 108, key: "C", mode: "major", tuning: "standard", instruments: ["fiddle", "accordion", "frame drum", "voice"], status: "learning", sourceNote: "demo archive tape 7" },
    { title: "Drought Chant", origin: "dry plateau (fictional)", durationMin: 4, difficulty: 3, energy: 2, tempoBpm: 72, key: "E", mode: "phrygian", tuning: "standard", instruments: ["voice", "frame drum", "berimbau"], status: "learning" },
    { title: "Night Market Dance", origin: "port quarter (fictional)", durationMin: 4.5, difficulty: 5, energy: 5, tempoBpm: 140, key: "A", mode: "harmonic minor", tuning: "standard", instruments: ["accordion", "fiddle", "nylon guitar"], status: "idea", sourceNote: "demo transcription, check with source community" },
    { title: "Rain on Tin Roofs", origin: "river valley (fictional)", durationMin: 5.5, difficulty: 3, energy: 2, tempoBpm: 80, key: "D", mode: "dorian", tuning: "DADGAD", instruments: ["nylon guitar", "voice"], status: "rehearsing", sourceNote: "demo elder A, second session" },
    { title: "Farewell at the Station", origin: "rail town (fictional)", durationMin: 4, difficulty: 2, energy: 3, tempoBpm: 88, key: "G", mode: "major", tuning: "standard", instruments: ["viola caipira", "voice", "accordion"], status: "ready", sourceNote: "demo songbook p. 41" },
  ],
  instruments: [
    { name: "viola caipira", family: "strings", count: 1, condition: 82, tuning: "standard", costToReady: 60 },
    { name: "fiddle", family: "strings", count: 1, condition: 38, tuning: "standard", costToReady: 240 },
    { name: "frame drum", family: "percussion", count: 2, condition: 90, tuning: "standard", costToReady: 0 },
    { name: "nylon guitar", family: "strings", count: 1, condition: 78, tuning: "standard", costToReady: 45 },
    { name: "accordion", family: "free reed", count: 1, condition: 66, tuning: "standard", costToReady: 130 },
    { name: "voice", family: "voice", count: 3, condition: 95, tuning: "standard", costToReady: 0 },
  ],
};

export type Lang = "en" | "pt" | "es";
const ROTULOS: Record<Lang, Record<string, string>> = {
  en: { demo: "demo (fictional project)", pieces: "Pieces", set: "Set", ready: "ready", readiness: "Readiness", rehearsal: "Rehearsal", needed: "needed", available: "available", budget: "Budget", total: "total", remaining: "remaining", order: "Suggested set order", alerts: "Alerts", none: "none", rec: "Recommendations", note: "Note: fictional demo data you would replace with your own. Credits, permissions and cultural context are the project's duty — this atelier plans, it does not appropriate." },
  pt: { demo: "demo (projeto fictício)", pieces: "Peças", set: "Repertório", ready: "pronto", readiness: "Prontidão", rehearsal: "Ensaios", needed: "necessários", available: "disponíveis", budget: "Orçamento", total: "total", remaining: "restante", order: "Ordem sugerida do show", alerts: "Alertas", none: "nenhum", rec: "Recomendações", note: "Nota: dados fictícios da demo, para substituir pelos seus. Créditos, permissões e contexto cultural são dever do projeto — este ateliê planeja, não se apropria." },
  es: { demo: "demo (proyecto ficticio)", pieces: "Piezas", set: "Repertorio", ready: "listo", readiness: "Preparación", rehearsal: "Ensayos", needed: "necesarios", available: "disponibles", budget: "Presupuesto", total: "total", remaining: "restante", order: "Orden sugerido del concierto", alerts: "Alertas", none: "ninguna", rec: "Recomendaciones", note: "Nota: datos ficticios de la demo, para reemplazar por los tuyos. Créditos, permisos y contexto cultural son deber del proyecto: este atelier planifica, no se apropia." },
};

export function executarDemo(): Plano {
  return planejar(PROJETO_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(p: Plano = executarDemo(), titulo?: string, lang: Lang = "en"): string {
  const L = ROTULOS[lang] ?? ROTULOS.en;
  const s = p.summary;
  const lines = [
    `ARA 1329 Traditional Music Atelier — ${titulo ?? L.demo} (${p.referenceDate})`,
    `"${p.title}" · ${p.tradition}`,
    `${L.pieces}: ${s.pieceCount} · ${L.set}: ${s.totalSetMinutes} min (${s.readyMinutes} min ${L.ready}) · ${L.readiness}: ${s.readinessScore}/100 (${s.band})`,
    `${L.rehearsal}: ${s.rehearsalHoursNeeded}h ${L.needed} / ${s.rehearsalHoursAvailable}h ${L.available} (${s.rehearsalCoveragePct}%)`,
    `${L.budget}: ${L.total} ${s.totalCost} ${p.currency} / ${s.budget} (${L.remaining} ${s.budgetRemaining})`,
    "",
    ...p.pieces.map((x) =>
      `  ${x.title.padEnd(26)} ${String(x.durationMin).padStart(4)}min diff ${x.difficulty} energy ${x.energy} ${x.status.padEnd(10)} ${x.readinessPct}% ${x.rehearsalHoursNeeded}h`),
    "",
    `${L.order}: ${p.suggestedSetOrder.join(" → ")}`,
    "",
    `${L.alerts}: ${p.alerts.length ? "" : L.none}`,
    ...p.alerts.map((a) => `  [${a.severity}] ${a.type} · ${a.subject} · ${a.detail}`),
    "",
    `${L.rec}: ${s.recommendations.join(", ")}`,
    L.note,
  ];
  return lines.join("\n") + "\n";
}
