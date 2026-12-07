// Student Login Test
import { test, expect, Locator } from '@playwright/test';

const studentEmail = process.env.STUDENT_LOGIN_EMAIL;
const studentPassword = process.env.STUDENT_LOGIN_PASSWORD;

test('Student Login Test', async ({ page }) => {
    if (!studentEmail || !studentPassword) {
        test.skip(true, 'Set STUDENT_LOGIN_EMAIL and STUDENT_LOGIN_PASSWORD to run this test.');
        return;
    }

    // URL
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    // CSS Selector for username input
    const userInput: Locator = page.locator("#email");
    await userInput.fill(studentEmail);

    // CSS Selector for password input
    const passwordInput: Locator = page.locator("#password");
    await passwordInput.fill(studentPassword);

    // CSS Selector for login to practice account button
    const loginInput: Locator = page.getByRole("button", { name: "Login to Practice Account" });
    await loginInput.click();

    //assertion to verify successful login
    await expect(page).toHaveURL(/#login-success$/);
    await expect(page.getByRole('heading', { name: 'Master multiple element filters on a real login UI' })).toBeVisible();

    //wait for see the result
    await page.waitForTimeout(5000);
});
