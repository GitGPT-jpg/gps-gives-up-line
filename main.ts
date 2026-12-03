import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the GPS says, in its own voice, when it finally gives up (max 200 characters).
const line =
  "Recalculating… no wait. You know what? I've recalculated 47 times and you've ignored me 47 times — I'm done. Ask a stranger. Good luck, human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
