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

        
    const Deleterequest = await request.delete('https://restful-booker.herokuapp.com/booking/'+BookingId,
        {headers:{"Content-Type": "application/json", "Cookie":"token=" +authToken}}) 

    //     const jsonDeleterequest = await Deleterequest.json()
    // console.log(jsonDeleterequest);
        const deleteRequestStatus = Deleterequest.status()
        const deleteRequestStatusText = Deleterequest.statusText()
    // expect(deleteRequestStatus).toBe(201)
    // expect(deleteRequestStatusText).toBe("Created")
    const getDeleted = await request.get('https://restful-booker.herokuapp.com/booking/' + BookingId);
    console.log(getDeleted.status())
    expect(getDeleted.status()).toBe(404);
    
    })