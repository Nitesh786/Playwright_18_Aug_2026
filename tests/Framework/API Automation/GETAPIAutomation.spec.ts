import { test, expect, request } from '@playwright/test'; // Import test and expect functions
test('Verify GET API Automation', async ({ request }) => // Get the API request fixture from Playwright
{
    const url = 'https://restful-booker.herokuapp.com/booking';// Store the GET API endpoint URL in a variable
    const method = 'Get';// Store the HTTP request method in a variable
    const headers = // Create an object to store request headers
    {
        Accept: 'application/json' //Tell the server that we expect a JSON response
    }

    console.log("====================== Request ==========================") // Print the Request heading
    console.log("method", method)// Print the HTTP request method
    console.log("headers", headers) // Print the request headers

    const response = await request.get(url, { headers });// Send GET request and store the response

    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it

    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)
    //expect(await response.json()).not.toBeNull();// Verify that the response body is not null
    //expect ((await response.json()).bookingid).not.toBeNull();// Verify that in response bookingid is not null

const body = (await response.json());//  Convert the API response into JSON and store it in body
expect (await body[1].bookingid).toBe(1)//Verify that the first booking ID is equal to 1
}); // End the test case 

// ******************* GET API Path Parameter *********************************88
test('Verify GET API Single booking id Path parameter', async ({ request }) => // Get the API request fixture from Playwright
{
    const url = 'https://restful-booker.herokuapp.com/booking/2';// Store the GET API endpoint URL with booking ID 2
    const method = 'Get';// Store the HTTP request method in a variable
    const headers =  // Create an object to store request headers
    {
        Accept: 'application/json' //Tell the server that we expect a JSON response
    }

    console.log("====================== Request ==========================") // Print the Request heading
    console.log("method", method)// Print the HTTP request method
    console.log("headers", headers) // Print the request headers

    const response = await request.get(url, { headers });// Send GET request and store the response

    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it

    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)

    const body = (await response.json());// Convert the API response into JSON and store it in body
expect (await body.firstname).toBe("Jim")// Verify that the booking first name is Jim
expect (await body.lastname).toBe("Jackson")// Verify that the booking last name is Jackson
expect (await body.totalprice).toBe(120)// Verify that the booking total price is 120
});// End the test case 

// ************************     GET API Query  Parameter   **********************************************
test('Verify GET API Query parameter', async ({ request }) => // Get the API request fixture from Playwright
{
    const url = 'https://reqres.in/api/users?page=2';// Store the GET API endpoint URL with booking ID 2
    const method = 'Get';// Store the HTTP request method in a variable
    const headers =  // Create an object to store request headers
    {
        Accept: 'application/json' //Tell the server that we expect a JSON response
    };
    const params = // Create an object to store query parameters
    {
        page : 2 // Specify page number 2 as the query parameter
    }
    console.log("====================== Request ==========================") // Print the Request heading
    console.log("method", method)// Print the HTTP request method
    console.log("headers", headers) // Print the request headers
    const response = await request.get(url, { headers,params });// Send GET request and store the response

    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it

    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)

    const body = (await response.json());// Convert the API response into JSON and store it in body
expect (await body.page).toBe(2)// Verify that the page is 2
expect (await body.total).toBe(12)// Verify that the total is 12
expect (await body.data[0].email).toBe("michael.lawson@reqres.in")// Verify that the email is michael.lawson@reqres.in
});// End the test case 
