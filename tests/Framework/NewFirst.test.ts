import {test} from '@playwright/test';// Import the test function from Playwright

//*********  Test case 1
test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    await page.goto('https://www.sbimf.com/')// Navigate to this url
}); // Close the test
