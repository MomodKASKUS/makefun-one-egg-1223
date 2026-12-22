// Entry for make.fun bounty u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e, entered as @0xzan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Fry the egg in chili crisp, slide it over hot rice with soy and scallions: one egg, suddenly a diner, a pantry and a plan.";
const MAX = 180;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
