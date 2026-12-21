const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class CartPage extends BasePage {
  async assertProductInCart(productName) {
    const product = this.page.locator('.cart_item').filter({ hasText: productName });
    await expect(product).toBeVisible();
  }
}

module.exports = CartPage;
