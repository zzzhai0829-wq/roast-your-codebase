// One Line, No Mercy: Roast Your Codebase.
// Writes one brutally honest roast to /output/entry.txt and prints
// exactly that line to stdout — nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "Somewhere in this repo a function called doStuff() calls another called doStuff2(), and together they have done nothing since 2019.";

// The gate only accepts 1-180 characters; fail loudly instead of
// submitting an invalid line.
if (roast.length === 0 || roast.length > 180) {
  throw new Error(`roast must be 1-180 characters, got ${roast.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(roast);
