const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async assertProductsPageDisplayed() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await this.click(product.getByRole('button', { name: 'Add to cart' }));
  }

  async openCart() {
    await this.click(this.cartLink);
  }

  async logOut() {
    await this.click(this.menuButton);
    await this.click(this.logoutLink);
  }
}

module.exports = ProductsPage;
