// Typing-dots entry: emit the one-liner as entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dotsLine =
  "Her dots stopped at 11:47, so I reheated my tea twice, texted Mom 'never mind,' and now she's at my door with soup.";

const targetDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), dotsLine + "\n", "utf8");
