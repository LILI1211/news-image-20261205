// main.ts — submission program for "Sum up 5 December's world news in one image"
// (make.fun bounty news-image-20261205, v4 entry: "The World, Today.")
//
// What it does: copies the finished image, entry.png, which sits next to
// this file in the repository, to the grader's output path /output/entry.png.
// Nothing is drawn here, nothing is fetched, nothing is random: the copy is
// byte-for-byte, so two runs always write the same bytes.
//
// Why a copy, not a generator: the image was drawn by a Python/PIL
// generator (kept in the author's workspace, not in this repo), but the
// competition runs the entrypoint with "standard library only: nothing is
// installed before it runs", so Pillow would not be available in the
// grader's container. This program therefore uses only the Node 22
// standard library (node:fs, node:path, node:url) — no dependencies,
// no network, no external files beyond entry.png itself.
//
// The v4 image: 31 stories from Saturday 5 December 2026 in one page —
// 7 pictured stories with drawn scenes, 24 one-line briefs (17 stories
// carry a drawn scene in total), a "BY THE NUMBERS" strip, a UTC timeline
// strip, a date-check footer, per-story source and credibility tags, a
// region strip, and a world map drawn true to size (Africa at its real
// proportion, same colour as the other continents, area bars beside it).
//
// How to run:
//   node main.ts
//   # writes /output/entry.png
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.png instead (used by the kit's local check)

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_NAME = "entry.png";

// The grader gives the program a writable /output directory. The kit's
// local check instead sets MAKEFUN_OUTPUT_DIR, so honour that when present.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = path.join(outputDir, SOURCE_NAME);

// The image lives in the repository root, beside this program file.
// (Node loads .ts files as ES modules, where __dirname does not exist,
// so the directory is derived from this file's own URL instead.)
const sourcePath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  SOURCE_NAME,
);

const bytes: Buffer = fs.readFileSync(sourcePath);

// A PNG always starts with these eight bytes; refuse to write anything
// else so a corrupt or missing source can never produce a bad entry.
const pngSignature: Buffer = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(pngSignature)) {
  throw new Error("entry.png is not a valid PNG file");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, bytes);

// Also leave a copy in ./output/entry.png next to the working directory
// when that is possible, for local inspection. This is best-effort only:
// in the grader the repository is read-only, so a failure here must not
// fail the submission.
try {
  const localDir = path.join(process.cwd(), "output");
  fs.mkdirSync(localDir, { recursive: true });
  fs.writeFileSync(path.join(localDir, SOURCE_NAME), bytes);
} catch {
  // The primary output above already succeeded; ignore the local copy.
}

console.log(`Wrote ${outputPath} (${bytes.length} bytes)`);
