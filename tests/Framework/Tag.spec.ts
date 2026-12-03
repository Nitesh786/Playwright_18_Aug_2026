/* 1.Tags in the Playwright Test Runner are used to categorize, filter, and execute specific 
groups of tests. 
2. They are very useful when you want to run only Smoke, Regression, Sanity, API, UI, or Feature-specific 
test cases. */

import {test} from '@playwright/test'

test ('Verify Rediff mail login @smoke @sanity', async ({page}) =>
{
await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
console.log('Rediff mail')
})

test ('Verify Google @sanity @regression', async ({page})=>{
await page.goto('https://www.google.com/')
console.log("Amazon login")
})
test ('Verify myntra',{tag:["@smoke","@negative"]}, async ({page})=>
{
    await page.goto('https://www.myntra.com/')
    console.log('Myntra login')
})
test ('Verify amazon,@negative' ,async({page})=>
{
await page.goto('https://www.myntra.com/')
} )  
//***************  test.describe ********************
//test.describe() is used to group related test cases together in one block.
/*import {test} from '@playwright/test'
test.describe ('login test',{tag: '@smoke'},()=>
{
test('verify valid login test',async({page}) =>
{
console.log('valid login')
})
test('verify login with valid password invalid username',async({page}) =>
{
console.log('Invalid Username')
})
test('verify login with invalid password invalid username',async({page}) =>
{
console.log('Invald username & Invalid password')
})
}
)*/