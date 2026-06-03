# Playwright Fundamentals

A comprehensive learning project for **Playwright**, a modern end-to-end testing framework for web applications. This repository contains fundamental test examples and best practices.

## 📋 What is Playwright?

Playwright is a Node.js library created by Microsoft that provides a high-level API to control Chromium, Firefox, and WebKit over the DevTools Protocol. It enables automated browser testing with support for multiple browsers and devices.

### Key Features:
- 🚀 **Fast & Reliable**: Tests run in parallel with optimized performance
- 🌐 **Cross-browser Support**: Test on Chromium, Firefox, and WebKit
- 🎯 **Multiple Contexts**: Isolate tests with browser contexts
- 📊 **Built-in HTML Reports**: View detailed test results with screenshots and traces
- 🔍 **Debugging Tools**: Inspector and trace viewer for troubleshooting

## 📁 Project Structure

```
.
├── tests/
│   ├── 01_Basics/              # Fundamental test examples
│   │   ├── PW001.spec.ts       # Basic page navigation and assertions
│   │   └── PW002_Test_Annoations.spec.ts  # Test annotations and modifiers
│   └── example.spec.ts         # Sample test
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/kireet28/Playwright-Fundamentals.git
   cd Playwright-Fundamentals
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers** (if needed)
   ```bash
   npx playwright install
   ```

## 🧪 Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/01_Basics/PW001.spec.ts
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests with debug mode
```bash
npx playwright test --debug
```

### Run tests and view HTML report
```bash
npx playwright test
npx playwright show-report
```

### Generate Allure report
```bash
npx playwright test
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

### Serve Allure report directly
```bash
npx allure serve allure-results
```

## 📚 Test Examples

### Basic Test (PW001)
Demonstrates basic page navigation and title assertion:
```typescript
test("verify the title of the page app.vwo.com", async ({page}) => {
    await page.goto("https://app.vwo.com/");
    await expect(page).toHaveTitle("Login - VWO");
});
```

### Test Annotations (PW002)
Demonstrates various test annotations:
- `test.skip()` - Skip a test
- `test.only()` - Run only this test
- `test.fail()` - Mark test as expected to fail
- `test.slow()` - Extend timeout for slow tests
- Conditional skip based on browser name

## ⚙️ Configuration

The `playwright.config.ts` file contains:
- **Test directory**: `./tests`
- **Parallel execution**: Enabled by default
- **Retries**: Only on CI environment
- **Reporter**: HTML and Allure reporters with screenshots and traces
- **Trace**: Collected on first retry for debugging

## 🎓 Learning Topics

This project covers:
1. **Basics** - Navigation, assertions, and page interactions
2. **Test Annotations** - test.skip, test.only, test.fail, test.slow
3. **Selectors & Locators** - Finding elements on the page
4. **Assertions** - Validating expected behavior
5. **Debugging** - Using trace viewer and inspector

## 📝 Best Practices

- ✅ Use specific locators (not just CSS selectors)
- ✅ Wait for elements explicitly
- ✅ Use `page.waitForLoadState()` for navigation
- ✅ Organize tests in logical directories
- ✅ Use meaningful test names
- ✅ Clean up resources in `tearDown`
- ✅ Use fixtures for common setup

## 🔗 Useful Resources

- [Playwright Documentation](https://playwright.dev/)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

## 📦 Dependencies

- `@playwright/test@^1.60.0` - Playwright testing framework
- `@types/node@^25.6.0` - TypeScript types for Node.js
- `allure-playwright@^3.9.0` - Allure reporter integration for Playwright
- `allure-commandline@^2.41.0` - CLI tools for generating and viewing Allure reports

## 👤 Author

[kireet28](https://github.com/kireet28)

## 📄 License

ISC

## 🤝 Contributing

Feel free to fork this repository and submit pull requests with improvements, additional test examples, or better documentation!

---

**Happy Testing!** 🎭
