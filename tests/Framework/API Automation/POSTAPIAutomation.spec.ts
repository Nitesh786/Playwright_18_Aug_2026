import { test, expect, request } from '@playwright/test'; // Import test and expect functions
test('Verify POST API to create booking id', async ({ request }) => // Get the API request fixture from Playwright
{
    const url = 'https://restful-booker.herokuapp.com/booking';// Store the GET API endpoint URL with booking ID 2
    const method = 'Post';// Store the HTTP request method in a variable
    const headers =  // Create an object to store request headers
    {
        Accept: 'application/json' //Tell the server that we expect a JSON response
    }
    const body =
    {
        firstname: "Nitesh",
        lastname: "Naik",
        totalprice: 20000,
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
    const response = await request.post(url, { headers ,data : body});//it sends your request payload to the server to create a new booking.
    console.log("====================== Response ==========================")// Print the Response heading
    console.log("response", response.status())// Print the HTTP response status code
    console.log("body", await response.json())// Convert the response body into JSON and print it
    expect(await response.ok()).toBeTruthy();// Verify that the response status is successful (200–299)

    const apiResponse = await response.json();//storing json response in variable
    expect(apiResponse.bookingid).not.toBeNull();//Verifying booking id is not null becuase each time new booking id is generated 
    expect(apiResponse.booking.firstname).toBe('Nitesh');//verifying firstname is  Nitesh 
    expect(apiResponse.booking.lastname).toBe('Naik');// Verifying lastname is Naik
    });// End the test case 