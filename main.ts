// Phone Dies at 1%: One-Line Joke Contest.
// The phone becomes a hostage negotiator for its own last text.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "At 1%, my phone stopped being a phone and became a hostage negotiator: 'Send the text. One letter at a time. No sudden movements.'";

writeFileSync(outDir + '/entry.txt', line);

// One breath, one turn: the dying phone negotiates for its own text.
