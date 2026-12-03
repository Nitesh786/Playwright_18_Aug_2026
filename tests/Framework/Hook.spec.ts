import {test} from '@playwright/test'

test.afterEach (async({page},testInfo) =>// Execute after every test case
{
    console.log("After Each 3")
    console.log(testInfo.title)
    console.log(testInfo.status)
    console.log(testInfo.duration)
})

test.beforeEach (async () => // execute before every test case
{
console.log("Before Each 2")
})

test ('Verify google',async({page})=>{ // This is test case 1
    await page.goto('https://www.google.com/')
    await page.waitForTimeout(2000)
    
})

test ('Verify amazon', async({page})=>// this is test case 2
{
    await page.goto('https://www.amazon.com/')
    await page.waitForTimeout(2000);
})

test.beforeAll(async() =>// this will execute before each test case
{
console.log("This is before all 1")
})

test.afterAll (async()=>// This will execute after all
{
 console.log("This is after all 4")
})