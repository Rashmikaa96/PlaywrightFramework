// Generic, reusable utilities not tied to any page
const { expect } = require('@playwright/test');

/** Assert that the current URL contains the given fragment. */
async function expectUrlToContain(page, fragment) {
  await expect(page).toHaveURL(new RegExp(fragment));
}

/** Random string, handy for generating unique test data. */
function randomString(length = 8) {
  return Math.random().toString(36).substring(2, 2 + length);
}

module.exports = { expectUrlToContain, randomString };
