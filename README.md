# Playwright with TypeScript

Small Playwright examples using Playwright Test and the Playwright browser API.

## Setup

From the project directory, install dependencies and Chromium:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

In PowerShell, use `npm.cmd` and `npx.cmd` if the corresponding `.ps1` wrappers are blocked by the execution policy.

## Login page

Open `public/index.html` in a browser to view the standalone login page.

Deploy the static page to Vercel with:

```powershell
npx.cmd vercel public --prod
```

## Playwright Test specs

Run all discovered specs:

```powershell
npx.cmd playwright test
```

Run a specific spec (use forward slashes in the path filter):

```powershell
npx.cmd playwright test "tests/05_Locator_Commands/10_TC_Navigation.spec.ts"
```

### Test reports

The Playwright config runs the list, Allure, and custom reporters. Each run saves
Allure results in `allure-results/` and creates a standalone `custom-report.html`
at the project root. The custom report includes each test's status, duration,
screenshots, and videos; the media files are stored in `test-results/`.

Run a spec to generate the reports, then serve the Allure report:

```powershell
npx.cmd playwright test "tests/06_Locators/14_PW_Locators_CURA.spec.ts"
npx.cmd allure serve allure-results
```

Open `custom-report.html` in a browser to view the standalone report.

Run the Wingify free-trial validation test in headed mode:

```powershell
npx.cmd playwright test "tests/Tasks/wingyfy_free_trail.spec.ts" --headed
```

The test checks the invalid-email message after submitting the form and keeps the browser open for 10 seconds so the message can be observed.

Run the CURA Healthcare Service test in headed mode:

```powershell
npx.cmd playwright test -g "CURA Healthcare Service" --headed
```

Run the Student Login test in headed mode. Set the practice account credentials in the current PowerShell session first; they are read from environment variables and are not stored in the test:

```powershell
$env:STUDENT_LOGIN_EMAIL = "your-practice-account-email"
$env:STUDENT_LOGIN_PASSWORD = "your-practice-account-password"
npx.cmd playwright test -g "Student Login Test" --headed
```

Task examples are under `tests/Tasks/`.

The specs are organized by topic:

- `tests/01_Playwright_Basic/` — page title and basic navigation
- `tests/02_Test_Annotations/` — test annotations and `test.describe`
- `tests/03_Playwright_Codegen/` — generated cart login flow
- `tests/04_BCP_Browser_BrowserContext_Page/` — browser, context, page, and device settings
- `tests/05_Locator_Commands/` — locator and navigation examples
- `tests/09_Multiple_Element_Filter/` — multi-element locators, footer filtering, checkboxes, and web table filters
- `tests/10_Web Table/` — web table filtering and pagination examples
- `tests/11_Web_Selection_Dropdown/` — single, multi-select, creatable, and async dropdown examples
- `tests/Tasks/` — CURA Healthcare Service, student login, and Wingify practice tests

## Standalone Playwright scripts

These `.ts` files are scripts, not Playwright Test specs. Run them with `tsx`:

```powershell
npx.cmd tsx tests/01_Playwright_Basic/02_multiple_context.ts
npx.cmd tsx tests/01_Playwright_Basic/03_normal_pw.ts
```
