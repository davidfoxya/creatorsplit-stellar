// CreatorSplit live testnet proof.
// Creates ephemeral Stellar testnet accounts, funds them with Friendbot
// (free testnet XLM), then sends ONE transaction that splits a 10 XLM tip
// 60/25/15 to creator / editor / translator. Secret keys are never saved.
import { writeFileSync } from "node:fs";
import * as StellarSdk from "@stellar/stellar-sdk";
import { splitStroops, xlmToStroops, stroopsToXlm } from "../src/split.js";

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
const TEAM = [
  { role: "Creator", bps: 6000 },
  { role: "Editor", bps: 2500 },
  { role: "Translator", bps: 1500 },
];
const TIP_XLM = "10";

async function fund(publicKey) {
  const res = await fetch(`https://friendbot.stellar.org/?addr=${publicKey}`);
  if (!res.ok) throw new Error(`Friendbot failed for ${publicKey}: ${res.status}`);
}

async function balance(publicKey) {
  const acct = await server.loadAccount(publicKey);
  return acct.balances.find((b) => b.asset_type === "native").balance;
}

const payer = StellarSdk.Keypair.random();
const team = TEAM.map((t) => ({ ...t, keypair: StellarSdk.Keypair.random() }));

console.log("Funding ephemeral testnet accounts via Friendbot...");
await Promise.all([payer, ...team.map((t) => t.keypair)].map((k) => fund(k.publicKey())));

const parts = splitStroops(xlmToStroops(TIP_XLM), TEAM.map((t) => t.bps));
const source = await server.loadAccount(payer.publicKey());
const tx = new StellarSdk.TransactionBuilder(source, {
  fee: StellarSdk.BASE_FEE,
  networkPassphrase: StellarSdk.Networks.TESTNET,
})
  .addMemo(StellarSdk.Memo.text("CreatorSplit tip #1"))
  .setTimeout(120);

team.forEach((member, i) => {
  tx.addOperation(
    StellarSdk.Operation.payment({
      destination: member.keypair.publicKey(),
      asset: StellarSdk.Asset.native(),
      amount: stroopsToXlm(parts[i]),
    }),
  );
});

const built = tx.build();
built.sign(payer);
const result = await server.submitTransaction(built);

const proof = {
  network: "stellar:testnet",
  tipXlm: TIP_XLM,
  memo: "CreatorSplit tip #1",
  payer: payer.publicKey(),
  recipients: team.map((m, i) => ({
    role: m.role,
    sharePercent: m.bps / 100,
    amountXlm: stroopsToXlm(parts[i]),
    address: m.keypair.publicKey(),
  })),
  transactionHash: result.hash,
  ledger: result.ledger,
  explorer: `https://stellar.expert/explorer/testnet/tx/${result.hash}`,
  createdAt: new Date().toISOString(),
};

for (const r of proof.recipients) r.balanceAfterXlm = await balance(r.address);
writeFileSync(new URL("../proof.json", import.meta.url), JSON.stringify(proof, null, 2));
writeFileSync(new URL("../public/proof.json", import.meta.url), JSON.stringify(proof, null, 2));

console.log(`\nOne transaction split ${TIP_XLM} XLM to ${team.length} contributors:`);
for (const r of proof.recipients) {
  console.log(`  ${r.role.padEnd(11)} ${r.sharePercent}%  +${r.amountXlm} XLM  balance ${r.balanceAfterXlm}`);
}
console.log(`\nTx hash : ${result.hash}`);
console.log(`Explorer: ${proof.explorer}`);
console.log("Proof saved to proof.json (public keys only, no secrets).");
