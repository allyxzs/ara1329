import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";
import { PROJETO_DEMO } from "../src/demo.ts";

let server: Server; let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  base = `http://127.0.0.1:${addr.port}`;
});
after(() => server.close());

test("default port is 13290", () => assert.equal(PORTA_PADRAO, 13290));

test("GET / serves the trilingual atelier page", async () => {
  const r = await fetch(base + "/");
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1329"));
  assert.ok(html.includes('data-lang="pt"'));
});

test("GET /api/health and /api/demo", async () => {
  assert.deepEqual(await (await fetch(base + "/api/health")).json(),
    { ok: true, agente: "ara1329", porta: 13290 });
  const demo = await (await fetch(base + "/api/demo")).json();
  assert.equal(demo.summary.pieceCount, 8);
  assert.equal(demo.summary.readinessScore, 75.04);
});

test("POST /api/plan plans, bad JSON and bad project are 400, unknown 404", async () => {
  const ok = await fetch(base + "/api/plan", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(PROJETO_DEMO),
  });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).summary.totalSetMinutes, 37);
  const badJson = await fetch(base + "/api/plan", { method: "POST", body: "{nope" });
  assert.equal(badJson.status, 400);
  const badProj = await fetch(base + "/api/plan", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "x" }),
  });
  assert.equal(badProj.status, 400);
  assert.equal((await fetch(base + "/nope")).status, 404);
});
