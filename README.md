# SauceDemo Playwright + Cucumber Framework

A small end-to-end test framework for three SauceDemo user flows: login, adding a product to the cart, and logout.

## Architecture

- `features/` describes each flow in plain-language Gherkin.
- `step-definitions/` connects feature steps to page objects.
- `pages/` contains the UI locators and browser actions. `BasePage` provides shared navigation, click, and fill methods.
- `support/world.js` stores the browser, page, and page objects for the current scenario. `support/hooks.js` creates and closes the browser for each scenario.
- `test-data/` holds the login credentials and product name as JSON.
- `reports/` contains the generated Cucumber HTML report.

Each scenario gets a fresh browser context, so one test does not depend on another. Playwright locator actions and assertions wait for the UI automatically.

## Requirements

- Node.js 18 or newer
- npm

## Install

From this folder, install the Node dependencies and the Chromium browser used by Playwright:

```bash
npm install
npx playwright install chromium
```

## Run the tests

```bash
npm test
```

The test run creates `reports/cucumber-report.html`. Open that file in a browser to view the execution report.

The tests use SauceDemo's public demo account (`standard_user` / `secret_sauce`) and run against `https://www.saucedemo.com`.
Test
Again test
Again test
