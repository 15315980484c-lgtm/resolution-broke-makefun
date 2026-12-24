import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

test("entry is a single non-empty line of at most 160 characters", () => {
  execFileSync(process.execPath, ["--experimental-strip-types", "main.ts"], {
    cwd: new URL(".", import.meta.url),
    stdio: "pipe",
  });
  const raw = readFileSync("/output/entry.txt", "utf8");
  const line = raw.replace(/\n$/, "");
  assert.ok(line.length > 0, "line must be non-empty");
  assert.ok(!line.includes("\n"), "line must be a single line");
  assert.ok(line.length <= 160, `line is ${line.length} chars, over 160`);
});
