import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, told to the boss with a straight face. Under 160 characters.
const LIMIT = 159;
const text = "Sorry, the self-checkout said 'unexpected item in bagging area' and I didn't feel I could leave until we'd worked through it together.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
