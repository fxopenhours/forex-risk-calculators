/** Educational forex risk calculators. Not a broker pricing engine. */

export function pipSize(pair) {
  return pair.toUpperCase().includes("JPY") ? 0.01 : 0.0001;
}

export function pipValueUsd({ pair, price, units, accountCurrency = "USD" }) {
  if (accountCurrency !== "USD") {
    throw new Error("This educational build prices pip value in USD only.");
  }
  const pip = pipSize(pair);
  const symbol = pair.toUpperCase().replace("/", "");
  if (symbol.endsWith("USD")) return pip * units;
  if (symbol.startsWith("USD")) return (pip * units) / price;
  throw new Error("Cross pairs need a conversion rate that this small toolkit does not fetch.");
}

export function positionSizeUnits({ balance, riskPercent, stopPips, pipValuePerUnit }) {
  const riskAmount = balance * (riskPercent / 100);
  if (stopPips <= 0 || pipValuePerUnit <= 0) {
    throw new Error("Stop distance and pip value must be positive.");
  }
  return riskAmount / (stopPips * pipValuePerUnit);
}

export function marginRequired({ units, price, leverage, pair }) {
  const symbol = pair.toUpperCase().replace("/", "");
  const notionalUsd = symbol.startsWith("USD") ? units : units * price;
  return notionalUsd / leverage;
}

export function profitLossUsd({ pair, units, entry, exit, side }) {
  const direction = side.toLowerCase() === "sell" ? -1 : 1;
  const delta = (exit - entry) * direction;
  const symbol = pair.toUpperCase().replace("/", "");
  if (symbol.endsWith("USD")) return delta * units;
  if (symbol.startsWith("USD")) return (delta * units) / exit;
  throw new Error("Cross pairs need a conversion rate that this small toolkit does not fetch.");
}
