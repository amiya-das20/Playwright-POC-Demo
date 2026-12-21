const { Given, When, Then } = require('@cucumber/cucumber');
const users = require('../test-data/users.json');

Given('I open the SauceDemo login page', async function () {
  await this.loginPage.open();
});

When('I log in with valid credentials', async function () {
  await this.loginPage.logIn(users.username, users.password);
});

Given('I am logged in to SauceDemo', async function () {
  await this.loginPage.open();
  await this.loginPage.logIn(users.username, users.password);
  await this.productsPage.assertProductsPageDisplayed();
});

Then('I should see the Products page', async function () {
  await this.productsPage.assertProductsPageDisplayed();
});
