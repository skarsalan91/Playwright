    import {test, expect} from '@playwright/test';

    test('test to generate the token, Generate Data and update Data', async ({request})=>
    {
        const authdata = {"username" : "admin","password" : "password123"}
        const APIResponse = await request.post('https://restful-booker.herokuapp.com/auth', 
            {headers:{"Content-Type": "application/json"},data:authdata})

        const jsonresponse = await APIResponse.json();
        const authToken = jsonresponse.token
        console.log("Token is " + authToken)
       

        const Bookingdata = {
        "firstname" : "Jim",
        "lastname" : "Brown",
        "totalprice" : 111,
        "depositpaid" : true,
        "bookingdates" : {
            "checkin" : "2018-01-01",
            "checkout" : "2019-01-01"
        },
        "additionalneeds" : "Breakfast"
    }

    const BookingDataRequest = await request.post('https://restful-booker.herokuapp.com/booking',
        {headers:{"Content-Type": "application/json"},data:Bookingdata})

    const BookingJsonResponse = await BookingDataRequest.json()
    console.log(BookingJsonResponse);
    const BookingId = BookingJsonResponse.bookingid
    console.log("Booking Id is " +BookingId)

        const Patchdata = { "firstname" : "Arsalan", "lastname" : "Shaikh"}
    const Patchrequest = await request.patch('https://restful-booker.herokuapp.com/booking/'+BookingId,
        {headers:{"Content-Type": "application/json", "Cookie":"token=" +authToken},data:Patchdata }) 

        const jsonPatchrequest = await Patchrequest.json()
        console.log(jsonPatchrequest);
    })