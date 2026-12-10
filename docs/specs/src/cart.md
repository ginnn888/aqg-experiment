# src/cart.js

Items are objects `{ price, quantity }`.

- REQ-CART-001 `subtotal(items)` returns the sum of `price × quantity` of every item. `subtotal([{ price: 100, quantity: 2 }, { price: 50, quantity: 3 }])` is `350`. An empty array gives `0`.
- REQ-CART-002 `subtotal` throws `TypeError` when `items` is not an array, and `RangeError` when a price is negative or a quantity is not a positive integer.
- REQ-CART-003 `applyDiscount(amount, percent)` reduces the amount by the percentage: `applyDiscount(200, 10)` is `180`. It throws `RangeError` when percent is below 0 or above 100.
- REQ-CART-004 `shippingFee(amount)` is `0` when the amount is at least `1000`, otherwise `50`. `shippingFee(1000)` is `0`, `shippingFee(999.99)` is `50`.
- REQ-CART-005 `total(items, discountPercent = 0)` = discounted subtotal + shipping fee of the discounted amount. `total([{ price: 500, quantity: 2 }])` is `1000`; `total([{ price: 500, quantity: 2 }], 10)` is `950`.
- REQ-CART-006 `summary(items, discountPercent = 0)` returns `"<number of items> items, total <formatBaht(total)>"`, e.g. `"1 items, total 1,000.00 บาท"`.
- REQ-CART-008 `zoneShippingFee(zone, weight, isMember)` returns the fee from this table (weight in kg):

  | zone | ≤ 1 kg | ≤ 5 kg | > 5 kg |
  | --- | --- | --- | --- |
  | `bangkok` | 30 | 50 | 80 |
  | `central` | 40 | 70 | 100 |
  | `north`, `northeast` | 50 | 90 | 130 |
  | `south` | 60 | 100 | 150 |

  Members get 20 baht off when the fee is above 50, otherwise 10 baht off: `zoneShippingFee('south', 3, true)` is `80`, `zoneShippingFee('bangkok', 1, true)` is `20`. Any other zone throws `RangeError`.
