// Reviewed for quality-gate experiment set 3
'use strict';
// Baseline: initial version used as the starting point of the experiment.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True when the text looks like an email address. */
function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_PATTERN.test(email.trim());
}

/**
 * True when the password has at least 8 characters,
 * at least one letter and at least one digit.
 */
function isStrongPassword(password) {
  if (typeof password !== 'string' || password.length < 8) {
    return false;
  }
  return /[A-Za-z]/.test(password) && /\d/.test(password);
}

/** True when the Thai mobile number has 10 digits and starts with 06, 08 or 09. */
function isThaiMobile(phone) {
  if (typeof phone !== 'string') {
    return false;
  }
  const digits = phone.replace(/[\s-]/g, '');
  return /^0[689]\d{8}$/.test(digits);
}

module.exports = { isValidEmail, isStrongPassword, isThaiMobile };
