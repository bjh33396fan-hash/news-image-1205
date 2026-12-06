// ROLE: entry point. Saturday 5 December 2026 in one picture: 35 world stories from six continents and
// space (13 illustrated cards, 22 briefs), each one dated that day, with a UTC timeline, a count by
// continent, a map and a date check of the Friday stories left out. The picture is entry.png beside this file (rendered from src/page.html); this program
// copies those exact bytes to /output/entry.png, so two runs always write identical bytes.
// Node 22, standard library only.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const picture = new URL('./entry.png', import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(picture, target);

// The gate takes one PNG of at most 1 MiB at 1024x1024; warn on stderr if this one is over the size cap.
const size = statSync(picture).size;
if (size > 1048576) console.error(`entry.png is ${size} bytes, over the 1 MiB cap`);
