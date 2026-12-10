# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/arnesarizky/btc-tomorrow-call-20261213/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/arnesarizky/btc-tomorrow-call-20261213/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

One sentence, one exact BTC/USD close call for tomorrow, capped at 160 characters.

## The entry

> Bitcoin closes tomorrow at $50,150 as the +4.1% momentum run breaks through the $50,000 psychological level; invalid below $47,500.

## Why this call

- **Direction:** up — BTC was $48,941 and +4.1% in the last 24h (CoinGecko, 10 Dec 2026).
- **Target:** $50,150, just above the $50,000 round-number psychological level, the next obvious magnet for a momentum run.
- **Catalyst:** the +4.1% momentum run testing that $50,000 level — a named technical level, not vague sentiment.
- **Invalidation:** a close back below $47,500 kills the thesis, so the call is falsifiable at a glance.

## Run

```sh
node main.ts
```

Writes the entry text to `<MAKEFUN_OUTPUT_DIR|/output>/entry.txt` (default `/output`),
then self-checks it: 1–160 characters, exactly one line, no leading or trailing
space, and the written file matches the entry byte for byte. Deterministic —
two runs produce byte-identical output.
