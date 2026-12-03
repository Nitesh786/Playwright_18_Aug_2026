/*What is an iframe in HTML?
An iframe (Inline Frame) is used to display another HTML page inside the current HTML page. */


import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function iframe(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto ("https://jqueryui.com/datepicker/");

// Get all available frames inside any webpage
const f = page.frames(); // calling frame method & storing it inside variable
console.log(f.length) // getting length of iframes available in webpage.

//***************** * How to locate frames inside webpage * ******************
//1. Frame.locator () method
/*const f1 = await page.frameLocator(".demo-frame"); // located frame 
await f1.locator(".hasDatepicker").click()// located date picker & clicked */

 //2. name ()
 /* We dont have example for this because no Attribute name as name in webpage
 an iframe with a name attribute*/

 //3. locate frame with url  
const f3 =page.frame({ url : "https://jqueryui.com/resources/demos/datepicker/default.html"});// Locate the frame by matching its URL
await f3?.locator(".hasDatepicker").click();// Locate the date picker inside the frame and click it
}
iframe();