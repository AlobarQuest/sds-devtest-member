const assert = require("node:assert");
const test = require("node:test");
const ms = require("ms");

test("ms reads a duration", () => {
  assert.strictEqual(ms("2s"), 2000);
});
