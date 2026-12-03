// ***********************   Xpath ************************
/* 1. XPath stands for XML Path Language
   2. It is a technique that is used to navigate through the HTML structure of a webpage     

 Types of xpath :- 
 1. Absolute XPath : - we are not using
 2. Relative xpath :- Mostly used      

 1.*********** Absolute XPath : 
 1.It is a direct way to find Element, it starts with Root node.
 It always starts with single forwad slash.
 2. If there are any changes made in the path of the element then that XPath gets failed.      */
 

          


import { chromium,Browser,BrowserContext,Page } from '@playwright/test'

async function xpathExample(): Promise <void> 
{
let browser : Browser = await chromium.launch({headless : false})
let context : BrowserContext = await browser.newContext ()
let page : Page = await context.newPage()  

  /* 2.*********** Relative xpath :-
1. It always starts with middle of Dom structure.      
2. It starts with double forward slash (//). 
3. Relative Xpath syntax :- //tagname[@attributename = ‘value’]           
4. Example of relative xpath :-  //button[@id='openwindow'] 
await page.goto("https://www.letskodeit.com/Practice")
await page.locator("//button[@id='openwindow']").click(); // xpath locator example */

/* 3 *************** XPath Text() Function :-  
•	Xpath=//tagname[text()='UserID’] 

await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//a[text()='Forgot password?']").click(); //XPath Text() Function */

/* 4 *************** XPath starts-with() Function :-    */
// Used when attribute value keeps changing dynamically
/*In this method, the starting text of the attribute is matched to find the element whose attribute
value changes dynamically.  
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//a[starts-with(text(), 'Forgot')]").click();       */


/* 5 *************** XPath Contains() :-
1.Used when you want to find an element where an attribute or text contains a particular value. 
2.It is used when the value of any attribute changes dynamically.
3.The contain feature has an ability to find the element with partial text as shown in below XPath example.
4.//input[contains(@name ,'email’)] //a[contains(text(), 'Forgotten password?')]   
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//a[contains(text(),'pass')]").click();                  */




//6 ************     Xpath axes   **************
/* following axes : - Selects all elements in the document of the current node( )
  [UserID input box is the current node] 
  syntax Xpath=//*[@type='text']//following::input[1]      
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//input[@id='login1']//following::div[1]").click();           */
 

/*7  Ancestor axes :-  The ancestor axis selects all ancestor's element 
(grandparent, parent, etc.) of the current node.                           
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//input[@id='login1']//ancestor::div[1]").click();     */

/*8.child axes :- Whenever you want to fetch the children elements of current node that time you have 
to use child node. 
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
await page.locator("//div[@class='main-container']//child::input[1]").click();   */


/*9.Following sibbling axes :- Used to fetch current node brother & sister, Find the elements 
that are at the same level and come AFTER the current element.       
Syntax Following sibbling Xpath :-  =//tagname[@type='submit']//following-sibling::input             
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
await page.locator("(//div[@class='form-group'][1]//following-sibling::div)[5]").click()         */


/*10.Parent xpath axes :- Go one level UP from the current element and find its direct parent.
Selects the parent of the current node.  
Syntax parent Xpath=//tagname[@id='rt-feature']//parent::div      
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
await page.locator("(//form[@name='loginform']//parent::div)[1]").click();   */

/*11.Descendant xpath axes :- Go inside the current element and find elements of child & grandchild*/
await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
await page.locator("//div[@class='form-group'][1]//descendant::div").click();  



}
xpathExample()
//25:54