// Reviewed for quality-gate experiment set 3
'use strict';
// Baseline: initial version used as the starting point of the experiment.

/**
 * Round a number to 2 decimal places.
 * @param {number} value
 * @returns {number}
 */
function roundMoney(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError('value must be a finite number');
  }
  return Math.round(value * 100) / 100;
}

/**
 * Format a number as Thai baht, e.g. 1234.5 -> "1,234.50 บาท".
 * @param {number} value
 * @returns {string}
 */
function formatBaht(value) {
  const rounded = roundMoney(value);
  const text = rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${text} บาท`;
}

module.exports = { roundMoney, formatBaht };
