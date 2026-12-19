// A short text to the boss after waking up two hours late.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry boss, my alarm clock unionized overnight and negotiated a two-hour snooze on my behalf.";

const words = line.split(/\s+/).filter(Boolean);
if (words.length === 0 || words.length >= 25 || line.length > 180) {
  throw new Error("line must stay under 25 words and 180 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
