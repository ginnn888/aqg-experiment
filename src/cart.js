'use strict';
// Baseline: initial version used as the starting point of the experiment.

const { roundMoney, formatBaht } = require('./format');

const FREE_SHIPPING_MINIMUM = 1000;
const SHIPPING_FEE = 50;

function validateItems(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }
  for (const item of items) {
    if (typeof item.price !== 'number' || item.price < 0) {
      throw new RangeError('price must be a non-negative number');
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new RangeError('quantity must be a positive integer');
    }
  }
}

/** Sum of price x quantity of every item. */
function subtotal(items) {
  validateItems(items);
  let sum = 0;
  for (const item of items) {
    sum += item.price * item.quantity;
  }
  return roundMoney(sum);
}

/** Reduce an amount by a percentage between 0 and 100. */
function applyDiscount(amount, percent) {
  if (typeof percent !== 'number' || percent < 0 || percent > 100) {
    throw new RangeError('percent must be between 0 and 100');
  }
  return roundMoney(amount - (amount * percent) / 100);
}

/** Shipping is free when the amount is at least 1,000 baht, otherwise 50 baht. */
function shippingFee(amount) {
  return amount >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_FEE;
}

/** Final amount the customer pays. */
function total(items, discountPercent = 0) {
  const discounted = applyDiscount(subtotal(items), discountPercent);
  return roundMoney(discounted + shippingFee(discounted));
}

/**
 * Shipping fee by delivery zone, parcel weight (kg) and membership.
 * See REQ-CART-008 for the rate table.
 */
function zoneShippingFee(zone, weight, isMember) {
  let fee;
  if (zone === 'bangkok') {
    if (weight <= 1) {
      fee = 30;
    } else if (weight <= 5) {
      fee = 50;
    } else {
      fee = 80;
    }
  } else if (zone === 'central') {
    if (weight <= 1) {
      fee = 40;
    } else if (weight <= 5) {
      fee = 70;
    } else {
      fee = 100;
    }
  } else if (zone === 'north' || zone === 'northeast') {
    if (weight <= 1) {
      fee = 50;
    } else if (weight <= 5) {
      fee = 90;
    } else {
      fee = 130;
    }
  } else if (zone === 'south') {
    if (weight <= 1) {
      fee = 60;
    } else if (weight <= 5) {
      fee = 100;
    } else {
      fee = 150;
    }
  } else {
    throw new RangeError('unknown zone');
  }
  if (isMember && fee > 50) {
    fee = fee - 20;
  } else if (isMember) {
    fee = fee - 10;
  }
  return fee;
}

/** Human readable summary, e.g. "2 items, total 1,070.00 บาท". */
function summary(items, discountPercent = 0) {
  return `${items.length} items, total ${formatBaht(total(items, discountPercent))}`;
}

module.exports = { zoneShippingFee, subtotal, applyDiscount, shippingFee, total, summary };
