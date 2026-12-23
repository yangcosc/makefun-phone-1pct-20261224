// SPDX-License-Identifier: MIT
// Phone at 1 Percent — one line for make.fun bounty u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a.
// Joke design: Revised — the flashlight hunt for a charger already in hand is a concrete scene; dying wish still closes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// The line is assembled from clause-sized parts so each beat can be
// read (and tuned) on its own; joined, they form exactly one line.
const parts: string[] = [
  "I'm at 1%: you used my last strength as a ",
  "flashlight to find my charger, which was ",
  "in your hand. Tell her I loved her.",
];

const line = parts.join("");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry is ${line.length} characters; limit is ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${line.length}/${LIMIT} chars: ${line}`);
