import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { formatBRL, formatNumberBR, parseBRNumber, formatDateBR } = require("../shared/br-format.js");

test("formatBRL formata moeda em padrão brasileiro", () => {
  const formatted = formatBRL(1234.5);
  assert.match(formatted, /R\$\s*1\.234,50/);
});

test("formatNumberBR remove zeros desnecessários", () => {
  assert.equal(formatNumberBR(1500.25), "1.500,25");
  assert.equal(formatNumberBR(42), "42");
});

test("parseBRNumber aceita formato BR e internacional", () => {
  assert.equal(parseBRNumber("1.234,56"), 1234.56);
  assert.equal(parseBRNumber("R$ 89,90"), 89.9);
  assert.equal(parseBRNumber("1.000.000"), 1000000);
  assert.equal(parseBRNumber("29.99"), 29.99);
  assert.ok(Number.isNaN(parseBRNumber("abc")));
});

test("formatDateBR formata dd/mm/aaaa", () => {
  const date = new Date(2026, 11, 14);
  assert.equal(formatDateBR(date), "14/12/2026");
  assert.equal(formatDateBR(new Date("invalid")), "");
});
