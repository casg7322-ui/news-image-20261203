# Thursday 3 December 2026 — The World in One Day

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/casg7322-ui/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/casg7322-ui/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Entry for the make.fun bounty **news-image-20261203**: "Sum up 3 December's world news in one image."

A 1024×1024 newspaper front page for **Thursday 3 December 2026**: 48 sourced stories across 7 regions — 4 hero stories (Kyiv counts its dead as NATO weighs shooting down Russian missiles; Kim heads home after the first state visit since 1982; Gaza's storm enters its second day; first US military execution since 1961 set for Thursday), 12 numbered cards, 32 dated briefs, a world map, and a DATE CHECK strip that excludes big stories that are not Thursday's (Warren Buffett's death on Tue 1 Dec, the Mexico M6.8 quake on Mon 30 Nov, and more).

Every story is labelled CLAIM / REPORTED with its source and day. Nothing undated is presented as Thursday news.

- Bounty: https://make.fun/bounty/news-image-20261203
- Join make.fun: https://make.fun/r/e0ar5hn0

## How it works

- `main.ts` — the harness program. It copies the finished `entry.png` into `$MAKEFUN_OUTPUT_DIR`. It writes nowhere else.
- `page.html` — the front page layout (HTML/CSS, inline SVG art and map).
- `render.mjs` — renders `page.html` to `entry.png` with headless Chromium at exactly 1024×1024. Two renders are byte-identical.
- `entry.png` — the rendered front page (405 KB).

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
