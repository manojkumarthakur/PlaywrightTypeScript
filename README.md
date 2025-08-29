# Playwright using TypeScript

How to run
git clone git@github.com:manojkumarthakur/PlaywrightTypeScript.git

Change to parent folder
npm install

Run tests
npx playwright test
npx playwright test example


Install
npm init playwright@latest

Inside that directory, you can run several commands:

  npx playwright test
    Runs the end-to-end tests.

  npx playwright test --ui
    Starts the interactive UI mode.

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    npx playwright test

And check out the following files:
  - ./uitest/example.spec.ts - Example end-to-end test
  - ./tests-examples/demo-todo-app.spec.ts - Demo Todo App end-to-end tests
  - ./playwright.config.ts - Playwright Test configuration

Visit https://playwright.dev/docs/intro for more information.


run the script part of package.json
npm run script-name

npx playwright show-report


TODO:

https://allurereport.org/docs/playwright/
