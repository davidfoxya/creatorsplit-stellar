# DoraHacks BUIDL draft — Stellar Hacks: Full Orbit

Deadline: 2027-01-01 17:00 UTC (2027-01-02 01:00 Beijing)

## Project name
CreatorSplit

## Tagline
One tip. Every contributor paid — atomically, on Stellar.

## Description
A fan tips a video. Three people made it: the creator, the editor and the
translator. Today that money lands in one account and everyone else waits for
a manual payout run — or never sees it.

CreatorSplit sends ONE Stellar transaction that splits the tip across the
whole team (demo: 60% creator / 25% editor / 15% translator). Multi-operation
transactions are atomic: either everyone is paid, or nobody is. Every split
is verifiable on-chain by anyone, forever — no spreadsheet, no "trust me".

Live testnet proof: 10 XLM split to three accounts in a single transaction,
ledger 6524339.
Tx: d7def48c9e3fb6d8da9581da16127dd5e1fbe99b114673e871580994e134e231
Explorer: https://stellar.expert/explorer/testnet/tx/d7def48c9e3fb6d8da9581da16127dd5e1fbe99b114673e871580994e134e231

## What runs today
- Exact split math in stroops (basis-point shares, remainder handling,
  4 unit tests passing)
- `npm run demo` creates ephemeral testnet accounts, funds them via
  Friendbot, submits a real split transaction and writes proof.json
- Zero-dependency demo page: adjust the tip, see the split, inspect the proof

## Who it is for
Indie creators and small teams splitting revenue by hand today: video
channels with editors/translators, podcast crews, open-source maintainers
sharing donations. Stellar's ~5s finality and fraction-of-a-cent fees make
per-tip splits practical where card payouts and monthly thresholds are not.

## Honest limitations / roadmap
Demo is XLM on testnet with fixed shares. Next: USDC + Freighter wallet
connect, shareable tip links/QR per video, Soroban escrow for milestone
release, and an x402 endpoint so AI agents can tip creators programmatically.

## Links (fill after GitHub push)
- Repo: https://github.com/davidfoxya/creatorsplit-stellar
- Demo: (GitHub Pages or local serve instructions in README)
- Video: optional per official rules
