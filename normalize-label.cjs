"use strict";

function normalizeLabel(value) {
  const trimmed = value.trim();
  return trimmed === "" ? "Untitled" : trimmed;
}

module.exports = { normalizeLabel };
