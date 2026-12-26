    import {test, expect} from '@playwright/test';

    test('to test POST API', async({request}) =>
    {
        const authdata = {"username" : "admin", "password" : "password123"}

    const RequestPost = await request.post('https://restful-booker.herokuapp.com/auth',
    {headers:{'Content-Type': 'application/json'}, data:authdata});
    console.log(await RequestPost.json());
    console.log(await RequestPost.status());
    expect(RequestPost.token).not.toBeNull();

    })

    test('to test POST API with booking id', async({request}) =>
    {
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

    const RequestPost = await request.post('https://restful-booker.herokuapp.com/booking',
    {headers:{'Content-Type': 'application/json'}, data:Bookingdata});
    const respJson = await RequestPost.json();
    console.log(respJson);
    console.log(RequestPost.status());
   // expect(RequestPost.bookingid).not.toBeNull();
    expect(respJson.booking.firstname).toBe("Jim")
    expect(respJson.booking.lastname).toBe("Brown")


})
