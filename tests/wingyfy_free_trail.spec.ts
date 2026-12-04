import { expect, test, Locator } from '@playwright/test';

test('Verify the error message in wingify', async ({ page }) => {
    // URL
    await page.goto("https://wingify.com/free-trial");

    // CSS Selector
    const userInput: Locator = page.locator("#free-trial-step1-email");
    await userInput.fill("abc");

    const marketingConsent: Locator = page.getByRole("checkbox", {
        name: "Yes, I agree to receive communications from Wingify. I can opt-out at any time.",
    });
    await marketingConsent.check();
    await expect(marketingConsent).toBeChecked();

    const termsConsent: Locator = page.getByRole("checkbox", {
        name: /I agree to Wingify's Privacy Policy & Terms/,
    });
    await termsConsent.check();
    await expect(termsConsent).toBeChecked();

    const submitButton: Locator = page.getByRole("button", {
        name: "Create a Free Trial Account",
    });
    await submitButton.click();

    const errorElement: Locator = page.locator("#free-trial-step1 .invalid-reason");
    await expect(errorElement).toContainText("The email address you entered is incorrect.");
    await page.waitForTimeout(10000);
});
