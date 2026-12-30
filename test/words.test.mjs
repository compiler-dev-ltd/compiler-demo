import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords } from "../src/words.mjs";

test("counts words, ignoring case", () => {
  const counts = countWords("Fast builds, fast tests. Fast!");
  assert.equal(counts.get("fast"), 3);
  assert.equal(counts.get("tests"), 1);
});

test("an empty text has no words", () => {
  assert.equal(countWords("").size, 0);
});
