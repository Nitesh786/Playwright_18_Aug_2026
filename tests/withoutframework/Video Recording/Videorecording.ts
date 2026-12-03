import { Browser, BrowserContext, chromium,Page } from '@playwright/test'
async function Videorec(): Promise<void> 
{
let browser : Browser = await chromium.launch({
    headless : false
})    
 let context : BrowserContext = await browser.newContext({
  recordVideo : ({// Enable video recording
    dir : 'D:/Playwrightvideo',// Specify the folder to save videos
    size : {width : 1200, height : 1200}// Set the recorded video's dimensions
  }),
  viewport: { width: 1200, height: 1200 } // Set the browser viewport dimensions
 })
 let page : Page =  await context.newPage()
 await page.goto('https://www.letskodeit.com/Practice')

 await page.locator(".inputs").nth(0).fill("Nitesh Naik");// Step 1
await page.waitForTimeout(2000);// Added wait to see the UI

// Control + A = Select all text
await page.locator (".inputs").nth(0).click(); //Step 2
await page.keyboard.press("Control+A") // Step 3
await page.waitForTimeout(2000);//Added wait to see the UI

// Control + C = Copy
await page.keyboard.press("Control+x") // Step 4
await page.waitForTimeout(2000);//Added wait to see the UI

// Control + V = Paste
await page.locator(".inputs").nth(3).click();// Step 5
await page.keyboard.press("Control+V")// Step 6 
await page.waitForTimeout(2000)
await browser.close()
}
Videorec()