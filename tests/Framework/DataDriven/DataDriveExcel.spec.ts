import {test,expect} from '@playwright/test'
import { ExcelReader } from './Excelreader';

//const l1 = ExcelReader.readExcel("D:/VS code Program/Playwright edso/Playwright_18_Aug_2026/tests/Framework/test-data-json/loginCreds.xlsx","LoginData")

const l1=  ExcelReader.readExcel('./tests/Framework/test-data-json/loginCreds.xlsx','LoginData')
test(`Sauce demo ${l1.validlogin}`, async ({ page }) => {//Creates Separate test for Valid login credential
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill(l1[0].username)//adding username in textbox from Valid loginscenario.json
    await page.locator('#password').fill(l1[0].password)//adding password in textbox from Valid loginscenario.json
    await page.waitForTimeout(2000)
    await page.locator('.btn_action').click()// login button.
    await page.waitForTimeout(2000)
    const productHomePage = await page.getByText('Products')//Located product from homepage.
    await expect (productHomePage).toBeVisible()
});




