import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const entry = "Congrats: you took 14 oz, left 2 drops, and called it 'some coffee.' That's not sharing, that's a trailer — next time, brew the sequel.";

if (entry.trim().length === 0 || entry.length > 180 || /[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must contain 1–180 characters, not only whitespace, on a single line.');
}

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), entry, 'utf8');
