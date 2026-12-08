// **************** Locators ***************************
/* Locators are used to find and interact with elements on a web page. For example, a button, 
textbox, checkbox, dropdown, or link.  */

/* import { chromium,Browser,BrowserContext,Page } from '@playwright/test'

async function locatorExample(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()   
await page.goto("https://www.letskodeit.com/Practice")

// Located open window button
const locatorwindow = await page.locator("button[class='btn-style class1']")
locatorwindow.click()

// Located open tab button
const locatorOpentab = await page.locator("#opentab");
locatorOpentab.click ();
}

locatorExample ()  */

import { chromium,Browser,BrowserContext,Page } from '@playwright/test'

async function locatorExample(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()   
//await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")

// Located open window button
//await page.locator(".email-input").fill("Nitesh")

 //1. getByText() :- 
 /*const fpwd = await page.getByText("Forgot password?")
 fpwd.click()  */

 //2.getByTitle() :-  
 /* await page.goto("https://www.letskodeit.com/Practice")
  await page.getByPlaceholder("Enter Your Name").fill("Nitesh")    */

 //3.getByPlaceholder()
/* await page.goto("https://www.letskodeit.com/Practice")
await page.getByPlaceholder("Enter Your Name").fill("Nitesh")      */

// 4.nth() :- used to make element unique
 /* await page.goto("https://www.letskodeit.com/Practice")
await page.locator(".inputs").nth(1).fill("Nitesh"); *///clicking on mouse hover text field 

/* 5.first() locator :- when your locator matches multiple elements, but you want to work wit
   only the first matching element. without using nth()   */
 /*await page.goto("https://www.letskodeit.com/Practice")
await page.locator(".inputs").first().fill("Nitesh"); */

/* 6.last() locator :- when your locator matches multiple elements, but you want to work with 
only the last matching element. without using nth() 
 await page.goto("https://www.letskodeit.com/Practice")
await page.locator(".inputs").last().fill("Nitesh");                 */

/*7. hasText() locator :- is used when you want to find an element based on the text inside that 
element. It is commonly used with locator() when there are multiple similar elements and you 
want to select the one containing specific text.              */
/* await page.goto("https://www.letskodeit.com/Practice")
await page.locator("button:has-text('Open Window')").click();                 */

/*8. and() locator :- is used when you want one element to satisfy two locator conditions at the same 
time. both locator conditions must identify the same element. */
/* await page.goto("https://www.letskodeit.com/Practice")
//await page.locator("button:has-text('Open Window')").and(page.locator('#openwindow')).click();
await page.locator("button:has-text(' Window')").and(page.locator('#openwindow')).click();  */

// 9. or() locator :- is used when either of two locator conditions can match, any1 cond should match
await page.goto("https://www.letskodeit.com/Practice")
await page.locator("button:has-text('eeeee')").or(page.locator('#openwindow')).click();  
}
locatorExample ()
//36:21
//change 3.3