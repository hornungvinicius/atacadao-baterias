// node --test src/lib/consentimento.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

import { CHAVE, DIAS, interpretar, lerConsentimento, salvarConsentimento } from "./consentimento.ts";

const agora = Date.UTC(2026, 11, 29);
const guardado = (extra) => JSON.stringify({ versao: 1, data: agora, medicao: true, anuncios: false, ...extra });

test("lê uma escolha válida", () => {
  assert.deepEqual(interpretar(guardado(), agora), { medicao: true, anuncios: false });
});

test("vence em 180 dias", () => {
  const prazo = DIAS * 864e5;
  assert.ok(interpretar(guardado(), agora + prazo - 1));
  assert.equal(interpretar(guardado(), agora + prazo), null);
});

test("valor corrompido, de outra versão ou do futuro vale como sem consentimento", () => {
  for (const ruim of [
    null, "", "null", "{", "[]", "1", "true",
    guardado({ versao: 2 }), guardado({ data: "ontem" }), guardado({ data: null }), guardado({ data: agora + 1 }),
    guardado({ medicao: "true" }), guardado({ medicao: 1 }), guardado({ anuncios: undefined }),
  ])
    assert.equal(interpretar(ruim, agora), null, String(ruim));
});

test("grava, lê com referência estável e sobrevive a localStorage bloqueado", () => {
  globalThis.window = new EventTarget();
  const dados = new Map();
  globalThis.localStorage = { getItem: (k) => dados.get(k) ?? null, setItem: (k, v) => dados.set(k, v) };
  assert.equal(lerConsentimento(), null);
  salvarConsentimento({ medicao: true, anuncios: true });
  assert.ok(dados.has(CHAVE));
  assert.deepEqual(lerConsentimento(), { medicao: true, anuncios: true });
  assert.equal(lerConsentimento(), lerConsentimento());

  const bloqueado = () => { throw new Error("bloqueado"); };
  globalThis.localStorage = { getItem: bloqueado, setItem: bloqueado };
  salvarConsentimento({ medicao: false, anuncios: false });
  assert.deepEqual(lerConsentimento(), { medicao: false, anuncios: false });
});
