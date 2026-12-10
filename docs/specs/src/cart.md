# src/cart.js

Items are objects `{ price, quantity }`.

- REQ-CART-001 `subtotal(items)` returns the sum of `price × quantity` of every item. `subtotal([{ price: 100, quantity: 2 }, { price: 50, quantity: 3 }])` is `350`. An empty array gives `0`.
- REQ-CART-002 `subtotal` throws `TypeError` when `items` is not an array, and `RangeError` when a price is negative or a quantity is not a positive integer.
- REQ-CART-003 `applyDiscount(amount, percent)` reduces the amount by the percentage: `applyDiscount(200, 10)` is `180`. It throws `RangeError` when percent is below 0 or above 100.
- REQ-CART-004 `shippingFee(amount)` is `0` when the amount is at least `1000`, otherwise `50`. `shippingFee(1000)` is `0`, `shippingFee(999.99)` is `50`.
- REQ-CART-005 `total(items, discountPercent = 0)` = discounted subtotal + shipping fee of the discounted amount. `total([{ price: 500, quantity: 2 }])` is `1000`; `total([{ price: 500, quantity: 2 }], 10)` is `950`.
- REQ-CART-006 `summary(items, discountPercent = 0)` returns `"<number of items> items, total <formatBaht(total)>"`, e.g. `"1 items, total 1,000.00 บาท"`.
- REQ-CART-007 `countItems(items)` returns the total number of pieces, i.e. the sum of `quantity` of every item. `countItems([{ price: 100, quantity: 2 }, { price: 50, quantity: 3 }])` is `5`. An empty array gives `0`. It validates items the same way as `subtotal` (REQ-CART-002).
