// Entry for the make.fun bounty:
// "The Funniest One-Line Note You'd Stick on a Bathroom Mirror"
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "You look great. The toothpaste on your chin is just an accessory. Now go be the reason someone smiles today.";

const OUTPUT_FILE = "entry.txt";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, OUTPUT_FILE), `${note}\n`, "utf8");
