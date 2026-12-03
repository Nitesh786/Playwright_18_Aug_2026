// ***************************** Browser in Playwright  **********************
/* A Browser is the top-level object that represents a running browser instance such as Chrome, 
Edge, Firefox, or Safari.  */


//**************    1. Browser : - Lets see how we can choose browser

// Import the Browser type and Chromium launcher from Playwright

//************    2. Browser context
// Browser context :- A BrowserContext is an isolated browser session inside a Browser.
 
// *********** 3. Page ****************
// Page represents a single browser tab or web page where your automation actions are performed.
// Page is an object of the Page class provided by Playwright


import { Browser, BrowserContext, chromium,Page } from "@playwright/test";
async function firstPlaywrightAutomation  () : Promise <void>
{
    // Launch the Chromium browser and store it in the browser variable
    let browser : Browser  = await chromium.launch({headless : false});

    // Create a new isolated browser context (Incognito mode)
    let context : BrowserContext = await browser.newContext ();
     
    // Open a new tab inside that context
    let page : Page = await context.newPage();

    // Navigate the tab to a website
    await page.goto("https://www.edsolearn.com/")

    // Close the currently open page (tab).
   await page.close();
// Close the browser context and all pages inside that context.
await context.close();
// Close the browser completely.
await browser.close();
}
firstPlaywrightAutomation ()

//38:20