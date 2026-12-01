# Playwright with TypeScript

Small Playwright examples using TypeScript. The project includes both Playwright Test specs and standalone scripts that use the Playwright browser API directly.

## Setup

From the project directory, install the dependencies and Chromium:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

In PowerShell, use `npm.cmd` and `npx.cmd` if the `npm.ps1` or `npx.ps1` scripts are blocked by the execution policy.

## Examples

### 1. Playwright Test: page title

[`tests/01_example.spec.ts`](tests/01_example.spec.ts) opens the Playwright website and checks that its page title contains `Playwright`.

```powershell
npx.cmd playwright test tests/01_example.spec.ts
```

### 2. Two isolated browser contexts

[`tests/02_multiple_context.ts`](tests/02_multiple_context.ts) creates two separate browser contexts (Admin and Viewer), opens the VWO login page in each, then closes the contexts and browser. It is a standalone script and launches a visible browser.

```powershell
npx.cmd tsx tests/02_multiple_context.ts
```

### 3. Browser, context, and page

[`tests/03_normal_pw.ts`](tests/03_normal_pw.ts) launches Chromium, creates a context and page, navigates to `https://example.com`, and logs the page title. It is a standalone script and launches a visible browser.

```powershell
npx.cmd tsx tests/03_normal_pw.ts
```

### 4. Playwright Test: visit TheTestingAcademy

[`tests/04_tta-verify.spec.ts`](tests/04_tta-verify.spec.ts) uses the Playwright Test `page` fixture to navigate to `https://sdet.live`.

```powershell
npx.cmd playwright test tests/04_tta-verify.spec.ts
```

## Run the test specs

Run all discovered Playwright Test specs:

```powershell
npx.cmd playwright test
```

Run a spec with the Playwright Test runner. Specs use `test(...)` from `@playwright/test` and have a `.spec.ts` or `.test.ts` filename. The other examples above are standalone scripts; run those with `tsx` instead.
