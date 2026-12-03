import {test,expect} from '@playwright/test';// Import the test function from Playwright
//*********  Test case 1
test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    await page.goto('https://www.sbimf.com/')// Navigate to this url
}); // Close the test

//********** Test case 2
test ('verify edso app contact us',async({page}) => {// Create a test 2 and receive the browser page
    await page.goto('https://www.edsolearn.com/contact-us')// Navigate to this url
}); // Close the test

//*********** TestCase 3
test ('verify google',async({page}) => {// Create a test 3 and receive the browser page
    await page.goto('https://www.google.com')// Navigate to this url
}); // Close the test

//*********** TestCase 4
test ('verify saucedemo',async({page}) => {// Create a test 3 and receive the browser page
    await page.goto('https://www.saucedemo.com/')// Navigate to this url
    expect(true).toBe(false);// syntax to fail the tc
}); // Close the test