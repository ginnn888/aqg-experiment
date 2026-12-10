# src/validator.js

- REQ-VAL-001 `isValidEmail(email)` is `true` for `"user@example.com"` and `" user@example.com "` (surrounding spaces ignored), and `false` for `"user@"`, `"user example.com"`, `""` and non-string values.
- REQ-VAL-002 `isStrongPassword(password)` is `true` only when the password has at least 8 characters, at least one letter and at least one digit: `"abc12345"` is `true`; `"abcdefgh"`, `"12345678"`, `"ab1"` and non-string values are `false`.
- REQ-VAL-003 `isThaiMobile(phone)` is `true` for 10-digit numbers starting with `06`, `08` or `09`, ignoring spaces and dashes: `"081-234-5678"` is `true`; `"021234567"`, `"0712345678"` and non-string values are `false`.
- REQ-VAL-004 `normalizeEmail(email)` removes leading and trailing spaces and converts the text to lower case: `normalizeEmail('  Gin@Example.COM ')` is `'gin@example.com'`. It throws `TypeError` when `email` is not a string.
