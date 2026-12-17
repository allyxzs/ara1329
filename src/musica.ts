// musica.ts — core of ARA 1329 Traditional Music Atelier.
// Pure, deterministic, offline. Plans a project inspired by traditional
// music from data YOU supply: repertoire (duration, difficulty, energy,
// tuning, instruments, status, source/credit), instruments on the bench
// (condition, tuning, cost to get ready), rehearsal time and budget.
// It composes nothing, records nothing and knows no tradition by itself:
// credits, permissions and cultural context remain the project's duty.

export type Status = "idea" | "learning" | "rehearsing" | "ready";
export type Severidade = "critical" | "high" | "medium" | "low";
export type TipoAlerta =
  | "missing-instrument" | "instrument-condition" | "tuning-mismatch"
  | "over-budget" | "rehearsal-shortfall" | "set-too-short"
  | "missing-source" | "difficulty-stretch";

export interface PecaEntrada {
  title: string;
  origin?: string;          // place / community / source tradition, as you credit it
  durationMin: number;      // > 0
  difficulty: number;       // 1..5
  energy?: number;          // 1..5, default 3
  tempoBpm?: number;
  key?: string;
  mode?: string;
  tuning?: string;          // e.g. "standard", "open G", "DADGAD"
  instruments?: string[];   // instrument names this piece needs
  status?: Status;          // default "idea"
  sourceNote?: string;      // where you learned it / who to credit
}
export interface InstrumentoEntrada {
  name: string;
  family?: string;          // strings, winds, percussion, voice...
  count?: number;           // default 1
  condition: number;        // 0..100
  tuning?: string;
  costToReady?: number;     // repair / strings / setup cost, default 0
}
export interface ProjetoEntrada {
  title: string;
  tradition?: string;
  ensembleSize: number;
  experienceLevel?: number; // 1..5, default 3
  weeks: number;
  weeklyRehearsalHours: number;
  rehearsalCostPerHour?: number;
  materialsCost?: number;
  budget: number;
  currency?: string;        // default "USD" (label only, no conversion)
  targetSetMinutes?: number;
  referenceDate?: string;
  repertoire: PecaEntrada[];
  instruments: InstrumentoEntrada[];
}

export interface Alerta { type: TipoAlerta; severity: Severidade; subject: string; detail: string }
export interface PecaPlanejada {
  title: string; origin: string; durationMin: number; difficulty: number;
  energy: number; tuning: string; status: Status; readinessPct: number;
  rehearsalHoursNeeded: number; missingInstruments: string[];
  hasSourceNote: boolean;
}
export interface InstrumentoPlanejado {
  name: string; family: string; count: number; condition: number;
  tuning: string; costToReady: number; usedByPieces: number; benchState: "ready" | "service" | "repair";
}
export interface Plano {
  title: string; tradition: string; referenceDate: string; currency: string;
  pieces: PecaPlanejada[];
  instruments: InstrumentoPlanejado[];
  suggestedSetOrder: string[];
  tuningGroups: { tuning: string; pieces: number; minutes: number }[];
  alerts: Alerta[];
  summary: {
    pieceCount: number; instrumentCount: number; ensembleSize: number;
    totalSetMinutes: number; readyMinutes: number; targetSetMinutes: number | null;
    repertoireReadinessPct: number; meanDifficulty: number;
    rehearsalHoursAvailable: number; rehearsalHoursNeeded: number;
    rehearsalCoveragePct: number;
    instrumentCost: number; rehearsalCost: number; materialsCost: number;
    totalCost: number; budget: number; budgetRemaining: number;
    missingInstruments: string[]; piecesWithoutSource: number;
    readinessScore: number; band: "stage-ready" | "nearly-there" | "on-the-bench" | "early-sketch";
    recommendations: string[];
  };
}
export class ErroMusica extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;
const norm = (s: string) => s.trim().toLowerCase();
const STATUS_READINESS: Record<Status, number> = { idea: 10, learning: 40, rehearsing: 75, ready: 100 };
// Rehearsal hours to bring one minute of music to ready, by status & difficulty.
const STATUS_FACTOR: Record<Status, number> = { idea: 0.30, learning: 0.20, rehearsing: 0.10, ready: 0.02 };

function obj(v: unknown, what: string): Record<string, unknown> {
  if (v === null || typeof v !== "object" || Array.isArray(v))
    throw new ErroMusica(`${what} must be an object`);
  return v as Record<string, unknown>;
}
function num(v: unknown, field: string, what: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroMusica(`${what}: field "${field}" must be a finite number`);
  return v;
}
function optNum(p: Record<string, unknown>, field: string, what: string): number | undefined {
  return p[field] === undefined ? undefined : num(p[field], field, what);
}
function str(v: unknown, fallback = ""): string {
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}
function range(v: number, lo: number, hi: number, field: string, what: string): number {
  if (v < lo || v > hi) throw new ErroMusica(`${what}: ${field} must be ${lo}..${hi}`);
  return v;
}

export function validarProjeto(raw: unknown): ProjetoEntrada {
  const p = obj(raw, "project");
  const title = str(p.title, "Untitled project");
  const ensembleSize = num(p.ensembleSize, "ensembleSize", "project");
  if (!Number.isInteger(ensembleSize) || ensembleSize < 1 || ensembleSize > 200)
    throw new ErroMusica("project: ensembleSize must be an integer 1..200");
  const weeks = range(num(p.weeks, "weeks", "project"), 0, 260, "weeks", "project");
  const weeklyRehearsalHours = range(num(p.weeklyRehearsalHours, "weeklyRehearsalHours", "project"), 0, 80, "weeklyRehearsalHours", "project");
  const budget = num(p.budget, "budget", "project");
  if (budget < 0) throw new ErroMusica("project: budget must be >= 0");
  const experienceLevel = p.experienceLevel === undefined ? 3
    : range(num(p.experienceLevel, "experienceLevel", "project"), 1, 5, "experienceLevel", "project");
  const rehearsalCostPerHour = optNum(p, "rehearsalCostPerHour", "project") ?? 0;
  const materialsCost = optNum(p, "materialsCost", "project") ?? 0;
  if (rehearsalCostPerHour < 0 || materialsCost < 0)
    throw new ErroMusica("project: costs must be >= 0");
  const targetSetMinutes = optNum(p, "targetSetMinutes", "project");
  if (targetSetMinutes !== undefined && targetSetMinutes <= 0)
    throw new ErroMusica("project: targetSetMinutes must be > 0");
  if (!Array.isArray(p.repertoire) || p.repertoire.length === 0)
    throw new ErroMusica("project: repertoire must be a non-empty array");
  if (!Array.isArray(p.instruments))
    throw new ErroMusica("project: instruments must be an array");

  const repertoire: PecaEntrada[] = p.repertoire.map((r, i) => {
    const what = `repertoire[${i}]`;
    const q = obj(r, what);
    const t = str(q.title);
    if (!t) throw new ErroMusica(`${what}: title is required`);
    const durationMin = num(q.durationMin, "durationMin", what);
    if (durationMin <= 0 || durationMin > 600) throw new ErroMusica(`${what}: durationMin must be > 0 and <= 600`);
    const difficulty = range(num(q.difficulty, "difficulty", what), 1, 5, "difficulty", what);
    const energy = q.energy === undefined ? 3 : range(num(q.energy, "energy", what), 1, 5, "energy", what);
    const status = (q.status === undefined ? "idea" : q.status) as Status;
    if (!["idea", "learning", "rehearsing", "ready"].includes(status))
      throw new ErroMusica(`${what}: status must be idea|learning|rehearsing|ready`);
    const instruments = q.instruments === undefined ? []
      : Array.isArray(q.instruments) && q.instruments.every((x) => typeof x === "string")
        ? (q.instruments as string[]).map((x) => x.trim()).filter(Boolean)
        : (() => { throw new ErroMusica(`${what}: instruments must be an array of strings`); })();
    return {
      title: t, origin: str(q.origin), durationMin, difficulty, energy,
      tempoBpm: optNum(q, "tempoBpm", what), key: str(q.key), mode: str(q.mode),
      tuning: str(q.tuning, "standard"), instruments, status,
      sourceNote: str(q.sourceNote),
    };
  });
  const seen = new Set<string>();
  for (const piece of repertoire) {
    if (seen.has(norm(piece.title))) throw new ErroMusica(`duplicate piece title: ${piece.title}`);
    seen.add(norm(piece.title));
  }
  const instruments: InstrumentoEntrada[] = p.instruments.map((r, i) => {
    const what = `instruments[${i}]`;
    const q = obj(r, what);
    const name = str(q.name);
    if (!name) throw new ErroMusica(`${what}: name is required`);
    const count = q.count === undefined ? 1 : num(q.count, "count", what);
    if (!Number.isInteger(count) || count < 1 || count > 100)
      throw new ErroMusica(`${what}: count must be an integer 1..100`);
    const condition = range(num(q.condition, "condition", what), 0, 100, "condition", what);
    const costToReady = optNum(q, "costToReady", what) ?? 0;
    if (costToReady < 0) throw new ErroMusica(`${what}: costToReady must be >= 0`);
    return { name, family: str(q.family, "other"), count, condition,
      tuning: str(q.tuning, "standard"), costToReady };
  });

  return {
    title, tradition: str(p.tradition), ensembleSize, experienceLevel, weeks,
    weeklyRehearsalHours, rehearsalCostPerHour, materialsCost, budget,
    currency: str(p.currency, "USD"), targetSetMinutes,
    referenceDate: str(p.referenceDate), repertoire, instruments,
  };
}

/** Greedy set order: open mid-energy, then alternate energy, avoid
 *  back-to-back tuning changes when possible, close on the highest energy. */
export function ordemDoSet(pieces: PecaPlanejada[]): string[] {
  if (pieces.length <= 2) return pieces.map((p) => p.title);
  const pool = [...pieces];
  const closer = pool.reduce((a, b) => (b.energy > a.energy || (b.energy === a.energy && b.difficulty < a.difficulty) ? b : a));
  pool.splice(pool.indexOf(closer), 1);
  const opener = pool.reduce((a, b) =>
    Math.abs(b.energy - 3) < Math.abs(a.energy - 3) ? b : a);
  pool.splice(pool.indexOf(opener), 1);
  const order = [opener];
  while (pool.length) {
    const last = order[order.length - 1];
    const scored = pool.map((p) => ({
      p,
      score: Math.abs(p.energy - last.energy) * 2
        + (norm(p.tuning) === norm(last.tuning) ? 1.5 : 0)
        - Math.abs(p.difficulty - last.difficulty) * 0.25,
    })).sort((a, b) => b.score - a.score || a.p.title.localeCompare(b.p.title));
    order.push(scored[0].p);
    pool.splice(pool.indexOf(scored[0].p), 1);
  }
  order.push(closer);
  return order.map((p) => p.title);
}

export function planejar(raw: unknown, referenceDate = "2026-12-17"): Plano {
  const proj = validarProjeto(
    raw !== null && typeof raw === "object" && !Array.isArray(raw) &&
    "project" in (raw as Record<string, unknown>)
      ? (raw as Record<string, unknown>).project : raw);
  const bench = new Map(proj.instruments.map((i) => [norm(i.name), i]));
  const alerts: Alerta[] = [];
  const add = (type: TipoAlerta, severity: Severidade, subject: string, detail: string) =>
    alerts.push({ type, severity, subject, detail });

  const pieces: PecaPlanejada[] = proj.repertoire.map((p) => {
    const missing = (p.instruments ?? []).filter((n) => !bench.has(norm(n)));
    const status = p.status ?? "idea";
    return {
      title: p.title, origin: p.origin ?? "", durationMin: p.durationMin,
      difficulty: p.difficulty, energy: p.energy ?? 3, tuning: p.tuning ?? "standard",
      status, readinessPct: STATUS_READINESS[status],
      rehearsalHoursNeeded: round2(p.durationMin * p.difficulty * STATUS_FACTOR[status]),
      missingInstruments: missing, hasSourceNote: Boolean(p.sourceNote),
    };
  });

  const instruments: InstrumentoPlanejado[] = proj.instruments.map((i) => ({
    name: i.name, family: i.family ?? "other", count: i.count ?? 1,
    condition: i.condition, tuning: i.tuning ?? "standard",
    costToReady: i.costToReady ?? 0,
    usedByPieces: proj.repertoire.filter((p) =>
      (p.instruments ?? []).some((n) => norm(n) === norm(i.name))).length,
    benchState: i.condition >= 75 ? "ready" : i.condition >= 45 ? "service" : "repair",
  }));

  const totalSetMinutes = round2(pieces.reduce((s, p) => s + p.durationMin, 0));
  const readyMinutes = round2(pieces.filter((p) => p.status === "ready")
    .reduce((s, p) => s + p.durationMin, 0));
  const repertoireReadinessPct = round2(
    pieces.reduce((s, p) => s + p.durationMin * p.readinessPct, 0) / totalSetMinutes);
  const meanDifficulty = round2(
    pieces.reduce((s, p) => s + p.durationMin * p.difficulty, 0) / totalSetMinutes);
  const hoursAvailable = round2(proj.weeks * proj.weeklyRehearsalHours);
  const hoursNeeded = round2(pieces.reduce((s, p) => s + p.rehearsalHoursNeeded, 0));
  const coverage = hoursNeeded === 0 ? 100 : round2(clamp((hoursAvailable / hoursNeeded) * 100, 0, 999));
  const instrumentCost = round2(instruments.reduce((s, i) => s + i.costToReady * i.count, 0));
  const rehearsalCost = round2(hoursAvailable * (proj.rehearsalCostPerHour ?? 0));
  const materialsCost = round2(proj.materialsCost ?? 0);
  const totalCost = round2(instrumentCost + rehearsalCost + materialsCost);
  const missingAll = [...new Set(pieces.flatMap((p) => p.missingInstruments))].sort();
  const withoutSource = pieces.filter((p) => !p.hasSourceNote).length;

  // --- alerts -------------------------------------------------------------
  for (const m of missingAll) {
    const users = pieces.filter((p) => p.missingInstruments.includes(m)).map((p) => p.title);
    add("missing-instrument", users.length >= 2 ? "critical" : "high", m,
      `needed-by=${users.join(";")}`);
  }
  for (const i of instruments) {
    if (i.condition < 45 && i.usedByPieces > 0)
      add("instrument-condition", i.condition < 25 ? "critical" : "high", i.name,
        `condition=${i.condition} used-by=${i.usedByPieces}`);
    else if (i.condition < 75 && i.usedByPieces > 0)
      add("instrument-condition", "medium", i.name, `condition=${i.condition} used-by=${i.usedByPieces}`);
  }
  // tuning mismatch: a piece in a non-standard tuning whose named
  // instruments are all tuned standard (someone must retune on stage).
  for (const p of proj.repertoire) {
    const tuning = norm(p.tuning ?? "standard");
    if (tuning === "standard") continue;
    const named = (p.instruments ?? []).map((n) => bench.get(norm(n))).filter(Boolean);
    if (named.length && named.every((i) => norm(i!.tuning ?? "standard") === "standard"))
      add("tuning-mismatch", "medium", p.title, `piece-tuning=${p.tuning} instruments=standard`);
  }
  if (totalCost > proj.budget)
    add("over-budget", totalCost > proj.budget * 1.25 ? "critical" : "high", proj.title,
      `total=${totalCost} budget=${proj.budget} ${proj.currency}`);
  if (hoursNeeded > hoursAvailable)
    add("rehearsal-shortfall", hoursAvailable < hoursNeeded * 0.6 ? "critical" : "high",
      proj.title, `needed=${hoursNeeded}h available=${hoursAvailable}h`);
  if (proj.targetSetMinutes !== undefined && totalSetMinutes < proj.targetSetMinutes)
    add("set-too-short", totalSetMinutes < proj.targetSetMinutes * 0.7 ? "high" : "medium",
      proj.title, `set=${totalSetMinutes}min target=${proj.targetSetMinutes}min`);
  for (const p of pieces.filter((x) => !x.hasSourceNote))
    add("missing-source", "low", p.title, "no source/credit note");
  const stretch = pieces.filter((p) => p.difficulty >= (proj.experienceLevel ?? 3) + 2);
  for (const p of stretch)
    add("difficulty-stretch", "medium", p.title,
      `difficulty=${p.difficulty} experience=${proj.experienceLevel ?? 3}`);

  const sevRank: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  alerts.sort((a, b) => sevRank[a.severity] - sevRank[b.severity]
    || a.type.localeCompare(b.type) || a.subject.localeCompare(b.subject));

  // --- readiness score: repertoire 40, bench 25, rehearsal 20, budget 15 --
  const benchScore = instruments.length === 0 ? (missingAll.length ? 0 : 50)
    : clamp(instruments.reduce((s, i) => s + i.condition, 0) / instruments.length
        - missingAll.length * 18, 0, 100);
  const budgetScore = proj.budget === 0 ? (totalCost === 0 ? 100 : 0)
    : clamp(100 - Math.max(0, (totalCost - proj.budget) / proj.budget) * 200
        - (totalCost / proj.budget) * 10, 0, 100);
  const readinessScore = round2(clamp(
    repertoireReadinessPct * 0.40 + benchScore * 0.25
    + clamp(coverage, 0, 100) * 0.20 + budgetScore * 0.15, 0, 100));
  const band = readinessScore >= 85 ? "stage-ready" : readinessScore >= 65 ? "nearly-there"
    : readinessScore >= 40 ? "on-the-bench" : "early-sketch";

  const tuningMap = new Map<string, { tuning: string; pieces: number; minutes: number }>();
  for (const p of pieces) {
    const g = tuningMap.get(norm(p.tuning)) ?? { tuning: p.tuning, pieces: 0, minutes: 0 };
    g.pieces++; g.minutes = round2(g.minutes + p.durationMin);
    tuningMap.set(norm(p.tuning), g);
  }

  const recommendations: string[] = [];
  if (alerts.some((a) => a.severity === "critical")) recommendations.push("critical-first");
  if (missingAll.length) recommendations.push("find-missing-instruments");
  if (instruments.some((i) => i.benchState === "repair" && i.usedByPieces > 0))
    recommendations.push("repair-bench-first");
  if (hoursNeeded > hoursAvailable) recommendations.push("add-rehearsal-time");
  if (totalCost > proj.budget) recommendations.push("trim-budget");
  if (withoutSource) recommendations.push("credit-sources");
  if (alerts.some((a) => a.type === "tuning-mismatch")) recommendations.push("plan-retuning");
  if (!recommendations.length) recommendations.push("keep-polishing");

  return {
    title: proj.title, tradition: proj.tradition ?? "",
    referenceDate: proj.referenceDate || referenceDate,
    currency: proj.currency ?? "USD",
    pieces, instruments, suggestedSetOrder: ordemDoSet(pieces),
    tuningGroups: [...tuningMap.values()].sort((a, b) => b.minutes - a.minutes),
    alerts,
    summary: {
      pieceCount: pieces.length,
      instrumentCount: instruments.reduce((s, i) => s + i.count, 0),
      ensembleSize: proj.ensembleSize,
      totalSetMinutes, readyMinutes,
      targetSetMinutes: proj.targetSetMinutes ?? null,
      repertoireReadinessPct, meanDifficulty,
      rehearsalHoursAvailable: hoursAvailable, rehearsalHoursNeeded: hoursNeeded,
      rehearsalCoveragePct: coverage,
      instrumentCost, rehearsalCost, materialsCost, totalCost,
      budget: proj.budget, budgetRemaining: round2(proj.budget - totalCost),
      missingInstruments: missingAll, piecesWithoutSource: withoutSource,
      readinessScore, band, recommendations,
    },
  };
}
