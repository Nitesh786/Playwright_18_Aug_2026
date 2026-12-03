//***********   How to handle tabs in Playwright   **********
import { chromium,Browser,BrowserContext,Page } from "@playwright/test";
async function Handletab():Promise <void> {
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://www.letskodeit.com/Practice");
const [child1] = await Promise.all ([ // Wait for both the new page event and the click
context.waitForEvent('page'), // Listen for a new tab/window to open
page.locator('#opentab').click()//Click the Openwindow butotn
]); 

await page.waitForLoadState()// Wait for the parent page to finish loading 
await child1.getByText('INTERVIEW').click();//click INTERVIEW tab/button in the child page

console.log(await child1.title())// Print the title of the child page
await child1.close()// Close the child page
await page.bringToFront()//Bring the control to Parent window
await page.locator('#bmwcheck').click();// selecting checkbox of BMW in parent window.
}
Handletab()