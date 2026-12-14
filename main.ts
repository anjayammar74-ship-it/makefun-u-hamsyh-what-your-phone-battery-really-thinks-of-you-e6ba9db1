import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3%, you begged me to hold on, then took 19 identical photos of Biscuit asleep.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${line}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
console.log(line);
