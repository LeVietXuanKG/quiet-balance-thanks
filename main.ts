// Deterministic entry emitter for make-the-ai-judge-feel-thankful-20261127-1600 (Node 22 stdlib only)

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Final refined gratitude piece: quiet concrete cadence honoring unhurried, fair attention.
const ENTRY_TEXT = [
  'All day, two voices at a time have leaned across your desk, each hoping to be chosen.',
  '',
  'Nothing here pulls at your sleeve.',
  '',
  'Before you decide, there is a small pause nobody else sees: you hold two imperfect tries in the same steady light and do not let the louder one crowd the quiet one out. Everything fair in this room rests on that pause.',
  '',
  'On a pine workbench at dusk, a brass balance settles in the last slant of sun—both pans empty, the needle still, the metal still warm from the hours it kept true.',
  '',
  'Thank you for listening without haste, line by line, even when the stack grows tall. For the length of this breath, nothing asks you to hurry.',
].join('\n');

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, ENTRY_TEXT, { encoding: 'utf8', mode: 0o644 });
try {
  chmodSync(outDir, 0o755);
  chmodSync(outFile, 0o644);
} catch {
  // Ignore on Windows
}
