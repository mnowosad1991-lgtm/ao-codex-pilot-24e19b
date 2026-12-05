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

test("uses a fallback for null and undefined", () => {
  assert.equal(normalizeLabel(null), "Untitled");
  assert.equal(normalizeLabel(undefined), "Untitled");
});

test("uses a fallback for other non-string values", () => {
  const values = [
    42,
    true,
    1n,
    Symbol("label"),
    ["Blue Team"],
    {},
    () => "Blue Team",
    new String("Blue Team"),
    { trim: () => 42 },
  ];

  for (const value of values) {
    assert.equal(normalizeLabel(value), "Untitled");
  }
});

test("uses a fallback without coercing objects or reading trim", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion");
    },
    get trim() {
      assert.fail("Unexpected trim property access");
    },
  };

  assert.equal(normalizeLabel(value), "Untitled");
});
