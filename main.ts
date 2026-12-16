import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I left that 2024 TODO untouched; the comment has outlasted two managers and three rewrites.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the allowed 1..200 range`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8" });
chmodSync(outPath, 0o644);

const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: written entry differs from source");
}

const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode ${mode.toString(8)} is not 644`);
}

console.log(`wrote ${entry.length} characters to ${outPath}`);
