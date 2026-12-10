# src/receipt.js

- REQ-RCP-001 `receiptLine(name, price, quantity)` returns `"<name> x<quantity> = <formatBaht(price × quantity)>"`, e.g. `receiptLine('Coffee', 60, 2)` is `"Coffee x2 = 120.00 บาท"`.
