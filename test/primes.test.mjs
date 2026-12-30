import assert from "node:assert/strict";
import { test } from "node:test";
import { primesUpTo } from "../src/primes.mjs";

test("the first primes", () => {
  assert.deepEqual(primesUpTo(20), [2, 3, 5, 7, 11, 13, 17, 19]);
});

test("nothing below 2", () => {
  assert.deepEqual(primesUpTo(1), []);
});

// Real work for the processor, so the two runners can be compared.
test("there are 348,513 primes up to 5,000,000", () => {
  assert.equal(primesUpTo(5_000_000).length, 348_513);
});
