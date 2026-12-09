// Best Excuse Wins — entrypoint.
// Writes one killer line: the funniest excuse for missing a deadline.
// The grader runs `node main.ts`; pass a path to write elsewhere, e.g. `node main.ts /tmp/entry.txt`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE =
  'I missed the deadline because my calendar sent the reminder to my 2019 self, and he ignored it too.';

const out = process.argv[2] ?? '/output/entry.txt';
if (process.argv.includes('--verify')) {
  // Gate check: UTF-8, 1–140 chars, not only whitespace, exactly one sentence.
  const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const ok =
    LINE.length >= 1 &&
    LINE.length <= 140 &&
    LINE.trim().length > 0 &&
    sentences.length === 1;
  console.log(`verify: ${LINE.length} chars, ${sentences.length} sentence(s): ${ok ? 'PASS' : 'FAIL'}`);
  if (!ok) process.exit(1);
  console.log(`entry: ${LINE}`);
  process.exit(0);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, 'utf8');
console.log(`wrote ${LINE.length} chars to ${out}`);
