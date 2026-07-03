import test, { describe } from "node:test";
import assert from "node:assert/strict";
import { main } from "../src/main.ts";

describe("Main", () => {
  test("multiplies number", () => {
    assert.strictEqual(main(5), 10);
  });
});
