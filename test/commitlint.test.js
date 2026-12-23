// Checks that .commitlintrc accepts and rejects the messages the README says
// it does. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import load from "@commitlint/load";
import lint from "@commitlint/lint";

const { rules, parserPreset } = await load({}, { cwd: process.cwd() });
const opts = parserPreset ? { parserOpts: parserPreset.parserOpts } : {};

async function check(message) {
  return lint(message, rules, opts);
}

const types = [
  "build", "chore", "docs", "enabler", "feat", "fix", "merge", "ops", "perf",
  "refactor", "revert", "spike", "story", "style", "subtree", "test", "wip",
];

test("every allowed type is accepted", async () => {
  for (const type of types) {
    const r = await check(`${type}: do the thing`);
    assert.ok(r.valid, `${type}: ${r.errors.map((e) => e.message).join(", ")}`);
  }
});

const valid = [
  "feat(auth): add GitHub login",
  "fix!: drop support for Node 18",
  "feat(api)!: rename /me to /api/me\n\nBREAKING CHANGE: clients must update the path",
  "docs: explain the release workflow\n\nLong body lines are fine: " + "x".repeat(300),
  "refactor: " + "a very long subject ".repeat(10).trim(),
  "fix: handle empty input\n\nRefs: #12",
];

for (const message of valid) {
  test(`accepts: ${message.split("\n")[0].slice(0, 60)}`, async () => {
    const r = await check(message);
    assert.ok(r.valid, r.errors.map((e) => e.message).join(", "));
  });
}

const invalid = [
  ["update stuff", "no type"],
  ["feature: add login", "unknown type"],
  ["Feat: add login", "type not lower case"],
  ["feat:add login", "no space after colon"],
  ["feat: ", "empty subject"],
  ["feat: add login.", "subject ends with a period"],
  ["feat: Add login", "subject in sentence case"],
];

for (const [message, why] of invalid) {
  test(`rejects (${why}): ${message}`, async () => {
    const r = await check(message);
    assert.equal(r.valid, false, `expected "${message}" to be rejected`);
  });
}
