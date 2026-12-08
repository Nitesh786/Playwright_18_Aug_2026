import { chromium,Browser,BrowserContext,Page } from '@playwright/test'

async function navigationExample(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()  

await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
//await page.getByText("Forgot password?").click();
await page.locator("a:has-text('Forgot password?')").click();
await page.waitForTimeout(2000);// just added wait to see the navigation changes

await page.goBack(); // navigate back
await page.waitForTimeout(2000);// just added wait to see the navigation changes

await page.goForward(); // go forwad 
await page.waitForTimeout(2000);// just added wait to see the navigation changes

await page.reload ();// to refresh  page
}

navigationExample();
//change 3.2