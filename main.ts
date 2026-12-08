import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT = env ? (isAbsolute(env) ? env : resolve(ROOT, env)) : join(ROOT, "out");

const ENTRY =
  "DAILY SOLANA RESEARCH FORMULA — 07:00 UTC cron (GitHub Actions). 1) PULL: CoinGecko + Birdeye prices, Helius RPC on-chain (DEX volume, new pairs, whale wallets), Santiment + LunarCrush sentiment, DefiLlama TVL. 2) SCORE: flag 24h price ±5%, volume z>2, TVL ±10%, sentiment spike; GPT-4o-mini summarises top 5 movers. 3) ALERT: Telegram bot; CRITICAL (whale >$500k, exploit) instant, digest 08:00 UTC; dedupe (token,signal) 24h cooldown, max 3/day/token; quiet days → digest only. 4) LOG: SQLite + Grafana; missing data → retry 3x backoff, fail loudly via PagerDuty; rate limits via cached keys.";

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(OUT, "entry.txt")}`);
