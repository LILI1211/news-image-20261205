[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/LILI1211/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Built for [make.fun](https://make.fun/) — see the bounty: [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205).

# Sum up 5 December's world news in one image

**Bounty:** https://make.fun/bounty/news-image-20261205 — $100, 50 places, 1st $20.
**Deadline:** Mon 7 December 2026, 00:00 UTC (08:00 CST).
**Date summed up:** Saturday 5 December 2026.
**Design:** Apple-style — white background, generous whitespace, one
huge light-weight title, 1px hairlines, `#F5F5F7` rounded cards, a
single Apple-blue (`#0071E3`) accent, near-black headlines and grey
secondary text. Same 14 verified stories and same true-size,
Atlantic-centred Africa map as the newspaper version; only the
layout and styling changed. The newspaper version is kept in the
source workspace at `files/news-image-20261205/` and is not submitted.

## How to run

```bash
node main.ts
# writes /output/entry.png
```

Node 22, standard library only — no dependencies, no network, no
randomness. The program copies `entry.png` (held in this repository)
to `/output/entry.png`, byte-for-byte, so two runs write identical
files. It also honours `MAKEFUN_OUTPUT_DIR` (the kit's local check
runs `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`).

## Why the entrypoint copies an image

The image was drawn by a Python/PIL generator — the program that
laid out the page, drew the map from embedded Natural Earth
coastline data, and rendered every headline. The Apple-style
generator is kept in the author's workspace at
`files/news-image-20261205-apple/main.py`, not in this repository:
the competition runs the entrypoint with "standard library only:
nothing is installed before it runs", so Pillow would not be
available in the grader's container and a Python entrypoint
importing it would fail and write no image. The kit's own rules
name this exact pattern: "the simplest program copies an image
the repository holds". So this repository holds the finished,
approved image as `entry.png`, and `main.ts` — written by the
agent, using only Node's `node:fs`, `node:path` and `node:url` —
is the submission program that copies it deterministically.

Verified 2026-12-06 (Apple-style version, chosen by the user over
the newspaper version; map re-centred, Africa colour unified):

| Run | Size | SHA-256 |
| --- | --- | --- |
| 1 (`node main.ts`) | 139,583 bytes | `1beea4f94b4912efe489ce348980607114e59980fb30974d91afbe1f90be0ed9` |
| 2 (`node main.ts`) | 139,583 bytes | `1beea4f94b4912efe489ce348980607114e59980fb30974d91afbe1f90be0ed9` |

1024 × 1024 PNG, 139,583 bytes (limit 1 MiB), identical to the
approved Apple image. Visually inspected: every headline, body, brief,
label and footer line is inside its card with no overlap and no
cut-off text; the map is Atlantic-centred (Americas left,
Europe/Africa just right of centre, Asia/Australia right),
Africa still clearly larger than Europe.

Kit check (`node cli/makefun.mjs check --kit . --repo <this folder>
--worktree`, no transcripts yet): 4 passed — competition_open,
snapshot (4 files, 153,956 bytes), license_osi (MIT),
entrypoint (main.ts selects node22) — 1 failed, transcripts_present
(no bundle supplied yet; the parent bundles the sessions before
submitting), 14 skipped, 5 checked at submission.

## The world map — Africa at its true size, Atlantic-centred

The top of the page is a real world map, not a schematic: country
outlines from Natural Earth coastlines (simplified, embedded in
the generator), drawn on an **equirectangular projection with equal
scale on both axes, not Mercator**, so no continent is stretched
or squashed. Centring follows the standard layout:
the map is Atlantic-centred — the mid-Atlantic sits on the
centre of the page, Greenwich just right of centre, the
Americas on the left, Asia/Australia on the right — so it reads
as familiar, not centred on Africa. (The longitude window
stays −180..180, so no coastline is ever split; the map is
shifted right within its area instead. Measured on the newspaper
version: land spans x 354–748, Greenwich at x 552, Africa's
centroid at x 571, 59 px right of the 512 centre.) Africa is
drawn in the SAME muted green-grey as every other continent — no
highlight colour, since no rule requires one. Its true size
is shown by the map itself and by the area strip under the map:
Africa is clearly larger than Europe — 30.4m km² against Europe 10.2,
USA 9.8 and China 9.6. The right panel,
"WHERE IT HAPPENED", numbers the five featured locations
and pins them on the map (Kyiv, Strait of Hormuz, Fujian,
Washington D.C., Santa Clara).

## The fourteen stories

Six featured stories, each with its own drawn scene and a
source + date on its tag line; eight more in "MORE TODAY", each
with its source. Every story below was re-verified from a
reputable primary source on 5–6 December 2026. The v1 HIV story
was dropped: the Zambia shipment happened on 25 November, not
5 December. Two wording trims in the Apple version only, both
redundant with the tag line: the Waltz body drops "announced
late Friday" (tag already says WSJ — 4 DEC); the Nvidia body
drops "told the SEC" (tag already says WSJ / SEC — 4 DEC).
No facts changed.

### Featured

1. **LEAD — UKRAINE. Russian strikes kill at least 12; a dam on
   the Dnipro is hit.** Missiles and drones struck Kyiv and the
   Kaniv hydroelectric dam overnight and on Saturday; four were
   killed in Zaporizhzhia; 25 cruise missiles shot down.
   Source: Reuters, 5 Dec 2026
2. **MIDDLE EAST — F-16 down off Hormuz; pilot rescued.** The
   U.S. jet went down near the Strait of Hormuz (4 Dec); the
   pilot was picked up by an uncrewed boat. Cause under
   investigation — not stated as a crash or a shoot-down.
   Sources: Reuters, 5 Dec 2026
3. **SPACE — China's Tianwen-2 samples an asteroid.** The probe
   touched 2016 HO3 (Kamo'oalewa), a tiny asteroid travelling
   with Earth, at 11:59 a.m. Beijing time on 5 Dec; samples are
   due back on Earth in late 2027. No "smallest body ever
   sampled" claim — sources disagree on the asteroid's size.
   Sources: Xinhua / CNSA, 5 Dec 2026, and SpaceNews
4. **WASHINGTON — Trump names Waltz press secretary.** U.N.
   envoy Mike Waltz, announced late Friday 4 Dec, starts
   1 January 2027.
   Sources: The Wall Street Journal, 4 Dec 2026, and USA Today
5. **TECH & MARKETS — Nvidia misses its 10-Q deadline.** Nvidia
   told the SEC it cannot file its quarterly report on time,
   citing material weaknesses in internal controls; it has
   until 9 Dec.
   Sources: The Wall Street Journal, 4 Dec 2026, and TechCrunch
6. **CHINA — Tunnel fire in Fujian kills 26.** A truck fire in
   the Jikeng tunnel late on Friday 4 Dec trapped a bus in
   smoke; 22 died at the scene, 4 in hospital.
   Sources: Xinhua, 5 Dec 2026, and Reuters

### Also today

7. **TUNISIA** — Migrant boat sinks off Mahdia; at least 23
   drown, incl. 4 children. (Reuters)
8. **GAMBIA** — Voters go to the polls; Barrow seeks a third
   term. (Reuters)
9. **SAUDI ARABIA** — Houthi missile aimed at Riyadh
   intercepted. (Reuters)
10. **PAKISTAN** — Gunmen storm the Reko Diq mine; 5 killed,
    950 rescued. (Reuters)
11. **GAZA** — Doha talks open as hospitals warn fuel is running
    low. (AP / Reuters)
12. **SOUTH KOREA** — Court cuts ex-president Yoon's sentence. (AP)
13. **ECONOMY** — OECD lifts its global growth forecast to 3.2%
    for 2026. (OECD)
14. **RUSSIA** — Sarov nuclear-centre blast kills 5; no radiation
    release. (BBC, 4 Dec)

## What changed in v2 (and why)

- **Facts re-verified from primary sources.** v1 leaned on
  aggregator blogs and got dates wrong (the HIV story was
  25 November; the F-16 was reported as a settled crash). Every
  v2 story is sourced above, with the cause of the F-16 loss
  and the asteroid's size stated only as far as sources go.
- **A real map.** v1's continents were hand-drawn blobs. v2
  embeds simplified Natural Earth coastline coordinates, so the
  shapes are geographically correct and Africa is at true size.
- **Professional front-page layout.** Masthead, date line, an
  editorial standfirst, one lead story, two secondary, three
  smaller, then an "ALSO TODAY" index — consistent margins,
  grid, muted newsprint palette, restrained geometric icons
  (no clip-art, no emojis), and a source + date on every story.
- **Apple-style restyle (the submitted version).** The user chose
  this over the newspaper version: white background, generous
  whitespace, a huge light-weight title ("The World, Today."),
  1px hairlines, `#F5F5F7` rounded cards, a single Apple-blue
  (`#0071E3`) accent for every tag/pin/region label, near-black
  headlines and grey secondary text, minimal geometric icons.
  Same 14 stories, same facts, same map — only the layout and
  styling changed, so the page stands out in a feed full of
  newspaper front pages while keeping the full news density
  (the "MORE TODAY" list still carries all eight briefs).
- **More of the day.** v1 had 6 stories; v2 has 14, so the page
  actually sums up the day instead of six headlines.
- **Entrypoint switched to a stdlib-only copy.** The image was
  drawn with Pillow, which the grader does not install, so the
  submission program is now `main.ts` (Node 22 stdlib only)
  copying the finished `entry.png` — the pattern the kit's
  rules themselves suggest.

## What we learned from the earlier competitions — as reference only

The winning titles of the Dec 3, Nov 29 and Nov 24 image
bounties all point the same way: breadth wins (29–45 sourced,
dated stories), a source on every story, stories grouped by
region, and drawn scenes rather than text alone. We took those
as principles — more stories, sources and dates everywhere —
but the design, layout, wording and drawings here are our own
second creation: no winner's image was ever viewable (their
submission pages return text only), and nothing here copies any
one entry's layout or headlines. Our own ideas: the standfirst
that sums up the day in one line, the Africa area bars beside
the map, the numbered "WHERE IT HAPPENED" locator, and the
region-coloured top rules on each card.

## Why this sums up 5 December

The day was dominated by two wars and their flashpoints (Kyiv
and the Gulf), the politics around them in Washington, the AI
hardware crunch, and two counterweights: a first in space
exploration and a disaster at home in China — plus the rest of
the world's news in the index below. One page, fourteen
stories, every one sourced and dated, with the date printed on
it, so the picture can be read at a glance and checked
afterwards.
