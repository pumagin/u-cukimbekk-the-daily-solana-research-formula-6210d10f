# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/pumagin/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/pumagin/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting.

## How it works

Run `main.ts` with Node 22+ — it writes the formula to `out/entry.txt`:

```sh
node main.ts
```

The formula is a single ordered daily loop: pull prices, on-chain activity, sentiment and TVL from named sources (CoinGecko, Birdeye, Helius RPC, Santiment, LunarCrush, DefiLlama), score signals against real thresholds (24h price ±5%, volume z-score > 2, TVL ±10%), summarise the top movers with GPT-4o-mini, and alert via Telegram — critical signals instantly, everything else in a daily 08:00 UTC digest — with 24-hour deduplication per (token, signal) and a cap of 3 alerts per token per day. Failures are handled explicitly: retries with backoff, cached keys for rate limits, and loud failure via PagerDuty.

## Entry

The generated `out/entry.txt` is the competition entry: a compact, production-ready daily Solana research formula (under 600 characters).

---

Referral code: `z9221bm1`
