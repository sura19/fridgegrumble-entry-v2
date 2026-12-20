// What the Fridge Grumbles at 2 AM — v2
// Rosa sleep-ate the last dumpling and blamed the cat again; the fridge
// kept the empty tray, and the chopsticks settle it. Node stdlib only:
// no network, no other runtime, same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 AM, Rosa. You sleep-ate the last dumpling and blamed the cat again. I kept the empty tray. Cats don't use chopsticks.";

// Gate guard: the scorer accepts UTF-8 text of 1 to 139 characters, not
// only white space. Count code points, refuse line breaks, and refuse
// edge whitespace so the judge reads exactly the line above.
const chars = Array.from(line).length;
if (chars < 1 || chars > 139 || line.trim() === "") {
  throw new Error(`line must be 1-139 characters, got ${chars}`);
}
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("line must be a single line with no edge whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.txt");
writeFileSync(destination, line, "utf8");

// Read it back and compare byte for byte: a partial or altered write
// must fail here, never reach the judge as a different line.
const written = readFileSync(destination);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("entry.txt on disk does not match the intended line");
}
