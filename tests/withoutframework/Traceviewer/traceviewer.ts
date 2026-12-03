import { Browser, BrowserContext, chromium, Page } from '@playwright/test'
async function traceview() : Promise <void> {
    let browser : Browser = await chromium.launch({
        headless : false,
    });
let context : BrowserContext =await browser.newContext()
    
// to perform tracing always start at browser context level
    await context.tracing.start ({// Start recording the test execution
        screenshots : true,// Capture screenshots during the test
        snapshots : true,// Capture DOM snapshots during the test
  }) 
    let page : Page = await context.newPage();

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

// somewhere we have to stop tracing after test executiojn
await context.tracing.stop({// Stop recording the trace
    path : 'D:/tracetest/nitesh.zip'//// Save the trace as a ZIP file at this location
})// Finish saving the trace
browser.close()
}
traceview()