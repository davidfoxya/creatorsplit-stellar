# CreatorSplit — one tip, every contributor paid

A fan tips a video. Three people made it: the creator, the editor and the
translator. Today the fan's money lands in one account and everyone else waits
for a manual payout run — or never sees it.

**CreatorSplit fixes that with one Stellar transaction.** The tip is split
60 / 25 / 15 (configurable) across the whole team in a single atomic
transaction: either everyone is paid, or nobody is. Every split is verifiable
on-chain by anyone, forever.

Built for **Stellar Hacks: Full Orbit** (work done 2026-12-30 → 31).
Testnet only; no real funds are moved by this demo.

## Live testnet proof

One real transaction on Stellar testnet split **10 XLM** to three accounts:

| Role | Share | Received |
|---|---|---|
| Creator | 60% | 6 XLM |
| Editor | 25% | 2.5 XLM |
| Translator | 15% | 1.5 XLM |

- Transaction: `d7def48c9e3fb6d8da9581da16127dd5e1fbe99b114673e871580994e134e231`
- Explorer: https://stellar.expert/explorer/testnet/tx/d7def48c9e3fb6d8da9581da16127dd5e1fbe99b114673e871580994e134e231
- Full details (addresses, ledger, balances): [`proof.json`](proof.json)

## How to run

```bash
npm install
npm test        # split-math unit tests (4 tests)
npm run demo    # creates ephemeral testnet accounts, funds them via
                # Friendbot, sends a real split transaction, writes proof.json
npm run serve   # static demo page at http://localhost:4173
```

Requirements: Node.js ≥ 18. No API keys, no wallet, no real money — the demo
generates throwaway testnet keypairs and never saves secret keys.

## How it works

- `src/split.js` — exact split math in stroops. Shares are basis points
  (62.5% = 6250), the last recipient absorbs rounding remainder, so parts
  always sum to the total — even for a 3-stroop tip split three ways.
- `scripts/demo.mjs` — builds one transaction with one payment operation per
  contributor plus a memo, signs and submits it to Horizon testnet.
- `public/index.html` — zero-dependency demo page: adjust the tip, see the
  split, and inspect the real proof transaction.

## Who it is for

Indie creators and small teams who split revenue by hand today: video
channels with editors/translators, podcast crews, open-source maintainers
sharing donations, community translators. Stellar's ~5-second finality and
fractions-of-a-cent fees make per-tip splits practical where card payouts
and monthly thresholds are not.

## Honest limitations

- Demo uses native XLM on testnet; production would add USDC (Circle issuer)
  and wallet connection (e.g. Freighter) instead of ephemeral keypairs.
- Shares are fixed in code for the demo; a production version stores the
  team split on-chain or in a signed config the fan can inspect before paying.
- No Soroban contract yet — plain multi-operation payments already give
  atomicity for this use case. A contract becomes worthwhile for escrow /
  milestone release, which is the roadmap.

## Roadmap

1. USDC support + Freighter wallet connect for fans.
2. Shareable tip links / QR codes per video with the split shown up front.
3. Soroban escrow for milestone-based splits (pay editor on delivery).
4. x402 endpoint so AI agents can tip creators programmatically.

## License

MIT
