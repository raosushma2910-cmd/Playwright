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

Run the Wingify free-trial validation test in headed mode:

```powershell
npx.cmd playwright test "tests/wingyfy_free_trail.spec.ts" --headed
```

The test checks the invalid-email message after submitting the form and keeps the browser open for 10 seconds so the message can be observed.

The specs are organized by topic:

- `tests/01_Playwright_Basic/` — page title and basic navigation
- `tests/02_Test_Annotations/` — test annotations and `test.describe`
- `tests/03_Playwright_Codegen/` — generated cart login flow
- `tests/04_BCP_Browser_BrowserContext_Page/` — browser, context, page, and device settings
- `tests/05_Locator_Commands/` — locator and navigation examples

## Standalone Playwright scripts

These `.ts` files are scripts, not Playwright Test specs. Run them with `tsx`:

```powershell
npx.cmd tsx tests/01_Playwright_Basic/02_multiple_context.ts
npx.cmd tsx tests/01_Playwright_Basic/03_normal_pw.ts
```
