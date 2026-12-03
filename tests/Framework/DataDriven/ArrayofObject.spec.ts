import { test, expect } from '@playwright/test'
/* Array of Object :- An Array of Objects stores multiple sets of test data where each object represents 
one test scenario.*/
const loginData = [{// Creates an array to store multiple login test scenarios
    username : 'standard_user',// Valid username
    password : 'secret_sauce', // Valid password
    result : 'pass'// added result : pass for if condition to execute
},
{
    username : 'standard_user',// Valid username
    password : 'Test' // InValid password
    
},
{
    username : '_user',// InValid username
    password : 'secret_sauce' // Valid password
},
{
    username : '_user',// invalid username
    password : '_sauce' // inValid password
},
] // Ends the array of login test data
for (const d1 of loginData) // Loops through each object in the loginData array
{
test(`Sauce demo ${d1.username},${d1.password}`, async ({ page }) => {// Creates Separate test for username & password combination
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill(d1.username)//adding username in textbox
    await page.locator('#password').fill(d1.password)// Password field
    await page.waitForTimeout(2000)
    await page.locator('.btn_action').click()// login button.
    await page.waitForTimeout(2000)
    const productHomePage = await page.getByText('Products')//Located product from homepage.
if (d1.result == 'pass')// Checks whether the current object's result property equals 'pass'
{
await expect(page.getByText('Products')).toBeVisible();// Verifies that the Products text is visible after successful login
}
else {
    await expect(page.locator('//h3[@role="alert"]')).toBeVisible()// Verifies that the login error message is visible
}
})

}