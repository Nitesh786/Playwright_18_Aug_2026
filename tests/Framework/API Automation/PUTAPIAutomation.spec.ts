import { test, expect, request } from '@playwright/test'; // Import test and expect functions
let token1 : string;// declared a global variable for token
test.beforeEach(async({request})=>
    {
        const url = 'https://restful-booker.herokuapp.com/auth';//Auth API to generate new token
    const method = 'Post';// Store the HTTP request method in a variable
    const headers =  // Create an object to store request headers
    {
        Accept: 'application/json' //Tell the server that we expect a JSON response
    }
    const body =
    {
        username: "admin", // admin username
        password: "password123", // password username
    }
    console.log("====================== Request ==========================") // Print the Request heading
    console.log("method            :", method)// Print the HTTP request method
    console.log("headers           :" , headers) // Print the request headers
    console.log("body              :" ,JSON.stringify(body),)//This converts your JavaScript object into a JSON-formatted string.
    const response = await request.post(url, { headers ,data : body});//it sends your request payload to the server to create a new booking.
    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it
    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)
    const apiResponse = await response.json();//storing json response in variable
    token1 = apiResponse.token;// fetching token from API response
    })
    

test('Verify PUT API to Update', async ({ request }) => // PUT the API request fixture from Playwright
{
    const url = 'https://restful-booker.herokuapp.com/booking/1';// Update the API endpoint URL with booking ID 1
    const method = 'Post';// Store the HTTP request method in a variable
    const headers =  // Create an object to store request headers
    {
        Accept: 'application/json', //Tell the server that we expect a JSON response
        'Content-Type' : 'application/json',//Tell the server that we expect a JSON content type
        'Cookie' : `token=${token1}` // used token1 global variable as evertime new token is generated
    }
    const body =
    {
        firstname: "Niteshh28",
        lastname: "Naikk1990",
        totalprice: 40000,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
    }
    console.log("====================== Request ==========================") // Print the Request heading
    console.log("method            :", method)// Print the HTTP request method
    console.log("headers           :" , headers) // Print the request headers
    console.log("body              :" ,JSON.stringify(body),)//This converts your JavaScript object into a JSON-formatted string.
    const response = await request.put(url, { headers ,data : body});//it sends your request payload to the server to create a new booking.
    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it
    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)

    const apiResponse = await response.json();//storing json response in variable
    expect(apiResponse.bookingid).not.toBeNull();//Verifying booking id is not null becuase each time new booking id is generated 
    expect(apiResponse.firstname).toBe('Niteshh28');//verifying firstname is  Niteshh28 
    expect(apiResponse.lastname).toBe('Naikk1990');// Verifying lastname is Naikk1990
    });// End the test case 