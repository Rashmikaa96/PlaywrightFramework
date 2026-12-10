const BasePage = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
  }

  async getTitleText() {
    return this.getText(this.pageTitle);
  }

  async getItemCount() {
    return this.inventoryItems.count();
  }
}

module.exports = InventoryPage;
