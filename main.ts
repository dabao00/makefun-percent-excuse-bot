import { mkdirSync, writeFileSync } from "node:fs";

// Final line, in the laptop's own voice: it held 1% for three hours out of
// pure spite, then quit at the worst possible moment. The comic turn is the
// laptop's motive (spite) and its timing (the one sentence you needed), not
// a charger, save-your-work or update gag. 117 chars, limit 200.
const ENTRY =
  "I held 1% for three hours out of pure spite, and you're surprised I quit during the one sentence you actually needed?";

const CHAR_LIMIT = 200;
const entryLen = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
