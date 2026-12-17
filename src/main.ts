// main.ts — CLI of ARA 1329 Traditional Music Atelier.
//   bin/ara1329 demo [--json] [--lang en|pt|es]
//   bin/ara1329 plan exemplo/projeto.json [--json] [--lang en|pt|es]
//   bin/ara1329 grafico [file.svg]
//   bin/ara1329 serve [--porta 13290]
//   bin/ara1329 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroMusica } from "./musica.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1329 · Traditional Music Atelier ${VERSAO}
A luthier's bench for projects inspired by traditional music — local and private.

Plans repertoire (duration, difficulty, energy, tuning, status, source
credit), instruments on the bench (condition, tuning, cost to ready),
rehearsal time and budget into a readiness score, a suggested set order,
tuning groups and bench alerts. It composes and records nothing; credits,
permissions and cultural context remain the project's duty.

Usage:
  ./bin/ara1329 demo                          offline demo (fictional project)
  ./bin/ara1329 demo --json                   the same demo as JSON
  ./bin/ara1329 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1329 plan exemplo/projeto.json     plan a project from a JSON file
  ./bin/ara1329 plan file.json --json         full plan as JSON
  ./bin/ara1329 grafico                       print assets/grafico.svg
  ./bin/ara1329 grafico out.svg               write the chart to out.svg
  ./bin/ara1329 serve                         atelier at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1329 --version                     version
  ./bin/ara1329 help                          this help

Input JSON: one project object (or {"project": {...}}): title, tradition,
ensembleSize, experienceLevel (1-5), weeks, weeklyRehearsalHours,
rehearsalCostPerHour, materialsCost, budget, currency, targetSetMinutes,
repertoire[] {title, origin, durationMin, difficulty 1-5, energy 1-5,
tuning, instruments[], status idea|learning|rehearsing|ready, sourceNote},
instruments[] {name, family, count, condition 0-100, tuning, costToReady}.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}
function langDe(args: string[]): Lang {
  const l = opcao(args, "--lang") ?? "en";
  if (l !== "en" && l !== "pt" && l !== "es")
    throw new ErroMusica("--lang must be en, pt or es");
  return l;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1329 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, langDe(rest)).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroMusica("usage: ara1329 plan <project.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroMusica(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(plano, null, 2)
        : relatorioDemo(plano, `plan of ${file}`, langDe(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroMusica("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
