const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

setDefaultTimeout(30 * 1000);

Before(async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.initializePages(await this.context.newPage());
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});
