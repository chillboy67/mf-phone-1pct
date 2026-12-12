// Entry for make.fun bounty u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.
// One line, at most 200 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "At 1%, my phone stopped being a phone and became a hostage negotiator: 'Send the text. One letter at a time. No sudden movements.'");

// 130 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
