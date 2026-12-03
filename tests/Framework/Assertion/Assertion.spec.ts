import{expect, test} from '@playwright/test'

test('Verify sauce demo application', async ({page})=>{
await page.goto('https://www.saucedemo.com/')
await page.locator('#user-name').fill('standard_user')// username field
await page.locator('#password').fill('secret_sauce')// Password field
//await page.waitForTimeout(2000)// Added wait to see in UI if login is succesful or not
await page.locator('.btn_action').click()// login button

//------------- Positive assertion:-  
// 1. toBevisible() - is used to verify that an element is not visible on the webpage.

/*const productHomePage = await page.getByText('Pr1')//Located product from homepage.
await expect(await productHomePage).toBeVisible();// added assertion u can use this or below code
await expect(await page.getByText('Products')).toBeVisible();*/// Or u can use this

//-----------Negative assertion :- 
//2. .not.toBeVisible ():- is used to verify that an element is not visible on the webpage.
/*await page.locator('.btn_action').click()// login button
const productHomePage = await page.getByText('Product')//Located product from homepage.
await expect(await productHomePage).not.toBeVisible();*/// added assertion u can use this or below code

//3. toContainText () :- is used to verify that an element contains the expected text.
//await expect (await page.locator('.btn_inventory').nth(0)).toContainText('Add')



})  

