// Reusable methods shared by every page class
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async navigate(path = '/') {
    await this.page.goto(path);
  }

  async click(locator) {
    await locator.click();
  }

  async fill(locator, text) {
    await locator.fill(text);
  }

  async getText(locator) {
    return (await locator.textContent())?.trim();
  }

  async isVisible(locator) {
    return locator.isVisible();
  }

  async getTitle() {
    return this.page.title();
  }
}

module.exports = BasePage;
