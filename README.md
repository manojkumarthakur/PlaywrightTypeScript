# 🎭 Playwright TypeScript Test Suite

A comprehensive end-to-end testing framework built with Playwright and TypeScript for robust web application testing.

---

## 🚀 Quick Start

### Clone the Repository

```bash
git clone git@github.com:manojkumarthakur/PlaywrightTypeScript.git
cd PlaywrightTypeScript
```

### Install Dependencies

```bash
npm install
```

### Install/Update Playwright Browsers

```bash
npx playwright install
```

---

## 🎯 Running Tests

### Execute All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test example
```

### Interactive UI Mode
```bash
npx playwright test --ui
```

### Browser-Specific Testing
```bash
npx playwright test --project=chromium
```

### Debug Mode
```bash
npx playwright test --debug
```

### View Test Reports
```bash
npx playwright show-report
```

### Run Custom Scripts
```bash
npm run script-name
```

---

## 🧪 Test Generation (Codegen)
Generate Playwright tests automatically by recording browser actions:
```bash
npx playwright codegen
```

---
## 🛠️ Initial Setup (New Projects)

To create a new Playwright project from scratch:

```bash
npm init playwright@latest
```

---

## 📂 Project Structure

```
And check out the following files:
  - ./uitest/example.spec.ts - Example end-to-end test
  - ./tests-examples/demo-todo-app.spec.ts - Demo Todo App end-to-end tests
  - ./playwright.config.ts - Playwright Test configuration


```

---

## 🧰 Useful Commands

| Command | Description |
|---------|-------------|
| `npx playwright test` | Run all end-to-end tests |
| `npx playwright test --ui` | Launch interactive UI mode |
| `npx playwright test --project=chromium` | Test on Desktop Chrome only |
| `npx playwright test example` | Run specific test file |
| `npx playwright test --debug` | Debug mode with step-through |
| `npx playwright codegen` | Auto-generate tests with Codegen |
| `npx playwright show-report` | View HTML test report |

---

## 📚 Documentation

Visit the official [Playwright Documentation](https://playwright.dev/docs/intro) for comprehensive guides and API references.

---

## 📋 TODO

- [ ] Integrate [Allure Report](https://allurereport.org/docs/playwright/) for enhanced test reporting

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Testing! 🎭✨**