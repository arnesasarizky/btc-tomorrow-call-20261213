import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sharpest one-line BTC call for tomorrow (11 Dec 2026 close).
// Facts at writing (10 Dec 2026, CoinGecko): BTC $48,941, +4.1% in 24h.
// Direction: up. Target: $50,150, just above the $50,000 psychological level.
// Catalyst: the +4.1% momentum run breaking through that round-number level.
// Invalidation: a close back below $47,500 kills the thesis.
const ENTRY =
  "Bitcoin closes tomorrow at $50,150 as the +4.1% momentum run breaks through the $50,000 psychological level; invalid below $47,500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Self-check: 1-160 chars, exactly one line, no leading/trailing space,
// and the written file matches the entry byte for byte.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 160) {
  throw new Error(`entry length ${written.length} outside 1-160`);
}
if (written !== written.trim() || written.includes("\n")) {
  throw new Error("entry must be a single line with no leading/trailing space");
}
if (written !== ENTRY) {
  throw new Error("written file does not match entry text");
}
console.log(`wrote ${outPath} (${written.length} chars)`);
