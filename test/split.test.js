import { test } from "node:test";
import assert from "node:assert/strict";
import { splitStroops, xlmToStroops, stroopsToXlm } from "../src/split.js";

test("60/25/15 split of 10 XLM is exact", () => {
  const parts = splitStroops(xlmToStroops("10"), [6000, 2500, 1500]);
  assert.deepEqual(parts.map(stroopsToXlm), ["6", "2.5", "1.5"]);
});

test("awkward amounts still sum to the total", () => {
  const total = xlmToStroops("0.0000003"); // 3 stroops, 3 people
  const parts = splitStroops(total, [3333, 3333, 3334]);
  assert.equal(parts.reduce((a, b) => a + b, 0n), total);
});

test("rejects shares that do not sum to 100%", () => {
  assert.throws(() => splitStroops(100n, [5000, 4000]), /10000/);
});

test("xlm <-> stroops round trip", () => {
  for (const v of ["1", "0.1", "123.4567891", "10000"]) {
    assert.equal(stroopsToXlm(xlmToStroops(v)), v);
  }
});
