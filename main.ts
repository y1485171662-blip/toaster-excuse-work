// One-line excuse from a guilty toaster (Node 22, standard library only).
// Writes exactly one line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "You cranked me to 6, wedged in a frozen bagel, and went to shower - I didn't burn your breakfast, I just signed your work.";

if (line.includes('\n') || line.includes('\r') || line.length > 160) {
  throw new Error(`entry must be one line of at most 160 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/160 characters`);
console.log(line);
