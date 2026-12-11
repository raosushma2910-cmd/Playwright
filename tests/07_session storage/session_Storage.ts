import { chromium } from "playwright";
import dotenv from 'dotenv';

dotenv.config();

function requireEnv(name:string): string{
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

const VWO_USER = requireEnv('VWO_USER');
const VWO_PASS = requireEnv('VWO_PASS');

async function saveSession() {
     let browser = await chromium.launch({ headless: false });
     let context = await browser.newContext();
     let page = await context.newPage();
     await page.goto("https://app.wingify.com/#/login");

    await page.getByRole("textbox", { name: "Email address" }).fill(VWO_USER);
    await page.getByRole("textbox", { name: "Password" }).fill(VWO_PASS);

    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });

    await context.storageState({ path: "./user-session.json" });
    console.log("Session saved to user-session.json ✅");

    await browser.close();
}
saveSession();