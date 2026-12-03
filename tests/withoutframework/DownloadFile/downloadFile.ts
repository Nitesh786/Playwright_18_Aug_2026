import { Browser, BrowserContext, chromium,Page } from '@playwright/test'
async function downloadfiles(): Promise<void> 
{
let browser : Browser = await chromium.launch({
    headless : false
})    
 let context : BrowserContext =    await browser.newContext()
 let page : Page =  await context.newPage()
await page.goto('https://demo.automationtesting.in/FileDownload.html')
await page.waitForTimeout(2000)
const [d1] =  await Promise.all([ // Wait for the download event and button click together
 page.waitForEvent('download'),// Wait for the browser to start downloading a file
    await page.locator('.btn-primary').click()//  click on download button
]);

d1.saveAs('D:/Playwright downloaded file/nitesh.pdf')// Save the downloaded file at the specified location
}
downloadfiles()