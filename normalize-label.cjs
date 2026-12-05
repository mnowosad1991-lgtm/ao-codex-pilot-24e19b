"use strict";

function normalizeLabel(value) {
  if (typeof value !== "string") {
    return "Untitled";
  }

  const trimmed = value.trim();
  return trimmed === "" ? "Untitled" : trimmed;
}

module.exports = { normalizeLabel };
