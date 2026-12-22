# Forex Risk Calculators

Open-source formulas for **pip value**, **position size**, **margin**, and **profit/loss**. Built for education and for checking a spreadsheet before you trade.

Browser versions: [forextradelab.com/tools](https://forextradelab.com/tools/)

## What is included

| Calculator | Formula used here |
| :--- | :--- |
| Pip size | 0.0001 for most pairs, 0.01 for JPY pairs |
| Pip value (USD account) | Quote USD: `pip × units`. Base USD: `(pip × units) / price` |
| Position size | `(balance × risk%) / (stop pips × pip value per unit)` |
| Margin | USD notional / leverage |
| Profit/loss | Price change × units, converted for USD-base pairs |

This first release prices **USD-quoted and USD-based majors**. Crosses such as EUR/GBP need a conversion rate and are left out on purpose.

## Run

```bash
python python/calculators.py
node examples/demo.js
```

Example: EUR/USD, 1.00 lot, pip value $10. A $10,000 account risking 1% with a 20-pip stop sizes to 50,000 units.

## Matching browser tools

- [Lot size calculator](https://forextradelab.com/tools/lot-calculator/)
- [Pip value calculator](https://forextradelab.com/tools/pip-value-calculator/)
- [Margin calculator](https://forextradelab.com/tools/margin-calculator/)
- [Profit/loss calculator](https://forextradelab.com/tools/profit-loss-calculator/)
- [Swap calculator](https://forextradelab.com/tools/swap-calculator/)
- [News risk calculator](https://forextradelab.com/tools/news-risk-calculator/)

Session timing still matters for fills. Use [fxopenhours.com](https://fxopenhours.com/) for the live forex clock.

## Disclaimer

Educational formulas only. Brokers use contract sizes, conversions, and margin rules that can differ. Not investment advice.

## License

MIT. See [LICENSE](LICENSE).
