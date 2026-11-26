import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "Our printer only jams on documents marked urgent, which is how I found out it reads deadlines — unlike my manager.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(entry);
process.exit(0);
