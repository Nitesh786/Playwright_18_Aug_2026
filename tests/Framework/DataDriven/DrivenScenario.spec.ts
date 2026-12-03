import {test,expect} from '@playwright/test'
import loginscenario from '../test-data-json/loginscenario.json'; // Imports the JSON data using a default import

test(`Sauce demo ${loginscenario.validlogin.username}`, async ({ page }) => {//Creates Separate test for Valid login credential
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill(loginscenario.validlogin.username)//adding username in textbox from Valid loginscenario.json
    await page.locator('#password').fill(loginscenario.validlogin.password)//adding password in textbox from Valid loginscenario.json
    await page.waitForTimeout(2000)
    await page.locator('.btn_action').click()// login button.
    await page.waitForTimeout(2000)
    const productHomePage = await page.getByText('Products')//Located product from homepage.
    await expect(await productHomePage).toBeVisible();//Verifies Product web element is visible    
});
test(`Sauce demo ${loginscenario.Invalidlogin.username}`, async ({ page }) => {//Creates Separate test for InValid login credential
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill(loginscenario.Invalidlogin.username)//adding username in textbox from InValid loginscenario.json
    await page.locator('#password').fill(loginscenario.Invalidlogin.password)//adding username in textbox from InValid loginscenario.json
    await page.waitForTimeout(2000)
    await page.locator('.btn_action').click()// login button.
    await page.waitForTimeout(2000)
    await expect(page.locator('//h3[@role="alert"]')).toBeVisible()// Verifies that the login error message is visible    
});



