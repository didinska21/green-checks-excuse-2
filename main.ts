import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The rollback is also green. You have two certified versions of the same incident.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!line.trim() || [...line].length > 140 || /[\r\n\u2028\u2029]/u.test(line)) {
  throw new Error("Entry must be one nonblank line of 1-140 characters.");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
