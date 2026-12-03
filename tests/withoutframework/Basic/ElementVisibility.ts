/* *****************   Element visibility  ******************
isEnabled()/isDisabled():-Used to check whether an element is enabled & can accept user interactions.
console.log(await textBox.isEnabled());
console.log(await textBox.isDisabled()); */

import { chromium,Browser,BrowserContext,Page } from '@playwright/test'

async function Elementvisible(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto("https://www.letskodeit.com/Practice")
/*  ******************isEnabled() & isDisabled() code ******************
const enablebtn = await page.locator("#enabled-button"); //enable button 
const disablebtn = await page.locator("#disabled-button"); //disable button 
const textBox = await page.locator("#enabled-example-input");//text field
 
console.log(await textBox.isEnabled())// checking if text field  is enabled.-- true
await disablebtn.click(); // clicking disable button to disable text field
console.log(await textBox.isDisabled())// checking if text field is disable -- now also return True
await enablebtn.click()// clicking enable button to enable text field
console.log(await textBox.isDisabled())//checking if text field is disable-- now false          */

//********      isVisible() & isHidden() code ******************
 const hidebtn = await page.locator("#hide-textbox"); //located hide btn
 const showbtn = await page.locator ("#show-textbox");//located shoe btn
 const textFiled = await page.locator("#displayed-text"); // located hide/show text field

 console.log(await textFiled.isVisible())// checking if text field  is visible.-- true
 await hidebtn.click();// cicking on hide btn
 console.log(await textFiled.isHidden())//checking if text field  is hidden.-- true
 await showbtn.click();//clicking on show btn
 console.log(await textFiled.isHidden())// checking if text field  is hidden.-- false
} 
Elementvisible ();
//44:19