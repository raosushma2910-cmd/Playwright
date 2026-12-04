import { expect, test, Locator } from '@playwright/test';

test('Verify the error message in wingify', async ({ page }) => {
    // URL
    await page.goto("https://app.wingify.com/#/login");

    // CSS Selector
    const userInput: Locator = page.locator("#login-username");
    await userInput.fill("abc@gmail.com");

    const passwordInput: Locator = page.locator("#login-password");
    await passwordInput.fill("123");

    const signInInput: Locator = page.locator("#js-login-btn");
    await signInInput.click();

    const errorElement = page.locator("#js-notification-box-msg");
    await expect(errorElement).toContainText(
        "Your email, password, IP address or location did not match"
    );
});
