import {expect, test} from '@playwright/test'

test ('',async({page})=>{
 await page.goto('https://www.letskodeit.com/Practice')   
 /* ********toBeDisabled()
 //await page.locator('#disabled-button').click()// clicking on hide button.
 await expect(await page.locator('#enabled-example-input')).toBeDisabled();*///added assertiion to text field toBeDisabled()

 //*****toBeHidden()
/*await page.locator('#hide-textbox').click(); // Clicks the Hide button & hides text box
await expect(page.locator('#displayed-text')).toBeHidden();*/ // Verifies that the textbox is hidden

//6.toBeDisabled() :-  is used to verify that an element is disabled and the user cannot interact with it normally.
/*await page.locator('#disabled-button').click()// clicking on disable button to disable textbox
await expect(await page.locator('#enabled-example-input')).toBeDisabled()*///verifing textbox is disabled

//7.toBeEmpty() :- is used to verify that an input field or a textarea has an empty value, or that an element has no child elements.
//await expect (page.locator('#name').nth(0)).toBeEmpty()// verifying if the text box is empty

/* 8.toHaveText() :- is used to verify that an element's text matches the expected text.Element must match exact text 
provided. It doesn’t match partial text.
const OpenWindowbtn = await page.locator('#openwindow'); // located open window button
await expect (OpenWindowbtn).toHaveText('Open Windo');*/// Added assertion toHaveText()

/*9. toHaveAttribute() :-  is used to verify that an HTML element has a specific attribute with the expected value.*/
/*const enterNameBox = await page.locator('#name').nth(0); // located text field 
await expect(enterNameBox).toHaveAttribute('placeholder','Enter Your Name')*///Verifying toHaveAttribute() placeholder  


//*******************  Types of Assert  ******************
//1. Hard Assert
//2. Soft Assert

//1. Hard Assert


})