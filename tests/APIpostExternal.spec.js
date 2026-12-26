import {test, expect} from '@playwright/test'
import fs from 'fs'

test('test the post API with external file', async ({request})=>

    {
const Filedata = fs.readFileSync("./testdata/booking.json")
const booking = JSON.parse(Filedata)

    const APIPostrequest = await request.post("https://restful-booker.herokuapp.com/booking",
        {
            headers:{"Content-Type": "application/json"}, 
            data:booking
        });

    const JsonResponse =await  APIPostrequest.json()
    console.log(JsonResponse)
    })