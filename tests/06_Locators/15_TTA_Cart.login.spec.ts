import{test, expect} from '@playwright/test';

test("TTA invalid login", async ({page})=>{

    //URL
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    //username textbox
    let userName= page.locator('[data-test="username"]');
    await userName.fill("locked_out_user");

    //password textbox
    let password = page.locator('[data-test="password"]');
    await password.fill("tta_secret");

    //login button
    let loginButton = page.locator('[data-test="login-button"]')
    await loginButton.click();

    //error message
    let errorMessage = page.locator('[data-test="error"]')
    await expect(errorMessage).toBeVisible();

    //error message confirmation
    await expect(errorMessage).toContainText(' has been locked out.');
    console.log("Error message is visible and contains the text ' has been locked out.'");

    //wait for 5 seconds
    await page.waitForTimeout(5000);

})
