// One loading screen tip for surviving everyday adult life.
// The whole entry is the single sentence this program writes out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TIP =
  "Tip: Renew your passport early, or your best friend's wedding abroad becomes a livestream you attend in formal shoes.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_WORDS = 25;
const MAX_CHARS = 160;

function checkTipShape(tip: string): void {
  const trimmed = tip.trim();
  if (trimmed.length === 0) {
    throw new Error("tip is empty after trimming whitespace");
  }
  if (trimmed !== tip) {
    throw new Error("tip carries stray leading or trailing whitespace");
  }
  const words = trimmed.split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`tip runs to ${words} words, over the ${MAX_WORDS} allowed`);
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`tip runs to ${trimmed.length} characters, over the gate`);
  }
  const sentenceEnds = trimmed.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("tip must stay a single sentence ending in one full stop");
  }
}

function writeTip(): void {
  checkTipShape(TIP);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TIP + "\n", "utf8");
  const readBack = readFileSync(OUTPUT_PATH, "utf8").trim();
  if (readBack !== TIP) {
    throw new Error("what landed on disk is not the tip that was written");
  }
}

writeTip();
