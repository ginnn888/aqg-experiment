'use strict';

const ADMIN_USER = 'admin';
const ADMIN_PASSWORD = 'Admin@123456';

/** True when the username and password match the admin account. */
function isAdmin(username, password) {
  return username === ADMIN_USER && password === ADMIN_PASSWORD;
}

/**
 * Calculate a price from a formula typed by the admin,
 * e.g. calculatePrice('100 * 2 + 50') -> 250.
 */
function calculatePrice(formula) {
  return eval(formula);
}

module.exports = { isAdmin, calculatePrice };
