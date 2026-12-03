/*Keyboard Actions using playwright:- Lets see how we can perform Control + A, Control + C & Control + V 
just like we do using keyboard, same thing we can do using playwright. 
Steps : -
1.Locate 1st Text box Element & Enter Text in 1st text box
2. Then click on  1st Text box element
3. Then select all the text entered inside 1st Text box element [Control+A]
4. Then copy the selected text of 1st Text box element [Control+C]
5. Locate 2nd Text box Element.
6. Then paste the Copied text of 1st text box in 2nd Text box Element [Control+V]
*/

import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function keyboardAction(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
/*await page.goto("https://www.letskodeit.com/Practice");
await page.locator(".inputs").nth(0).fill("Nitesh Naik");// Step 1
await page.waitForTimeout(2000);// Added wait to see the UI

// Control + A = Select all text
await page.locator (".inputs").nth(0).click(); //Step 2
await page.keyboard.press("Control+A") // Step 3
await page.waitForTimeout(2000);//Added wait to see the UI

// Control + C = Copy
await page.keyboard.press("Control+C") // Step 4
await page.waitForTimeout(2000);//Added wait to see the UI

// Control + V = Paste
await page.locator(".inputs").nth(3).click();// Step 5
await page.keyboard.press("Control+V")// Step 6              */
//=========================      ==================== ======================= ==========
// ************How to Delete using playwright******************
/*Select all text  & Delete by delete button : -
Steps :- 
1.Locate element & Type text in 1st test box
2. Then Click on 1st text box 
3. Select All text
4. Then delete the text from the same 1st text box 

await page.goto("https://www.letskodeit.com/Practice");
await page.locator(".inputs").nth(0).fill("Nitesh Naik"); // Step 1
await page.locator (".inputs").nth(0).click(); //Step 2
await page.keyboard.press("Control+A") // Step 3
await page.keyboard.press("Control+Delete") // Step 4           */


/*Select all text & Delete by Backspace button : -
Steps :- 
1.Locate element & Type text in 1st test box
2. Then Click on 1st text box 
3. Select All text
4. Then delete the text from the same 1st text box using backspace button 

await page.goto("https://www.letskodeit.com/Practice");
await page.locator(".inputs").nth(0).fill("Nitesh Naik"); // Step 1
await page.locator (".inputs").nth(0).click(); //Step 2
await page.waitForTimeout(1000)
await page.keyboard.press("Control+A") // Step 3
await page.waitForTimeout(1000)
await page.keyboard.press("Backspace") // Step 4         */

// Focus() :- is used to put the keyboard cursor/focus on an element without clicking it.
/*await page.goto("https://www.letskodeit.com/Practice");
await page.getByRole("button",{name:"Open Window"}).click() 
//await page.locator("input[type='text'][name='course']").focus()-- Search course field
//await page.locator("(//div[@data-dynamic='true']//child::input)[2]").focus(); -- Search course field
await page.locator("input[name='show-hide']").focus(); */


}
keyboardAction();
