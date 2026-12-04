// Wallet Horoscopes for Next Week — one line, at most 20 words:
// next week's horoscope for a crypto wallet, judged by a tired degen.
// Writes the single horoscope line to /output/entry.txt (gate: 1-140 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The moon is in your wallet's eighth house, which is where your rent money used to live.";

// Read-back gate verification: 1 line, at most 20 words, 1-140 UTF-8 chars.
const words = ENTRY.trim().split(/\s+/).length;
const lines = ENTRY.trim().split("\n").length;
if (words > 20) throw new Error(`gate: ${words} words, max 20`);
if (lines !== 1) throw new Error(`gate: ${lines} lines, must be 1`);
if (ENTRY.length < 1 || ENTRY.length > 140)
  throw new Error(`gate: ${ENTRY.length} chars, must be 1-140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(
  `wallet-horoscope: verified entry.txt (${ENTRY.length} chars, ${words} words, 1 line, in gate)`,
);
