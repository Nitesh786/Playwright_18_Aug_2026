//***********   How to handle Alert Popup in Playwright   **********
// We handle alert in Playwright using Dialogue API.
// A dialogue is an playwright object that represent  Javascript popup
//It allow us to read popup message & performs action like clicking ok, cancel
import { chromium,Browser,BrowserContext,Page } from "@playwright/test";

// Hello this is GIT changes check -- this is for GIT hub learning
// Hello this is GIT changes check 2 -- 

async function alertpopup():Promise <void> {
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://www.letskodeit.com/Practice");

page.on('dialog',async dialog =>{//Whenever a dialog appears on this page, execute this function."
    console.log(await dialog.type())//Print the dialog type
    console.log(await dialog.message())//Print the alert message
    await page.waitForTimeout(2000)// Keep the alert visible for 3 second
await dialog.accept()// Click OK on the alert
})
await page.locator("#alertbtn").click();//Click on Alert button that opens the alert
await page.locator('#bmwcheck').click();// Click the BMW checkbox after the alert is handled
}
alertpopup()
//same code u can write for COnfirm alert button
// change 3.1