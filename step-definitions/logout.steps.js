const { When, Then } = require('@cucumber/cucumber');

When('I log out', async function () {
  await this.productsPage.logOut();
});

Then('I should be redirected to the login page', async function () {
  await this.loginPage.assertLoginPageDisplayed();
});
