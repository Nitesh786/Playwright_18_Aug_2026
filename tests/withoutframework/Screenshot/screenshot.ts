import { Browser, BrowserContext, chromium,Page } from '@playwright/test'
async function screenshot(): Promise<void> 
{
let browser : Browser = await chromium.launch({
    headless : false
})    
 let context : BrowserContext=    await browser.newContext()
 let page : Page =  await context.newPage()
//*****************  1.Full screenshot
 /*const  s1 = Date.now()// Get the current timestamp in milliseconds
 console.log(`${s1} + "This is timestamp"`)
await page.goto('https://www.amazon.in/');
await page.waitForTimeout(2000)// Added  wait so that amazon will load after launch
console.log("Amazon")

await page.screenshot ({// Take a screenshot
    path : `D:/Playwright screenshot_${s1}.png`,// Specify the screenshot location & Add the timestamp before the .png extension
    fullPage : true//Capture the entire page
})
await browser.close(); */


/* Capture screenshot of Focused page
const s1 = Date.now()
await page.goto("https://www.amazon.in/")
await page.waitForTimeout(2000)
const s2 = Date.now()
await page.screenshot({
    path : `D:/Focuswindow_${s2}.png`,
    fullPage : false })*/  //Capture the focus page   
    
 // How to take screenshot of specific element
const s3 = Date.now();
await page.goto('https://www.letskodeit.com/Practice');
const element = await page.locator('#opentab');
await element.screenshot({
    path : `D:/WebElementSS_${s3}.png`,

})

}
screenshot()