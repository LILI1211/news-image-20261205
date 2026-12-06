[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Built for [make.fun](https://make.fun/) — see the bounty: [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205).

# News image v4 — "The World, Today." (31 stories, front-page redo)

Apple-style one-page summary of Saturday 5 December 2026 world news:
31 stories — 7 pictured with drawn scenes, 24 one-line briefs (17 stories
carry a drawn scene in total) — plus a "BY THE NUMBERS" strip, a UTC
timeline strip, a date-check footer, per-story source and credibility
tags, a region strip, and a world map drawn true to size.

## What changed vs v3 (31 stories, Apple style, kept)
All 31 v3 stories, all verified facts/dates/sources, numbers bar,
map (Africa true size, same muted green, area strip) and Apple
style (white / #F5F5F7 / Apple-blue #0071E3 / near-black) are kept.
New, borrowed only as structure from the top-6 Feed entries
(all 12-0, win rate 99.05-99.17%, 27-37 stories) — no text or
images copied from them, no switch to their dark-navy style:

1. **UTC timeline strip** — 6 verified Dec 5 UTC time points:
   03:59 Tianwen-2 samples asteroid (CNSA/Xinhua, 11:59 Beijing);
   08:00 Gambia polls open (IEC); 12:30 Chelsea v Liverpool
   kick off (Premier League); 14:00 F1 Abu Dhabi qualifying
   begins (18:00 GST, F1); 17:00 Gambia polls close (IEC/Al
   Jazeera); 19:17 Fort Hood execution, Hasan pronounced dead
   (US Army, 1:17 p.m. CST). All verified by web search
   2026-12-06; no unverifiable point was used.
2. **Date-check footer** — "DATE CHECK — NOT 5 DEC, SO LEFT OUT":
   lenacapavir reaches Zambia · 25 Nov (WHO/Global Fund);
   COP30 closes in Belém · 22 Nov; US Thanksgiving · 26 Nov;
   Abu Dhabi GP race · 6 Dec (qualifying was 5 Dec, race 6 Dec).
   Each item's real date was verified before listing. F-16 and
   Fujian were NOT listed: they are in this image as Dec 5 news.
3. **Per-story source + credibility** — every featured story and
   every brief now carries a source abbreviation and a tag, with
   a legend (CONFIRMED = 2+ sources, OFFICIAL = official source,
   REPORTED = single source, CLAIM = unconfirmed). MF = make.fun
   daily summary (the source of the briefs that carry no wire
   byline). GULF is the only CLAIM: the text itself says there
   is no independent confirmation. OECD and Disaster Centre
   briefs are OFFICIAL (the source is the institution itself).
4. **13+ illustrated stories** — v3 had 7 featured scenes +
   4 brief mini-scenes = 11. Six more briefs now carry a drawn
   scene (Tunisia boat, Gaza tent, Venezuela car, Britain plane,
   Markets chart, Ukraine nuclear plant), so 7 featured + 10
   briefs = 17 stories carry a scene, beating the 13-scene
   benchmark. All drawn in code with PIL, no photos/logos/network.
5. **Region strip** — in the map card, story counts per region,
   summing to 31: Africa 5 · Asia 10 · Europe 7 · N. America 5 ·
   S. America 1 · Space 1 · Global 2 (OECD forecast, Bitcoin).
   Oceania 0 is not listed.

## Layout changes to make room (1024x1024 kept)
Header compressed 12px; map card 160 -> 148px (map 92 -> 84px,
continent labels moved so no numbered marker covers them —
"N. AMERICA" was unreadable under markers 5/6/4 in the first
v4 run, fixed); lead headline 32 -> 30px; featured cards gained
a source line by tightening line pitch; numbers bar 52 -> 48px;
brief rows 16 -> 15px with 30x16 scene tiles; brief texts
trimmed a few words so tag + text + source + credibility fits
one line (a measure-and-trim loop in code guarantees no line
can overflow). Footer is a single 10px line.

## Verification
- `python3 main.py` run twice: identical SHA-256 both times.
- Output: 1024x1024 PNG, 206,500 bytes, SHA-256
  7a7970fdf199a39fbaa66cb5a18b11bf71c03713f42a0f29127362c51481fb8a
  (run twice, identical). Under 1 MiB / 1024x1024. Deterministic,
  no network. Visually inspected 3 times (full page + map zoom +
  footer zoom): all 7 featured scenes + 10 brief mini-scenes
  visible, timeline/date-check/legend/region strip all legible,
  no overlapping or cut-off text (one map-label fix applied).
- Submission program: main.ts (Node 22 standard library only)
  copies entry.png byte-for-byte to /output/entry.png.
- File: files/news-image-20261205-v4/output/entry.png
  Program: files/news-image-20261205-v4/main.py (self-contained)

## Resubmission
v3 is already submitted (commit a6045d0, 26 checks passed, entry
01a24a36); Xi chose to resubmit v4 on 2026-12-06. The last
submission before the deadline Mon 2026-12-07 08:00 CST counts.
