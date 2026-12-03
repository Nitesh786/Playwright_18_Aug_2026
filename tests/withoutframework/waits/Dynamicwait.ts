import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function dynamicwait(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://demoqa.com/dynamic-properties");

/*Dynamic wait : - Dynamic wait means Playwright waits only until a particular condition is satisfied, instead 
of waiting for a fixed amount of time. 
//1. waitfor():-
await page.locator("#visibleAfter").waitFor(
    { state: "visible",// Wait until the datepicker input becomes visible
     timeout : 10000// Wait for maximum 10 seconds
     }
); // Wait until the element with id visibleAfter becomes visible
console.log(await page.locator("#visibleAfter").isVisible()) // Check whether the Element is visible   */

//2. waitForSelector() method :- wait until element appears.
/*await page.waitForSelector('#visibleAfter');// Wait until the element is present using selector method
console.log(await page.locator("#visibleAfter").isVisible())// check whether element is visible */

//3. waitForLoadState():-  is used to wait until the webpage reaches a particular loading state.
//waitForLoadState():- Wait until page is loaded
/*await page.waitForLoadState('load')// Wait for the load event
console.log("Page loaded") // Print message after the page reaches the load state            */
//-------------------------------------------------------------------------------------------------
//waitForLoadState ():- wait for load state till dom content is loaded
/*await page.waitForLoadState('domcontentloaded')// Wait until DOM is loaded
console.log("Dom loaded") */
//-------------------------------------------------------------------------------------------------
//waitForLoadState() :- Wait until network becomes idle
/*await page.waitForLoadState('networkidle');
console.log('Network Loaded')   */
//-------------------------------------------------------------------------------------------------
/*waitForURL() :- is used when you want Playwright to wait until the page URL changes to a particular URL 
or matches a particular pattern.*/
await page.getByText('Text Box').nth(0).click()// Click the first Text Box element
await page.waitForURL("https://demoqa.com/text-box")// Wait until the URL changes to the Text Box page
console.log("url changed");// Print message after the expected URL is reached
}
 dynamicwait()