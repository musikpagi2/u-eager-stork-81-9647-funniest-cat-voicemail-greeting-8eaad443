// Funniest Cat Voicemail Greeting — make.fun entry
// Writes one original voicemail greeting, recorded by a cat, to /output/entry.txt.
// Gate: UTF-8 text of 1 to 120 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The greeting: a deadpan cat named Miso, mid-crime, recording his own voicemail.
// Cat-specific (knocking things off tables), first-person cat voice, punch lands
// in the last word, and it works spoken aloud in a few seconds.
const PARTS = [
  "Hi, it’s Miso. Leave a message after the beep — ",
  "I’m busy knocking your phone off the table. Again.",
];
const GREETING = PARTS.join("");

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Gate check: 1–120 characters, not only white space.
  const chars = [...GREETING].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`Greeting is ${chars} characters; gate requires 1–120.`);
  }
  if (!GREETING.trim()) {
    throw new Error("Greeting must not be only white space.");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, GREETING, "utf8");
  console.log(`Wrote ${chars} characters to ${outPath}`);
}

main();
