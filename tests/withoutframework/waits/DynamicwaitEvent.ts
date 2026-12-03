import { chromium,Browser,BrowserContext,Page } from "@playwright/test";
async function waitEvent():Promise <void> {
    let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://www.letskodeit.com/Practice");
await page.waitForEvent("popup");
await page.locator("#alertbtn").click();

}
