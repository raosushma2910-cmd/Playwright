import { expect, test, Locator } from '@playwright/test';

test('CURA Healthcare Service', async ({ page }) => {
 // URL
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    //Make Appointment button
    const makeAppointmentButton: Locator = page.locator("#btn-make-appointment");
    await makeAppointmentButton.click();

    //User name
    const userInput: Locator = page.locator("#txt-username");
    await userInput.fill("John Doe");

    //Password
    const passwordInput: Locator = page.locator("#txt-password");
    await passwordInput.fill("ThisIsNotAPassword");

    //login button
    const loginInput: Locator = page.locator('#btn-login');
    await loginInput.click();

    //Verify Make Appointment page opens
    await expect(page).toHaveURL(/.*#appointment$/);
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();

    //Pause for 5 seconds to see the result
    await page.waitForTimeout(5000);
})
