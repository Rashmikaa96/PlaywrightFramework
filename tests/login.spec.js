const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const users = require('../test-data/users.json');
const { expectUrlToContain } = require('../utils/helpers');

test.describe('Sauce Demo - Login', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.open();
  });

  test('valid user can log in successfully', async ({ page }) => {
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expectUrlToContain(page, 'inventory.html');
    expect(await inventoryPage.getTitleText()).toBe('Products');
    expect(await inventoryPage.getItemCount()).toBeGreaterThan(0);
  });

  test('invalid user sees an error message', async () => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    expect(await loginPage.getErrorText()).toContain('do not match');
  });
});
