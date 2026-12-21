const { When, Then } = require('@cucumber/cucumber');
const products = require('../test-data/products.json');

When('I add the configured product to the cart', async function () {
  await this.productsPage.addProductToCart(products.name);
  await this.productsPage.openCart();
});

Then('the configured product should appear in the cart', async function () {
  await this.cartPage.assertProductInCart(products.name);
});
