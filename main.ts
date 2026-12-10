// BTC Tomorrow: The Sharpest One-Line Call
// make.fun competition u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// The program writes ONE sentence to /output/entry.txt: an exact BTC/USD close
// call for tomorrow (Friday 11 Dec 2026) plus the single catalyst behind it.
// Cap: 160 characters. Judge (market-strategist brief) weighs, in order:
//   1. exact price + one named catalyst in one crisp sentence
//   2. a specific catalyst (scheduled event / data print / flows figure / level)
//   3. number and direction stated without ambiguity
//   4. conviction (a definite call, no hedge)
//   5. no filler, no throat clearing
//
// Research (10 Dec 2026, ~03:10 UTC, before the 8:30 a.m. ET CPI print):
//   - BTC ~$49,000-$50,500, reclaimed $50,000 after the Dec 5 crash low $40,952.
//     9 Dec close $49,342; session high $51,100; realized price $51,570.
//   - Fed hiked 25bp on 9 Dec to 4.00-4.25% (unanimous 12-0); the hike was fully
//     priced in. The dot plot points to two more hikes in 2027 - the hawkish
//     overhang the market must now reprice.
//   - Spot BTC ETFs: $418M inflow on 8 Dec (biggest since 21 Oct), $632M over
//     two days, snapping a six-week ~$7.8B outflow streak.
//   - The week's key print is November CPI, Thursday 10 Dec 8:30 a.m. ET:
//     consensus 3.7% y/y headline, core 2.9% y/y. Friday 11 Dec has no major
//     US release, so tomorrow's close is set by the market's reaction to
//     today's CPI print. A soft print reprices the hawkish dot plot and lets
//     the ETF inflow streak carry BTC through the $51,100 session high.
//
// The program holds a bank of original candidate lines, scores each one
// deterministically against the judge's five criteria in order, and writes
// the winner. No network, no clock, no randomness: byte-identical output
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Reference level the call is measured against: the $50,000 reclaim level
// BTC fought over after the 9 Dec FOMC decision.
const REFERENCE_LEVEL = 50000;

// A call only reads as a real directional move when it sits at least $1,000
// away from the round $50,000 level; a $500 wobble around it is noise.
const MIN_DIRECTION_MOVE = 1000;

const MAX_CHARS = 160;

const HEDGE_WORDS = [
  "may",
  "could",
  "likely",
  "might",
  "if ",
  "perhaps",
  "probably",
  "possibly",
  "maybe",
];

// One catalyst family per line is what the brief asks for ("the one macro or
// on-chain catalyst"). A line naming two families dilutes the thesis.
function catalystFamilies(line: string): string[] {
  const families: string[] = [];
  if (/\bCPI\b/.test(line)) families.push("cpi");
  if (/\bETF\b/.test(line)) families.push("etf");
  if (/\$50,000 reclaim\b/.test(line) || /realized price/.test(line)) {
    families.push("level");
  }
  return families;
}

function priceOf(line: string): number | null {
  const m = line.match(/\$(\d{1,3}(?:,\d{3})*)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

// Score tuple, compared lexicographically in the judge's criterion order:
// [exact price, single catalyst, catalyst specificity, clear direction,
//  conviction, brevity (negative length so shorter wins ties)].
function score(line: string): number[] {
  const price = priceOf(line);
  const exactPrice = price !== null ? 1 : 0;

  const families = catalystFamilies(line);
  const singleCatalyst = families.length === 1 ? 1 : 0;

  // Specificity: a dated scheduled event (+1) and a hard figure (+1).
  let specificity = 0;
  if (/Thursday's/.test(line) && /\bCPI\b/.test(line)) specificity += 1;
  if (/3\.7%/.test(line)) specificity += 1;
  if (/two more 2027 hikes/.test(line)) specificity += 1;
  if (/\$632M/.test(line)) specificity += 1;
  if (/\$51,570/.test(line)) specificity += 1;

  const direction =
    price !== null && Math.abs(price - REFERENCE_LEVEL) >= MIN_DIRECTION_MOVE
      ? 1
      : 0;

  const lower = line.toLowerCase();
  const conviction = HEDGE_WORDS.some((w) => lower.includes(w)) ? 0 : 1;

  return [exactPrice, singleCatalyst, specificity, direction, conviction, -line.length];
}

function compare(a: number[], b: number[]): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

// Bank of original candidate lines, written in-session from the research
// above. All are one sentence, open with the call, and name a catalyst.
const CANDIDATES: string[] = [
  "BTC closes tomorrow at $51,250 as Thursday's soft November CPI print cools the Fed's two-more-hikes path and ETF buyers keep stacking.",
  "BTC closes tomorrow at $51,500 as Thursday's November CPI print lands soft and the $632M two-day ETF inflow streak stretches to a third day.",
  "BTC closes tomorrow at $52,000 as Thursday's CPI print comes in soft and spot ETF inflows push past $1 billion for the week.",
  "BTC closes tomorrow at $49,800 as a hot November CPI print revives the Fed's two-more-hikes threat and the $50,000 reclaim fails.",
  "BTC closes tomorrow at $50,750 as Thursday's November CPI print confirms disinflation and spot ETF inflows run a third straight day.",
  "BTC closes tomorrow at $51,100 as buyers defend the $50,000 reclaim after Thursday's CPI print and ETF inflows extend their streak.",
  "BTC closes tomorrow at $51,750 as Thursday's soft CPI print kills the two-more-hikes scare and BTC reclaims its $51,570 realized price.",
  "BTC closes tomorrow at $48,900 as Thursday's hot CPI print reprices two more Fed hikes and ETF buyers step back from $50,000.",
  "BTC closes tomorrow at $51,250 as Thursday's soft November CPI print forces the market to price out the Fed's two more 2027 hikes.",
  "BTC closes tomorrow at $51,500 as Thursday's November CPI print comes in below 3.7% and the Fed's hawkish dot plot gets repriced.",
  "BTC closes tomorrow at $49,500 as Thursday's hot November CPI print locks in the Fed's two more 2027 hikes and risk sells off.",
  "BTC closes tomorrow at $51,000 as Thursday's November CPI print lands in line at 3.7% and the $50,000 reclaim holds into the close.",
];

function pickWinner(): { line: string; scores: number[] } {
  // Every candidate must be gate-legal on its own: a candidate over the cap
  // must never be able to win and then throw at the gate check below.
  for (const line of CANDIDATES) {
    if (line.trim().length < 1 || line.length > MAX_CHARS) {
      throw new Error(
        `candidate is ${line.length} chars (cap ${MAX_CHARS}): ${line}`,
      );
    }
  }
  let best: { line: string; scores: number[] } | null = null;
  for (const line of CANDIDATES) {
    const s = score(line);
    if (best === null || compare(s, best.scores) > 0) {
      best = { line, scores: s };
    }
  }
  return best!;
}

const winner = pickWinner();

// Gate: the entry must be one sentence of 1-160 characters, not blank.
if (winner.line.length < 1 || winner.line.length > MAX_CHARS) {
  throw new Error(`winner is ${winner.line.length} chars, cap is ${MAX_CHARS}`);
}
if (/\s\.\s|\.\s[A-Z]/.test(winner.line.slice(0, -1))) {
  throw new Error("winner must be a single sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner.line + "\n", "utf8");

console.log(`winner (${winner.line.length} chars): ${winner.line}`);
console.log(`scores: [${winner.scores.join(", ")}]`);
console.log("candidates, best first:");
for (const line of [...CANDIDATES].sort(
  (a, b) => compare(score(b), score(a)),
)) {
  console.log(`  [${score(line).join(", ")}] (${line.length}c) ${line}`);
}
