    import {test, expect} from '@playwright/test';

    test('test the post API', async ({request})=>

    {
        const authdata = {"username" : "admin","password" : "password123"}
        const PostRequest = await request.post('https://restful-booker.herokuapp.com/auth', 
            {headers:{"Content-Type": "application/json"},data:authdata})
        console.log(await PostRequest.json())
        expect(PostRequest.token).not.toBeNull()
 
    })

      test('test the post API with Data', async ({request})=>

    {
        const Bookingdata = {
    "firstname" : "Tommy",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
        
        const PostRequestdata = await request.post('https://restful-booker.herokuapp.com/booking', 
        {headers:{"Content-Type": "application/json"},data:Bookingdata})
         const JsonResponse = await PostRequestdata.json()
         console.log(JsonResponse)
        expect(JsonResponse.booking.firstname).toBe("Tommy")
        expect(JsonResponse.booking.lastname).toBe("Brown")
        expect(JsonResponse.booking.totalprice).toBe(111)
        expect(JsonResponse.booking.depositpaid).toBe(true)
        expect(JsonResponse.booking.bookingdates.checkin).toBe("2018-01-01")
        expect(JsonResponse.booking.bookingdates.checkout).toBe("2019-01-01")
        expect(JsonResponse.booking.additionalneeds).toBe("Breakfast")

    })