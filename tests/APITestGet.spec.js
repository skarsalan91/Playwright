    import {test, expect} from '@playwright/test';

    test('to test the API automation', async ({request}) =>
        {
    const getReq = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    //console.log(await getReq.json())

    //const respheader = getReq.headers()
    //console.log(respheader)
//     const respheaderArray = getReq.headersArray()
// console.log(respheaderArray)
            const respJson = await getReq.json()
            const RespStatus = getReq.status()
            const RespStatustext = getReq.statusText()
            console.log(RespStatus)
            expect(RespStatus).toBe(200)
            expect(RespStatustext).toBe('OK')

            expect(respJson).toHaveProperty("id", 1)
            expect(respJson).toHaveProperty("title", "sunt aut facere repellat provident occaecati excepturi optio reprehenderit")
            expect(respJson.body).toContain("quia et suscipit")

        })