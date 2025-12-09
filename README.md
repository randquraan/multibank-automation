
# MultiBank.io Test Automation Framework


## 🏗️ Architecture Overview

This framework follows industry best practices with:
- **Page Object Model (POM)** - Separation of test logic and page interactions
- **Data-Driven Testing** - External test data in JSON format
- **Cross-Browser Support** - Chrome, Firefox, Safari/WebKit
- **Parallel Execution** - Faster test runs
- **Rich Reporting** - HTML reports with screenshots on failure
- **CI/CD Ready** - GitHub Actions integration included

## 📁 Project Structure

```
multibank-automation/
├── src/
│   ├── pages/              # Page Object Models
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   ├── NavigationPage.ts
│   │   ├── TradingPage.ts
│   │   └── WhyMultiBankPage.ts
│   ├── tests/              # Test specifications
│   │   ├── navigation.spec.ts
│   │   ├── trading.spec.ts
│   │   └── content.spec.ts
│   ├── utils/              # Utility functions
│   │   ├── StringHelper.ts
│   │   └── TestHelpers.ts
│   └── data/               # Test data files
│       ├── navigation.json
│       ├── trading.json
│       └── content.json
├── tests-task2/            # Task 2: String Character Frequency
│   └── stringFrequency.spec.ts
├── .github/
│   └── workflows/
│       └── test.yml        # CI/CD pipeline
├── playwright.config.ts    # Playwright configuration
├── package.json
├── tsconfig.json
└── README.md
```

### Installation

```bash
# Clone the repository
git clone 
cd multibank-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests (headless mode, all browsers)
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run specific test file
npx playwright test src/tests/navigation.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run tests in parallel
npm test -- --workers=4

# Debug mode (step through tests)
npm run test:debug
```

### Viewing Reports

```bash
# Open HTML report
npm run report

# This will open an interactive report showing:
# - Test results by browser
# - Screenshots on failures
# - Video recordings (if enabled)
# - Trace viewer for debugging
```

## 🧪 Test Coverage

### 1. Navigation & Layout Tests
- ✅ Top navigation menu display
- ✅ Navigation items functionality
- ✅ Menu dropdowns (Trade, Features, About Us, Support)
- ✅ Cross-browser consistency

### 2. Trading Functionality Tests
- ✅ Spot trading section visibility
- ✅ Trading pairs display (Favorites, All categories)
- ✅ Trading pair data structure
- ✅ Market sentiment indicators

### 3. Content Validation Tests
- ✅ Marketing banners at page bottom
- ✅ Download section (App Store, Google Play links)
- ✅ "Why MultiBank" page components
- ✅ Text content accuracy

### 4. Task 2: String Character Frequency
- ✅ Character counting algorithm
- ✅ Order of first appearance
- ✅ Edge case handling

## 📊 Test Data Management

All test data is externalized in JSON files under `src/data/`:

**navigation.json**
```json
{
  "mainMenu": {
    "items": ["Dashboard", "Markets", "Trade", "Features", "About Us", "Support"]
  },
  "tradeDropdown": {
    "items": ["Spot", "Convert", "Instant Buy"]
  }
}
```

**trading.json**
```json
{
  "spotTrading": {
    "categories": ["Favorites", "All"],
    "requiredColumns": ["Pair", "Max Leverage", "Short", "Long", "Charts", "Change 24h"]
  }
}
```

**content.json**
```json
{
  "downloadSection": {
    "appStoreLink": "apps.apple.com",
    "googlePlayLink": "play.google.com"
  }
}
```

## 🎨 Design Patterns

### Page Object Model (POM)
Each page is represented by a class with:
- Locators as private properties
- Action methods (click, fill, navigate)
- Assertion helpers

```typescript
export class HomePage extends BasePage {
  private readonly spotTradingSection = this.page.locator('text=Spot');
  
  async isSpotTradingVisible(): Promise {
    return await this.spotTradingSection.isVisible();
  }
}
```

### Base Page Pattern
Common functionality shared across all pages:
- Navigation helpers
- Wait strategies
- Screenshot capture
- Error handling

## 🔧 Configuration

### Playwright Configuration
Key settings in `playwright.config.ts`:

```typescript
{
  timeout: 30000,        // Test timeout
  retries: 2,           // Retry failed tests
  workers: 4,           // Parallel execution
  reporter: 'html',     // HTML report
  use: {
    baseURL: 'https://trade.multibank.io',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  }
}
```

## 🔄 CI/CD Integration

The framework includes GitHub Actions workflow (`.github/workflows/test.yml`):

```yaml
- Runs on push/pull request
- Tests across multiple browsers
- Uploads test reports as artifacts
- Fails build on test failures
```

### Setting up CI/CD

1. Push code to GitHub
2. GitHub Actions will automatically run tests
3. View results in Actions tab
4. Download HTML reports from artifacts

## 🛠️ Maintenance & Extension

### Adding New Tests

1. **Create Page Object** (if needed):
```typescript
// src/pages/NewPage.ts
export class NewPage extends BasePage {
  async performAction() {
    // implementation
  }
}
```

2. **Create Test File**:
```typescript
// src/tests/newFeature.spec.ts
test.describe('New Feature', () => {
  test('should do something', async ({ page }) => {
    const newPage = new NewPage(page);
    await newPage.performAction();
  });
});
```

3. **Add Test Data**:
```json
// src/data/newFeature.json
{
  "expectedValue": "test"
}
```

### Updating Test Data

When UI changes occur:
1. Update corresponding JSON file in `src/data/`
2. No code changes needed in test files
3. Run tests to verify

## 🐛 Troubleshooting

### Common Issues

**Browser not found**
```bash
npx playwright install
```

**Tests timing out**
- Check network connection
- Increase timeout in `playwright.config.ts`
- Check if selectors are correct

**Flaky tests**
- Review wait strategies
- Check for dynamic content
- Enable retries in config

### Debug Tips

```bash
# Run with debug mode
PWDEBUG=1 npm test

# Show browser console
npm run test:headed

# Generate trace file
npx playwright test --trace on
npx playwright show-trace trace.zip
```


## 🎯 Task 2: String Character Frequency

Located in `tests-task2/stringFrequency.spec.ts`

### Usage
```typescript
import { countCharacterFrequency } from './stringFrequency';

const result = countCharacterFrequency('hello world');
console.log(result); // "h:1, e:1, l:3, o:2, w:1, r:1, d:1"
```

### Features
- Maintains order of first appearance
- Case-sensitive by default
- Handles whitespace
- Edge case handling (empty strings, special characters)

1. **Browser Support**: Chrome, Firefox, Safari (latest versions)
2. **Network**: Stable internet connection required
3. **Test Environment**: Tests run against production URL
4. **Dynamic Content**: Market data changes frequently (not validated for exact values)

## 🤝 Contributing

1. Create feature branch
2. Add tests for new features
3. Ensure all tests pass: `npm test`
4. Update documentation
5. Submit pull request



## 👥 Author

Rand AlQuran
# multibank-automation
