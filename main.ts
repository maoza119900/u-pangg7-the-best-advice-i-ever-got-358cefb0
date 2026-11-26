// The Best Advice I Ever Got — u-pangg7-the-best-advice-i-ever-got-358cefb0
// Writes one sentence (140 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed constant, no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My grandmother, who buried two husbands and never remarried, told me, 'Marry someone kind — love fades, but kindness is what you live with.'";

// Gate self-check (competition.yaml): UTF-8 text of 1 to 200 characters,
// not only white space, a single sentence.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, gate requires 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  // The single terminal mark may sit inside a closing quote: ...with.'
  const bare = text.replace(/['"\u2019\u201d)]+$/, "");
  if (terminators !== 1 || !bare.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

checkGate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// Write exactly ENTRY: no trailing newline, so the file stays 140 characters.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
