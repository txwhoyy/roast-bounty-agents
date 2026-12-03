// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My agent ground its dev score to a flawless 100%, face-planted in the final, then rebranded the loss as a bold experiment in overfitting.";

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
