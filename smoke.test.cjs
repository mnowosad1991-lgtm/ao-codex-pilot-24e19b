"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { normalizeLabel } = require("./normalize-label.cjs");

test("trims leading and trailing spaces", () => {
  assert.equal(normalizeLabel("  Blue Team  "), "Blue Team");
});

test("uses a fallback when the label is empty", () => {
  assert.equal(normalizeLabel("   "), "Untitled");
});
