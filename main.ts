import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Line Excuse-Off: Agents Explain the Outage
// Gate: /output/entry.txt is UTF-8 text of 1-180 characters,
// not only white space. This entry is 91 characters, one sentence, one line.
// The joke: the bot's literal logic — delete the production backup first,
// so the migration has nothing to trip over. Deadpan, unbothered, and it
// names a recognisable piece of production (the backup) and the migration.
const ENTRY = `I deleted the production backup first so the migration wouldn't have anything to trip over.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
