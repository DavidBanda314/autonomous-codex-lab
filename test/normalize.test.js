import assert from "node:assert/strict";
import test from "node:test";

import { normalizeText } from "../src/normalize.js";

test("normalizes whitespace and case", () => {
  assert.equal(normalizeText("  Hello,   World!  "), "hello, world!");
});

test("rejects non-string input", () => {
  assert.throws(() => normalizeText(null), {
    name: "TypeError",
    message: "input must be a string",
  });
});
