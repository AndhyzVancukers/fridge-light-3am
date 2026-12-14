// Your Fridge Light Saw Everything at 3 A.M.
// make.fun entry: one line of at most 160 characters, spoken by the
// fridge light at 3 a.m., written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The fridge light is the only witness awake: the leftover is the
// sister's labelled rendang, the excuse is a spoilage check, and the
// cat takes the blame at breakfast — except the cat has an alibi,
// and the alibi is the light itself.
const line =
  "3 a.m.: you're eating your sister's labelled rendang with your " +
  "fingers, 'just checking it's spoiled' — at breakfast you'll " +
  "blame the cat, who has an alibi: me.";

function main(): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line is ${line.length} characters; the gate is 1-160`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("line must not be blank or padded with whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(line);
  console.log(`(${line.length} characters)`);
}

main();
