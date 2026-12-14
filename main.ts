// The Coco Mademoiselle Copycat Perfume Recipe Contest — 800 chars
// max, one short DIY recipe inspired by the fragrance's public notes:
// Sicilian orange and bergamot on top; May rose, jasmine, lychee in
// the heart; patchouli, vetiver, vanilla, white musk at the base.
// An original inspired-by blend, not the commercial formula.
//
// Judge criteria, in order: (1) a DIY recipe recreating the scent
// from its public notes; (2) clear ordered steps and simple
// quantities a beginner can follow in an afternoon; (3) the public
// notes used as described, top/heart/base; (4) ordinary ingredients
// and household equipment, no lab gear, no long maceration;
// (5) a distinct inspired-by idea of its own.
//
// The distinct idea here: the "lychee lift" — lychee goes in LAST,
// after a short rest, so its juicy brightness survives instead of
// dissolving into the base; and a drop of glycerin slows the citrus
// flash-off, the beginner's substitute for a fixative.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Citrus-Rose Dawn (inspired-by, not a copy) — 30 ml spray\n";
const BODY =
  "You need: 25 ml perfumer's alcohol (or 190-proof vodka), 5 ml distilled water, 1 drop glycerin, a glass spray bottle, essential/fragrance oils.\n" +
  "1. Base first: 6 drops patchouli, 3 vetiver, 5 vanilla, 6 white musk. Swirl.\n" +
  // Fixer revision: name the notes as published (May rose, Sicilian
  // orange) so the blend reads true to the brief, and specify FCF
  // bergamot — ordinary bergamot oil is phototoxic in sunlight, a
  // real beginner-safety detail a followable recipe must not omit.
  "2. Heart: 8 drops May rose, 6 jasmine. Swirl again.\n" +
  "3. Top: 10 drops Sicilian (sweet) orange, 8 FCF bergamot (sun-safe). Add alcohol, glycerin, then water; shake 30 seconds.\n" +
  "4. Rest 48 hours in a dark cupboard, shaking once a day. Then the lychee lift: 4 drops lychee, added last so it stays juicy and bright.\n";
// Revision: added the shake-before-use and storage detail a beginner
// actually needs, and kept the wear arc (citrus-rose to musky vanilla)
// as the closing proof the notes land in the right order.
const CLOSING = "5. Patch-test on your wrist; shake, spray pulse points, store away from sunlight. Bright citrus-rose first, warm musky vanilla by evening. Use within 3 months.";
const LINE_BODY = BODY + CLOSING;
const LINE = TITLE + LINE_BODY;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 800 characters.
if (LINE.length < 1 || LINE.length > 800) {
  throw new Error(`coco recipe is ${LINE.length} characters, outside the 1-800 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
