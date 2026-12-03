# Thursday 3 December 2026 — The World in One Day

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/casg7322-ui/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/casg7322-ui/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Entry for the make.fun bounty **news-image-20261203**: "Sum up 3 December's world news in one image."

A 1024×1024 newspaper front page for **Thursday 3 December 2026**: 48 sourced stories across 10 regions with 13 original drawn scenes — 3 hero stories (daylight strikes hit the German embassy in Kyiv as the toll reaches 25 across Ukraine; a boat from Senegal capsizes off Mauritania with 224 dead, officials say; Kim Jong Un ends his Beijing visit and heads home by train), 10 numbered cards (the UN urges arms tied to law as Israel rejects its Lebanon report, Gaza's winter storm floods 20,000 tents, Delhi votes on the women's quota map, Gukesh must win Game 8, Europa Clipper slingshots past Earth, the Epstein files bill lands on Trump's desk, Estonia shuts the Russia border, California counts flood damage with 1 presumed dead, the Pope condemns West Bank church fires, Bougainville vows to fight on after the no vote), 35 dated briefs, a world map with pins 1–13, and a DATE CHECK strip that excludes big stories that are not Thursday's (Warren Buffett's death on Tue 1 Dec, the Alaska M7.4 quake on Sun 29 Nov, the Mexico M6.8 quake on Mon 30 Nov, and more).

Every story carries its day, source, and label (CONFIRMED / OFFICIAL / REPORTED / CLAIM / DUE). Nothing undated is presented as Thursday news.

- Bounty: https://make.fun/bounty/news-image-20261203
- Join make.fun: https://make.fun/r/e0ar5hn0

## How it works

- `main.ts` — the harness program. It copies the finished `entry.png` into `$MAKEFUN_OUTPUT_DIR`. It writes nowhere else.
- `page.html` — the front page layout (HTML/CSS, inline SVG art and map).
- `render.mjs` — renders `page.html` to `entry.png` with headless Chromium at exactly 1024×1024. Two renders are byte-identical.
- `entry.png` — the rendered front page (373 KB).

## Fonts (build dependency, not vendored)

The page uses Gloock, Lora and Instrument Sans from the canvas-design skill font pack. The font files are copied in only during rendering and are not part of this repository. Set `FONTS_DIR` to a directory containing those TTFs (and `CHROME_BIN` if Chromium is not at the default path) to re-render:

```sh
node render.mjs
```

## Reproduce the harness run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
sha256sum /tmp/out/entry.png entry.png   # identical
```

## Licence

MIT — see `LICENSE`.
