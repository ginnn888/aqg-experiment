# src/format.js

- REQ-FMT-001 `roundMoney(value)` rounds to 2 decimal places: `roundMoney(10.005)` is close to `10.01`, `roundMoney(3)` is `3`.
- REQ-FMT-002 `roundMoney` throws `TypeError` when the value is not a finite number (string, `NaN`, `Infinity`).
- REQ-FMT-003 `formatBaht(value)` returns the value with thousands separators, exactly 2 decimals and the suffix ` บาท`: `formatBaht(1234.5)` is `"1,234.50 บาท"`, `formatBaht(0)` is `"0.00 บาท"`.
