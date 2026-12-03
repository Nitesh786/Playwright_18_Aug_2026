//*****************   Handle drop down in playwright ***************
/* There are 2 types of Drop down.
1 Single select drop down,
2 Multiselect dropdown           */


import { chromium,Browser,BrowserContext,Page } from '@playwright/test'
async function dropdown(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()    
await page.goto("https://www.letskodeit.com/Practice");

// Get all options from dropdown
const dropvalue = await page.locator("#carselect").allTextContents();
console.log(dropvalue) // Printing all dropdown values

//We can select drop down values in 3 ways using playwright
await page.waitForTimeout(2000)
// 1. select by value -- selectOption('Honda’);
await page.locator('#carselect').selectOption("Honda")// selecting honda from ddown by value

await page.waitForTimeout(2000)
// 2. Select by Index -- selectOption({ index: 0 });
await page.locator('#carselect').selectOption({index: 1})// selecting Benz using index

await page.waitForTimeout(2000)
// 3. Select by Visible Text/label  -- selectOption({ label: 'India' });
await page.locator("#carselect").selectOption({label : "BMW"})// selecting Benz using label

// 4. Select multiple drop down values
// For multiple selection of value you have to pass array values & method will be same
await page.locator("#multiple-select-example").selectOption(['Orange','Apple','Peach'])
}
dropdown();