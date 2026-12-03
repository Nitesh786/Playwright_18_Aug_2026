import { Browser, BrowserContext, chromium,Page } from '@playwright/test'
async function fileuploadexample(): Promise<void> 
{
let browser : Browser = await chromium.launch({
    headless : false
})    
 let context : BrowserContext=    await browser.newContext()
 let page : Page =  await context.newPage()
await page.goto ('https://the-internet.herokuapp.com/upload');
await page.locator('#file-upload').setInputFiles('D:/Focuswindow.png'); // Select the file to upload
await page.waitForTimeout(3000);// Wait 3 seconds so you can see the selected file
await page.locator('#file-submit').click();// Click the Upload button
}
fileuploadexample ()