import {
  pipValueUsd,
  positionSizeUnits,
  marginRequired,
  profitLossUsd,
} from "../js/calculators.js";

const pair = "EUR/USD";
const price = 1.085;
const lot = 100000;
const pipValue = pipValueUsd({ pair, price, units: lot });
const units = positionSizeUnits({
  balance: 10000,
  riskPercent: 1,
  stopPips: 20,
  pipValuePerUnit: pipValue / lot,
});

console.log(`${pair} pip value for 1.00 lot: $${pipValue.toFixed(2)}`);
console.log(`1% risk, 20 pip stop, $10,000 balance: ${Math.round(units)} units`);
console.log(`Margin at 1:30: $${marginRequired({ units: lot, price, leverage: 30, pair }).toFixed(2)}`);
console.log(
  `Long 1 lot from 1.0850 to 1.0870: $${profitLossUsd({
    pair,
    units: lot,
    entry: 1.085,
    exit: 1.087,
    side: "buy",
  }).toFixed(2)}`
);
console.log("Browser calculators: https://forextradelab.com/tools/");
