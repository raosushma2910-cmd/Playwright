import {test, expect} from '@playwright/test';

test("Verfiy the error message in the wingify login ", async({ page})=>{

    //URL
    await page.goto("https://app.wingify.com/#/login");

//Email Id Textbox
 let username = page.getByRole('textbox', { name: 'Email address' });
 await username.fill("invalid@example.com");

 //Password Textbox
 let password = page.getByRole('textbox', { name: 'Password' });
 await password.fill("invalid-test-password");

 //signin button
 let signin = page.getByRole('button', { name: 'Sign in', exact: true });
 await signin.click();

 //error message
    let errorMessage = page.getByText('Your email, password, IP');
    await expect(errorMessage).toBeVisible();

    //wait for 5 seconds
    await page.waitForTimeout(5000);
})
