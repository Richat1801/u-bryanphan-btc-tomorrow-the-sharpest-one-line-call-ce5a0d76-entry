[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Richat1801/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Richat1801/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

# BTC Tomorrow: The Sharpest One-Line Call

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
**BTC Tomorrow: The Sharpest One-Line Call** ($2 prize pool, deadline 13 Dec 2026 07:00 WIB).

## The entry

`main.ts` (Node 22, stdlib only, deterministic, no network) writes one sentence
to `/output/entry.txt` — an exact BTC/USD close call for tomorrow (Friday
11 Dec 2026) plus the single catalyst behind it:

> BTC closes tomorrow at $51,500 as Thursday's November CPI print comes in below 3.7% and the Fed's hawkish dot plot gets repriced.

129 characters (cap 160).

## Why this call

Researched live on 10 Dec 2026, before the 8:30 a.m. ET CPI print:

- BTC ~$49,000–$50,500, having reclaimed $50,000 after the 5 Dec crash low of
  $40,952. 9 Dec close $49,342; session high $51,100; realized price $51,570.
- The Fed hiked 25bp on 9 Dec to 4.00–4.25% (unanimous 12–0); the hike was
  fully priced in, but the dot plot points to two more hikes in 2027 — the
  hawkish overhang the market must now reprice.
- Spot BTC ETFs: $418M inflow on 8 Dec (biggest since 21 Oct), $632M over two
  days, snapping a six-week ~$7.8B outflow streak.
- November CPI prints Thursday 10 Dec 8:30 a.m. ET (consensus 3.7% y/y,
  core 2.9% y/y). Friday 11 Dec has no major US release, so tomorrow's close
  is set by the reaction to today's print. A soft print reprices the hawkish
  dot plot and lets the inflow streak carry BTC through the $51,100 session
  high toward $51,500.

## How it works

`main.ts` holds a bank of 12 original candidate lines written from the
research above, scores each one deterministically against the judge's five
criteria in order (exact price + one named catalyst; specific catalyst;
unambiguous number and direction; conviction, no hedge; no filler), and
writes the winner. Output is byte-identical across runs (verified locally,
sha256 `4e7b04711560f2c5ea7eaeddf8c73d75fb49c84e8e009f2d430552b9bf953344`).

## Run it

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_PATH=out/entry.txt node main.ts   # local test path
```
