[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Built for [make.fun](https://make.fun/) — see the bounty: [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205).

# News image v3 — "The World, Today." (31 stories, drawn scenes)

Apple-style one-page summary of Saturday 5 December 2026 world news:
31 stories — 7 pictured with drawn scenes, 24 one-line briefs — plus a
"BY THE NUMBERS" strip and a world map drawn true to size.

## What changed vs the submitted v2 (Apple, 14 stories)
- 14 stories -> 31 stories: 7 pictured (lead + 3 + 3) and 24 one-line briefs.
- Fort Hood execution added as a pictured card; F-16, Tianwen-2 stay
  pictured; Waltz, Nvidia, Fujian stay pictured.
- New "BY THE NUMBERS" strip: 123 drones & missiles, 26 Fujian dead, 607 Sri
  Lanka cyclone toll, €120m EU fine on X, $42k Bitcoin, 40°C Sydney.
- Map markers 5 -> 7 (added Fort Hood, Texas and Banjul, Gambia).
- Africa still drawn true to size, same colour as other continents, with the
  area bars (Africa 30.4 > Europe 10.2, USA 9.8, China 9.6).

## Drawn scenes (配图)
Small geometric icons replaced by proper drawn scene panels, all drawn
in code with PIL (no photos, no logos, no network), Apple palette
(white / #F5F5F7 / Apple-blue #0071E3 / near-black):
- Lead Ukraine (224x108): lit Kyiv skyline at dusk, red strike burst,
  Kaniv dam wall and the Dnipro river below.
- F-16: jet over the Gulf, sun, sea, red rescue boat with wake.
- Tianwen-2: dark space, stars, grey asteroid with craters, gold probe
  touching it, Earth arc bottom-left (kept inside the panel).
- Fort Hood: courthouse pediment + columns, scales of justice in front.
- Waltz: White House silhouette with dome and flags, podium + mic.
- Nvidia: dark circuit board, chip, red falling chart line.
- Fujian tunnel: dark tunnel arch, red truck, smoke, headlight beam.
- Briefs (30x20 mini-scenes): Gambia ballot box, Pakistan mine
  mountain, Sri Lanka cyclone spiral + rain, Chelsea football.
All 31 stories kept; map, numbers bar, sources and Africa (true size,
same colour, area strip) unchanged. Three second-row bodies were
trimmed to fit their 2 printed lines (they were 4/5/3 lines and cut
off mid-sentence in v3): F-16, Tianwen-2, Fort Hood — no facts changed,
only wording shortened; text column narrowed so no scene covers text.

## Stories and sources
Lead and pictured stories were verified from primary sources (Reuters,
AP, WSJ, Xinhua / CNSA, BBC, OECD). New stories for v3 from make.fun's
own daily summary https://news.make.fun/2026-12-05 (updated 2026-12-06
06:14 UTC) and the Xinhua 15:30 GMT Dec 5 summary: Fort Hood execution,
Reko Diq siege ends (8 hostages dead), Gaza tent-camp storms, Doha
Forum, Machado convoy, IRGC tanker claim, DRC–Rwanda peace deal, EU
€120m X fine, Cyclone Ditwah toll 607, Edinburgh Airport halt, Bolton
sentence, Billie Holiday pardon, Kassanda crash, KwaZulu-Natal hail,
Meloni at Atreju, Bitcoin ~$42,000, Zaporizhzhia on diesel, Chelsea 3-0,
Hadjar first F1 pole. Reko Diq toll updated from the early "5 killed" to
the later "8 hostages dead" per the Dec 6 summary.

## Winning pattern this copies
Dec 3 winner: "29 sourced stories, 13 drawn scenes across 6 continents"
(https://make.fun/bounty/news-image-20261203, 1st @ade-alam, $20). Dec 4
top entries: 29–43 stories, 13–15 pictured, judge win rates up to 98.7%.

## How to run
```bash
node main.ts
# writes /output/entry.png — a byte-for-byte copy of entry.png
```
The submission program is `main.ts` (Node 22 standard library only, no
dependencies, no network). The image itself was drawn by a Python/PIL
generator kept in the author's workspace, not in this repo, because the
competition runs the entrypoint with standard library only and Pillow
would not be available in the grader.

## Verification
- `node main.ts` run twice: identical SHA-256 both times.
- Output: 1024x1024 PNG, 174,956 bytes, SHA-256
  c611cb8a5dde7eec0de3fe4d570d65c8fe4acba380e1c8a935ea54e1ca769a1f
  (run twice, identical). Under 1 MiB / 1024x1024. Deterministic,
  no network. Visually inspected: all 7 scenes + 4 brief mini-scenes
  visible, no overlapping or cut-off text.
- File: entry.png (this repo). Generator: files/news-image-20261205-v3/main.py
  (self-contained, draws it). License: MIT.
