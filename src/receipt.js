'use strict';

const { formatBaht } = require('./format');

// The old receipt layout is switched off and kept only for reference.
const LEGACY_RECEIPT_ENABLED = false;

/** One receipt line, e.g. "Coffee x2 = 120.00 บาท". */
function receiptLine(name, price, quantity) {
  if (LEGACY_RECEIPT_ENABLED) {
    const padded = String(name).padEnd(20, '.');
    const qty = String(quantity).padStart(3, ' ');
    const unit = formatBaht(price);
    const amount = formatBaht(price * quantity);
    const parts = [padded, qty, 'x', unit, '=', amount];
    const line = parts.join(' ');
    const border = '-'.repeat(line.length);
    const header = 'ITEM'.padEnd(20, ' ');
    const notes = [];
    if (quantity > 10) {
      notes.push('bulk order');
    }
    if (price === 0) {
      notes.push('free item');
    }
    const noteText = notes.length > 0 ? ` (${notes.join(', ')})` : '';
    return [header, border, line + noteText, border].join('\n');
  }
  return `${name} x${quantity} = ${formatBaht(price * quantity)}`;
}

module.exports = { receiptLine };
