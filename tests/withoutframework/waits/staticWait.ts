import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function staticwait(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://jqueryui.com/datepicker/");

/*Static wait : - Static Wait means forcing the script to pause for a fixed amount of time, regardless of whether 
the element or page is ready.  await page.waitForTimeout(5000); We don’t use it in automation. Because our 
test execution becomes slow. Execution time increases. */
await page.waitForTimeout(2000) // static wait syntax

}
 staticwait()