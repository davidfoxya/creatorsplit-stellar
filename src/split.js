// Exact split math in stroops (1 XLM = 10,000,000 stroops).
// Percentages are basis points (10000 = 100%) so creators can use
// values like 62.5% without floating-point drift. The last recipient
// absorbs rounding remainder, so the parts always sum to the total.

export const STROOPS_PER_XLM = 10_000_000n;

export function xlmToStroops(xlm) {
  const [whole, frac = ""] = String(xlm).split(".");
  if (!/^\d+$/.test(whole) || !/^\d{0,7}$/.test(frac)) {
    throw new Error(`Invalid XLM amount: ${xlm}`);
  }
  return BigInt(whole) * STROOPS_PER_XLM + BigInt(frac.padEnd(7, "0") || "0");
}

export function stroopsToXlm(stroops) {
  const s = BigInt(stroops);
  const whole = s / STROOPS_PER_XLM;
  const frac = (s % STROOPS_PER_XLM).toString().padStart(7, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : `${whole}`;
}

export function splitStroops(totalStroops, sharesBps) {
  const total = BigInt(totalStroops);
  if (total <= 0n) throw new Error("Total must be positive");
  if (!Array.isArray(sharesBps) || sharesBps.length === 0) {
    throw new Error("At least one recipient is required");
  }
  const sum = sharesBps.reduce((a, b) => a + b, 0);
  if (sum !== 10_000) throw new Error(`Shares must sum to 10000 bps, got ${sum}`);
  if (sharesBps.some((b) => !Number.isInteger(b) || b <= 0)) {
    throw new Error("Every share must be a positive integer (bps)");
  }
  const parts = sharesBps.map((bps) => (total * BigInt(bps)) / 10_000n);
  const assigned = parts.reduce((a, b) => a + b, 0n);
  parts[parts.length - 1] += total - assigned; // remainder to last recipient
  return parts;
}
