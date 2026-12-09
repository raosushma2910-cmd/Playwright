import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    //URL
  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  //make appointment button
  let makeappointment = page.getByRole('link', { name: 'Make Appointment' });
    await makeappointment.click();

    //username textbox
    let userName = page.getByLabel('Username');
    await userName.fill('John Doe');

    //password textbox
    let password = page.getByLabel('Password');
    await password.fill('ThisIsNotAPassword');

    //Login button
    let loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();

    //pause for 5 seconds
    await page.waitForTimeout(5000);
});