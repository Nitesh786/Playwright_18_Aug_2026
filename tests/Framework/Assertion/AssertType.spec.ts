import {test,expect} from '@playwright/test'
test('Verify sauce demo application', async ({page})=>{
await page.goto('https://www.saucedemo.com/')
//Assertion 1
await expect(await page.locator('#user-name')).toBeVisible()//added assertion to username field
await page.locator('#user-name').fill('standard_user')//adding username in textbox

//Assertion 2
await expect.soft(await page.locator('#asasc')).toBeVisible();//added assertion to password field
await page.locator('#password').fill('secret_sauce')// Password field

//Assertion 3
await page.locator('.btn_action').click()// login button.
const productHomePage = await page.getByText('Products')//Located product from homepage.
await expect(await productHomePage).toBeVisible();// added assertion on products webelement
})

