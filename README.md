# The World in One Day — Saturday 5 December 2026

[![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/bjh33396fan-hash/news-image-1205/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/bjh33396fan-hash/news-image-1205/reward.svg)](https://make.fun/c/news-image-20261205)

One 1024×1024 front page summing up the world's news on Saturday 5 December 2026:
35 stories from six continents and space — 3 lead cards (Ukraine strikes, the Reko Diq
mine siege, the Fort Hood execution), 10 illustrated cards and 22 briefs — each checked
to have happened or been first reported that day, each tagged CONFIRMED, OFFICIAL,
REPORTED or CLAIM. Also: six key numbers, a UTC timeline of the day, a story count by
continent, a numbered map and a date check of the Friday 4 December stories left out.

- `main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`,
  so every run writes identical bytes.
- `src/page.html` is the hand-written page the picture was rendered from.

Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Licence: MIT.
