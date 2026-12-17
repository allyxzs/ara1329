// pagina.ts — trilingual luthier's-workbench page (EN default, PT, ES).
// Fuchsia on dark plum; hero is a soundhole with strings, repertoire is
// a fretboard of readiness rows, instruments sit on the bench wall.
// Every UI string comes from DICIONARIOS (same key set in all three
// languages, enforced by tests/i18n.test.ts). Preference in localStorage.

export const DICIONARIOS = {
  en: {
    title: "Traditional Music Atelier",
    subtitle: "A luthier's bench for projects inspired by traditional music: repertoire, instruments, tunings, rehearsals and budget.",
    bench: "Luthier's bench · local only",
    readiness: "Project readiness", setMinutes: "Set length", rehearsal: "Rehearsal hours",
    budgetLeft: "Budget remaining", pieces: "Pieces", needed: "needed", available: "available",
    fretboard: "Repertoire on the fretboard", benchWall: "Instruments on the bench",
    setOrder: "Suggested set order", tuningGroups: "Tuning groups", alerts: "Bench notes & alerts",
    noAlerts: "Nothing on the bench: no alerts for this project.",
    difficulty: "Difficulty", energy: "Energy", tuning: "Tuning", status: "Status",
    condition: "Condition", usedBy: "used by", costToReady: "cost to ready",
    status_idea: "Idea", status_learning: "Learning", status_rehearsing: "Rehearsing", status_ready: "Ready",
    band_stage_ready: "Stage-ready", band_nearly_there: "Nearly there",
    band_on_the_bench: "On the bench", band_early_sketch: "Early sketch",
    bench_ready: "Ready", bench_service: "Needs service", bench_repair: "Needs repair",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    alert_missing_instrument: "Missing instrument", alert_instrument_condition: "Instrument condition",
    alert_tuning_mismatch: "Retuning needed", alert_over_budget: "Over budget",
    alert_rehearsal_shortfall: "Rehearsal shortfall", alert_set_too_short: "Set too short",
    alert_missing_source: "Missing source/credit", alert_difficulty_stretch: "Difficulty stretch",
    rec_critical_first: "Handle critical bench notes first.",
    rec_find_missing: "Find, borrow or substitute the missing instruments.",
    rec_repair_first: "Repair the bench instruments before more rehearsals.",
    rec_add_rehearsal: "Add rehearsal weeks or hours, or trim the set.",
    rec_trim_budget: "Trim costs or raise the budget honestly.",
    rec_credit_sources: "Write source and credit notes for every piece.",
    rec_plan_retuning: "Plan retuning pauses (or a second instrument) in the set order.",
    rec_keep_polishing: "Keep polishing: run the full set in order.",
    recommendations: "Recommended next steps", loadDemo: "Reload demo project",
    planTitle: "Plan your own project",
    planHint: "Edit the project JSON (repertoire, instruments, weeks, budget). Nothing leaves this machine.",
    plan: "Plan project", result: "Result",
    error: "Could not plan. Check the JSON values and try again.",
    loading: "Tuning the demo project…", minutes: "min", hours: "h",
    limits: "Honest limits: this atelier only plans with numbers you provide. It composes nothing, records nothing and knows no tradition by itself — credits, permissions and cultural context are the project's duty. Demo project and pieces are fictional.",
    footer: "ARA 1329 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Ateliê de Música Tradicional",
    subtitle: "Uma bancada de luteria para projetos inspirados em música tradicional: repertório, instrumentos, afinações, ensaios e orçamento.",
    bench: "Bancada de luteria · só local",
    readiness: "Prontidão do projeto", setMinutes: "Duração do show", rehearsal: "Horas de ensaio",
    budgetLeft: "Orçamento restante", pieces: "Peças", needed: "necessárias", available: "disponíveis",
    fretboard: "Repertório na escala do instrumento", benchWall: "Instrumentos na bancada",
    setOrder: "Ordem sugerida do show", tuningGroups: "Grupos de afinação", alerts: "Notas de bancada e alertas",
    noAlerts: "Nada na bancada: nenhum alerta para este projeto.",
    difficulty: "Dificuldade", energy: "Energia", tuning: "Afinação", status: "Estado",
    condition: "Condição", usedBy: "usado em", costToReady: "custo para deixar pronto",
    status_idea: "Ideia", status_learning: "Aprendendo", status_rehearsing: "Ensaiando", status_ready: "Pronta",
    band_stage_ready: "Pronto para o palco", band_nearly_there: "Quase lá",
    band_on_the_bench: "Na bancada", band_early_sketch: "Esboço inicial",
    bench_ready: "Pronto", bench_service: "Precisa de revisão", bench_repair: "Precisa de reparo",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    alert_missing_instrument: "Instrumento faltando", alert_instrument_condition: "Condição do instrumento",
    alert_tuning_mismatch: "Reafinação necessária", alert_over_budget: "Acima do orçamento",
    alert_rehearsal_shortfall: "Ensaios insuficientes", alert_set_too_short: "Show curto demais",
    alert_missing_source: "Fonte/crédito faltando", alert_difficulty_stretch: "Dificuldade acima do nível",
    rec_critical_first: "Trate primeiro as notas críticas da bancada.",
    rec_find_missing: "Encontre, empreste ou substitua os instrumentos que faltam.",
    rec_repair_first: "Repare os instrumentos da bancada antes de mais ensaios.",
    rec_add_rehearsal: "Adicione semanas ou horas de ensaio, ou enxugue o repertório.",
    rec_trim_budget: "Corte custos ou aumente o orçamento com honestidade.",
    rec_credit_sources: "Escreva fonte e créditos de cada peça.",
    rec_plan_retuning: "Planeje pausas de reafinação (ou um segundo instrumento) na ordem do show.",
    rec_keep_polishing: "Continue lapidando: passe o show inteiro na ordem.",
    recommendations: "Próximos passos recomendados", loadDemo: "Recarregar projeto da demo",
    planTitle: "Planeje seu próprio projeto",
    planHint: "Edite o JSON do projeto (repertório, instrumentos, semanas, orçamento). Nada sai desta máquina.",
    plan: "Planejar projeto", result: "Resultado",
    error: "Não foi possível planejar. Confira os valores do JSON e tente de novo.",
    loading: "Afinando o projeto da demo…", minutes: "min", hours: "h",
    limits: "Limites honestos: este ateliê só planeja com os números que você fornece. Não compõe, não grava e não conhece tradição alguma por si — créditos, permissões e contexto cultural são dever do projeto. Projeto e peças da demo são fictícios.",
    footer: "ARA 1329 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Atelier de Música Tradicional",
    subtitle: "Un banco de luthería para proyectos inspirados en la música tradicional: repertorio, instrumentos, afinaciones, ensayos y presupuesto.",
    bench: "Banco de luthería · solo local",
    readiness: "Preparación del proyecto", setMinutes: "Duración del concierto", rehearsal: "Horas de ensayo",
    budgetLeft: "Presupuesto restante", pieces: "Piezas", needed: "necesarias", available: "disponibles",
    fretboard: "Repertorio en el mástil", benchWall: "Instrumentos en el banco",
    setOrder: "Orden sugerido del concierto", tuningGroups: "Grupos de afinación", alerts: "Notas de banco y alertas",
    noAlerts: "Nada en el banco: sin alertas para este proyecto.",
    difficulty: "Dificultad", energy: "Energía", tuning: "Afinación", status: "Estado",
    condition: "Condición", usedBy: "usado en", costToReady: "costo para dejarlo listo",
    status_idea: "Idea", status_learning: "Aprendiendo", status_rehearsing: "Ensayando", status_ready: "Lista",
    band_stage_ready: "Listo para el escenario", band_nearly_there: "Casi listo",
    band_on_the_bench: "En el banco", band_early_sketch: "Boceto inicial",
    bench_ready: "Listo", bench_service: "Necesita revisión", bench_repair: "Necesita reparación",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    alert_missing_instrument: "Instrumento faltante", alert_instrument_condition: "Condición del instrumento",
    alert_tuning_mismatch: "Reafinación necesaria", alert_over_budget: "Sobre el presupuesto",
    alert_rehearsal_shortfall: "Ensayos insuficientes", alert_set_too_short: "Concierto demasiado corto",
    alert_missing_source: "Falta fuente/crédito", alert_difficulty_stretch: "Dificultad sobre el nivel",
    rec_critical_first: "Atiende primero las notas críticas del banco.",
    rec_find_missing: "Encuentra, pide prestados o sustituye los instrumentos que faltan.",
    rec_repair_first: "Repara los instrumentos del banco antes de más ensayos.",
    rec_add_rehearsal: "Añade semanas u horas de ensayo, o recorta el repertorio.",
    rec_trim_budget: "Recorta costos o aumenta el presupuesto con honestidad.",
    rec_credit_sources: "Escribe la fuente y los créditos de cada pieza.",
    rec_plan_retuning: "Planifica pausas de reafinación (o un segundo instrumento) en el orden del concierto.",
    rec_keep_polishing: "Sigue puliendo: toca el concierto completo en orden.",
    recommendations: "Próximos pasos recomendados", loadDemo: "Recargar proyecto de la demo",
    planTitle: "Planifica tu propio proyecto",
    planHint: "Edita el JSON del proyecto (repertorio, instrumentos, semanas, presupuesto). Nada sale de esta máquina.",
    plan: "Planificar proyecto", result: "Resultado",
    error: "No se pudo planificar. Revisa los valores del JSON e inténtalo de nuevo.",
    loading: "Afinando el proyecto de la demo…", minutes: "min", hours: "h",
    limits: "Límites honestos: este atelier solo planifica con los números que tú aportas. No compone, no graba y no conoce ninguna tradición por sí mismo: créditos, permisos y contexto cultural son deber del proyecto. El proyecto y las piezas de la demo son ficticios.",
    footer: "ARA 1329 · corre solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

const EXEMPLO_JSON = JSON.stringify({
  title: "My traditional project", tradition: "describe it and credit it",
  ensembleSize: 4, experienceLevel: 3, weeks: 8, weeklyRehearsalHours: 3,
  rehearsalCostPerHour: 10, materialsCost: 100, budget: 900, currency: "USD",
  targetSetMinutes: 30,
  repertoire: [
    { title: "Opening dance", origin: "where it comes from", durationMin: 4, difficulty: 3, energy: 4, tuning: "standard", instruments: ["fiddle", "frame drum"], status: "learning", sourceNote: "who taught it / who to credit" },
    { title: "Slow song", origin: "where it comes from", durationMin: 5, difficulty: 2, energy: 2, tuning: "open G", instruments: ["nylon guitar", "voice"], status: "rehearsing", sourceNote: "source and credit" },
  ],
  instruments: [
    { name: "fiddle", family: "strings", count: 1, condition: 55, tuning: "standard", costToReady: 120 },
    { name: "frame drum", family: "percussion", count: 1, condition: 88, tuning: "standard", costToReady: 0 },
    { name: "nylon guitar", family: "strings", count: 1, condition: 80, tuning: "standard", costToReady: 30 },
    { name: "voice", family: "voice", count: 2, condition: 95, tuning: "standard", costToReady: 0 },
  ],
}, null, 2);

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1329 · Traditional Music Atelier</title>
<style>
:root{--bg:#16041a;--panel:rgba(58,16,68,.55);--panel2:rgba(88,28,101,.5);--line:#6b21a8;
--fuchsia:#e879f9;--fuchsia2:#d946ef;--deep:#a21caf;--amber:#fbbf24;--text:#fdf4ff;--muted:#d8a7e8;
--red:#fb7185;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:
radial-gradient(900px 500px at 85% -10%,rgba(217,70,239,.28),transparent 60%),
radial-gradient(700px 500px at -10% 40%,rgba(162,28,175,.22),transparent 60%),var(--bg);
color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:26px 20px 44px}
header{display:flex;flex-wrap:wrap;gap:18px;justify-content:space-between;align-items:flex-start}
.brand{display:flex;gap:20px;align-items:center;min-width:min(100%,320px);flex:1}
.soundhole{position:relative;width:118px;height:118px;flex:0 0 auto;border-radius:50%;
background:radial-gradient(circle,#0d0210 0 34%,#3b0a45 35% 46%,#701a75 47% 58%,#2a0a2e 59% 100%);
border:3px solid var(--deep);box-shadow:0 0 34px rgba(217,70,239,.45),inset 0 0 24px #000}
.soundhole:before{content:"";position:absolute;inset:9px;border-radius:50%;border:2px dashed rgba(232,121,249,.65)}
.strings{position:absolute;inset:-14px 22px;display:flex;justify-content:space-between;pointer-events:none}
.strings i{width:2px;background:linear-gradient(180deg,transparent,var(--amber),transparent);opacity:.85}
h1{margin:0;font-size:clamp(26px,4.4vw,42px);line-height:1.08}h1 .n{color:var(--fuchsia)}
.sub{color:var(--muted);margin:8px 0 12px;max-width:640px;line-height:1.5}
.pill{display:inline-block;padding:5px 14px;border:1px solid var(--fuchsia2);border-radius:999px;
color:var(--fuchsia);font-size:13px;font-weight:700;background:rgba(217,70,239,.12)}
.langs{display:flex;gap:4px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:4px}
.langs button{border:0;background:transparent;color:var(--muted);font-weight:800;padding:7px 16px;border-radius:999px;cursor:pointer}
.langs button.on{background:var(--fuchsia2);color:#2a0a2e}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px;margin:26px 0 6px}
.stat{background:linear-gradient(150deg,var(--panel2),var(--panel));border:1px solid var(--line);
border-radius:22px;padding:18px;backdrop-filter:blur(8px)}
.stat .v{font-size:clamp(30px,4vw,44px);font-weight:850;color:var(--fuchsia);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);margin-top:7px;font-size:14px}
h2{margin:32px 0 14px;font-size:22px}
.fretboard{background:linear-gradient(180deg,rgba(88,28,101,.45),rgba(42,10,46,.65));
border:1px solid var(--line);border-radius:24px;padding:8px 18px}
.fret{display:grid;grid-template-columns:minmax(140px,1.2fr) minmax(120px,2fr) auto;gap:14px;align-items:center;
padding:13px 0;border-bottom:1px solid rgba(107,33,168,.5)}
.fret:last-child{border-bottom:0}
.fret .name{font-weight:750;overflow-wrap:anywhere}.fret .meta{color:var(--muted);font-size:13px;margin-top:3px;line-height:1.5}
.bar{position:relative;height:22px;border-radius:99px;background:#2a0a2e;overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--deep),var(--fuchsia))}
.bar:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 2px),rgba(13,2,16,.85) calc(25% - 2px) 25%)}
.fret .pct{font-weight:850;color:var(--fuchsia);min-width:52px;text-align:right}
.badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);color:var(--fuchsia)}
.ribbon{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ribbon .step{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:650}
.ribbon .arrow{color:var(--amber);font-weight:900}
.benchwall{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:14px}
.tool{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);
border-radius:20px;padding:16px;position:relative;overflow:hidden}
.tool:before{content:"";position:absolute;top:-26px;right:-26px;width:84px;height:84px;border-radius:50%;
border:10px solid rgba(232,121,249,.18)}
.tool .name{font-size:18px;font-weight:800;overflow-wrap:anywhere}
.tool .rows{color:var(--muted);font-size:13.5px;line-height:1.7;margin-top:8px}
.tool .rows b{color:var(--text);float:right}
.meter{height:8px;border-radius:99px;background:#2a0a2e;margin:10px 0 2px;overflow:hidden}
.meter i{display:block;height:100%;background:linear-gradient(90deg,var(--amber),var(--fuchsia2))}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);
border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--amber)}
.alert .sev{font-weight:850}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:18px}
textarea{width:100%;min-height:260px;background:#1e0624;border:1px solid var(--line);border-radius:14px;
color:var(--text);padding:12px;font-family:ui-monospace,monospace;font-size:13px;line-height:1.5}
.btn{background:var(--fuchsia2);color:#2a0a2e;border:0;border-radius:999px;padding:11px 22px;font-weight:850;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--fuchsia);border:1px solid var(--fuchsia2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.6}
.muted{color:var(--muted)}footer{margin-top:32px;color:var(--muted);font-size:13px;line-height:1.65}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.65}
@media(max-width:640px){.fret{grid-template-columns:1fr}.fret .pct{text-align:left}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand">
    <div class="soundhole" aria-hidden="true"><div class="strings"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
    <div><h1><span class="n">ARA 1329</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="bench"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="fretboard"></h2>
<div class="fretboard" id="fretboard"><p class="muted" data-i18n="loading"></p></div>

<h2 data-i18n="setOrder"></h2>
<div class="ribbon" id="order"></div>

<h2 data-i18n="benchWall"></h2>
<div class="benchwall" id="benchwall"></div>

<h2 data-i18n="tuningGroups"></h2>
<div class="ribbon" id="tunings"></div>

<h2 data-i18n="alerts"></h2>
<div class="alerts" id="alerts"></div>

<div class="panel" style="margin-top:18px">
  <h3 style="margin-top:0" data-i18n="recommendations"></h3>
  <ul class="rec" id="recs"></ul>
</div>

<h2 data-i18n="planTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="planHint"></p>
  <textarea id="json" spellcheck="false">${EXEMPLO_JSON.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</textarea>
  <p><button class="btn" id="planBtn" type="button" data-i18n="plan"></button></p>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1329-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"critical-first":"rec_critical_first","find-missing-instruments":"rec_find_missing","repair-bench-first":"rec_repair_first","add-rehearsal-time":"rec_add_rehearsal","trim-budget":"rec_trim_budget","credit-sources":"rec_credit_sources","plan-retuning":"rec_plan_retuning","keep-polishing":"rec_keep_polishing"};
function stat(v,k){ return '<div class="stat"><div class="v">' + esc(v) + '</div><div class="k">' + esc(k) + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1329 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.readinessScore + "/100", t("readiness") + " · " + t("band_" + s.band.replace(/-/g,"_"))) +
    stat(s.totalSetMinutes + " " + t("minutes"), t("setMinutes") + " · " + s.pieceCount + " " + t("pieces")) +
    stat(s.rehearsalHoursNeeded + t("hours"), t("rehearsal") + " · " + s.rehearsalHoursAvailable + t("hours") + " " + t("available")) +
    stat(s.budgetRemaining + " " + demo.currency, t("budgetLeft"));
  document.getElementById("fretboard").innerHTML = demo.pieces.map(function(p){
    return '<div class="fret"><div><div class="name">' + esc(p.title) + '</div>' +
      '<div class="meta">' + p.durationMin + " " + t("minutes") + " · " + t("difficulty") + " " + p.difficulty +
      "/5 · " + t("energy") + " " + p.energy + "/5 · " + t("tuning") + " " + esc(p.tuning) +
      ' <span class="badge">' + t("status_" + p.status) + '</span></div></div>' +
      '<div class="bar"><i style="width:' + p.readinessPct + '%"></i></div>' +
      '<div class="pct">' + p.readinessPct + '%</div></div>';
  }).join("");
  document.getElementById("order").innerHTML = demo.suggestedSetOrder.map(function(name, i){
    return (i ? '<span class="arrow">→</span>' : "") + '<span class="step">' + (i+1) + ". " + esc(name) + '</span>';
  }).join("");
  document.getElementById("benchwall").innerHTML = demo.instruments.map(function(i){
    return '<article class="tool"><div class="name">' + esc(i.name) + ' ×' + i.count + '</div>' +
      '<span class="badge">' + t("bench_" + i.benchState) + '</span>' +
      '<div class="meter"><i style="width:' + i.condition + '%"></i></div>' +
      '<div class="rows">' + t("condition") + ' <b>' + i.condition + '/100</b><br>' +
      t("tuning") + ' <b>' + esc(i.tuning) + '</b><br>' +
      t("usedBy") + ' <b>' + i.usedByPieces + " " + t("pieces") + '</b><br>' +
      t("costToReady") + ' <b>' + i.costToReady + " " + demo.currency + '</b></div></article>';
  }).join("");
  document.getElementById("tunings").innerHTML = demo.tuningGroups.map(function(g){
    return '<span class="step">' + esc(g.tuning) + " · " + g.pieces + " " + t("pieces") + " · " + g.minutes + " " + t("minutes") + '</span>';
  }).join("");
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' +
      t("alert_" + a.type.replace(/-/g,"_")) + " · " + esc(a.subject) + '</b><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("recs").innerHTML = s.recommendations.map(function(r){
    return "<li>" + t(REC[r] || r) + "</li>";
  }).join("");
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("fretboard").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1329-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("planBtn").addEventListener("click", function(){
  var body;
  try { body = JSON.parse(document.getElementById("json").value); }
  catch(e){ document.getElementById("result").textContent = t("error"); return; }
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      demo = d; render();
      var s = d.summary;
      document.getElementById("result").textContent = t("result") + ": " + d.title + "\\n" +
        t("readiness") + ": " + s.readinessScore + "/100 (" + t("band_" + s.band.replace(/-/g,"_")) + ")\\n" +
        t("setMinutes") + ": " + s.totalSetMinutes + " " + t("minutes") + " · " +
        t("rehearsal") + ": " + s.rehearsalHoursNeeded + t("hours") + " " + t("needed") + " / " +
        s.rehearsalHoursAvailable + t("hours") + " " + t("available") + "\\n" +
        t("setOrder") + ": " + d.suggestedSetOrder.join(" → ");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
