/* Playwright provides a mouse class to perform mouse-related actions such as click, double-click,
  right-click, hover, drag and drop, and moving the mouse cursor. */

import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function mouseAction(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    


//1.  Mouse action Double click .dblclick()
/*await page.goto("https://qa-practice.netlify.app/double-click");
await page.locator("#double-click-btn").dblclick();           */

// 2.  Mouse hover .hover(); :-  
/*await page.goto("https://www.flipkart.com/")
await page.waitForTimeout(2000)
await page.locator(".b3wTlE").click(); // clicking on close button popup of flipkart
await page.waitForTimeout(2000)
await page.locator("a[aria-label='Login'][href='/login?ret=/']").hover();// Mouse hover on flipkart login link text   */
 

// 3. Drag and Drop Action:- You have to perform drag & drop so need to locate 2 elements-- dragTo();
/* await page.goto("https://selenium08.blogspot.com/2020/01/drag-drop.html")
await page.locator("#draggable").dragTo(await page.locator("#droppable"))       */


/*4. Scroll by mouse wheel :- await page.mouse.wheel (0,2000)
1st parameter :- 0 because we don’t have option to scroll Horizontally Y axis
2nd Parameter :- 2000 because we can scroll vertically x axis.  */
/*await page.goto ("https://www.amazon.in/");
await page.waitForTimeout(2000) 
await page.mouse.wheel(0,2010)// Scroll down 2000 + positive value
await page.waitForTimeout(2000)
await page.mouse.wheel(0,-2000)// Scroll up -2000 - Negative value  */

// 5. Scroll up or down by WebElement :- 
await page.goto ("https://www.amazon.in/");
await page.waitForTimeout(2000) 
const privacy = await page.locator("a[class='nav_a']").filter({hasText:"Privacy Notice"})// Located disclaimer
await page.waitForTimeout(2000);// Added wait to see scolling in UI
await privacy.scrollIntoViewIfNeeded(); // scrollIntoViewIfNeeded method to scoll by element
}


mouseAction()
