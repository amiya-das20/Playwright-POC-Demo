const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

const SAUCEDEMO_URL = 'https://www.saucedemo.com';

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.navigate(SAUCEDEMO_URL);
  }

  async logIn(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async assertLoginPageDisplayed() {
    await expect(this.page).toHaveURL(/saucedemo\.com\/(?:\?.*)?$/);
    await expect(this.usernameInput).toBeVisible();
  }
}

module.exports = LoginPage;
