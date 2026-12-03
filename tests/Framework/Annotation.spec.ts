import {test} from '@playwright/test';// Import the test function from Playwright

//*********  Test case 1
/*test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    console.log("This is Test case 1")
}); // Close the test


//************** 1. test.skip()
//test.skip () :- test.skip () is used to skip any particular test case for  test execution 
test.skip ('skip execution', async () => {
console.log()
});  */

// =========== *********** ================= ******************************************

//***********  2. Test.only()
// test.only ():- is used to run only one specific test and skip all other tests in the test run.
/*test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    console.log("This is Test case 1")
}); // Close the test

test.only ('Verify only execution', async () => {
console.log('Only script')
});*/
// =========== *********** ================= ******************************************

//***********  3. test.fail()
/* test.fail ():- If the test fails as expected, Playwright marks it as an expected failure. 
If it unexpectedly passes, Playwright reports an error because the test did not fail as expected.*/
/*test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    console.log("This is Test case 1")
}); // Close the test

test.fail ('Verify fail execution', async () => {
console.log('This is Failed test case')
}); */
// =========== *********** ================= ******************************************

//***********  4. test.fixme
/* test.fixme :- Mark test as broken/ need fix & skip the execution  */
/*test ('verify SBI app',async({page}) => {// Create a test 1 and receive the browser page
    console.log("This is Test case 1")
}); // Close the test

test.fixme ('Verify fixme execution', async () => {
console.log('This is Fixme test case')
}); */

// =========== *********** ================= ******************************************

//***********  5. test.slow()
/* test.slow() :- Triples the test timeout, it doesnt delay the execution By default, Playwright's
 test timeout is usually 30 seconds. Calling test.slow() triples the test timeout. This is mainly
 used in scenario when we have to upload or download any file*/

/* test ('verify SBI Mutual fund app',async({page}) => {// Create a test 1 and receive the browser page
    console.log("This is Test case 1")
}); // Close the test

test ('Verify fixme execution', async () => {
    test.slow()// 
    console.log('This is Fixme test case')
});*/

test ('Debug mode',async({page})=>{
    await page.goto('https://www.google.com/')
    await page.waitForTimeout(2000)
    
})