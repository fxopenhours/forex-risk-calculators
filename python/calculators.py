"""Educational forex risk calculators. Not a broker pricing engine."""

from __future__ import annotations


def pip_size(pair: str) -> float:
    return 0.01 if "JPY" in pair.upper() else 0.0001


def pip_value_usd(pair: str, price: float, units: float) -> float:
    pip = pip_size(pair)
    symbol = pair.upper().replace("/", "")
    if symbol.endswith("USD"):
        return pip * units
    if symbol.startswith("USD"):
        return (pip * units) / price
    raise ValueError("Cross pairs need a conversion rate that this small toolkit does not fetch.")


def position_size_units(balance: float, risk_percent: float, stop_pips: float, pip_value_per_unit: float) -> float:
    if stop_pips <= 0 or pip_value_per_unit <= 0:
        raise ValueError("Stop distance and pip value must be positive.")
    risk_amount = balance * (risk_percent / 100)
    return risk_amount / (stop_pips * pip_value_per_unit)


def margin_required(units: float, price: float, leverage: float, pair: str) -> float:
    symbol = pair.upper().replace("/", "")
    notional_usd = units if symbol.startswith("USD") else units * price
    return notional_usd / leverage


def profit_loss_usd(pair: str, units: float, entry: float, exit: float, side: str) -> float:
    direction = -1 if side.lower() == "sell" else 1
    delta = (exit - entry) * direction
    symbol = pair.upper().replace("/", "")
    if symbol.endswith("USD"):
        return delta * units
    if symbol.startswith("USD"):
        return (delta * units) / exit
    raise ValueError("Cross pairs need a conversion rate that this small toolkit does not fetch.")


if __name__ == "__main__":
    pair = "EUR/USD"
    price = 1.0850
    units = 100_000
    pip_value = pip_value_usd(pair, price, units)
    size = position_size_units(10_000, 1, 20, pip_value / units)
    print(f"{pair} pip value for 1.00 lot: ${pip_value:.2f}")
    print(f"1% risk, 20 pip stop, $10,000 balance: {size:,.0f} units")
    print(f"Margin at 1:30: ${margin_required(units, price, 30, pair):,.2f}")
    print("Browser calculators: https://forextradelab.com/tools/")
