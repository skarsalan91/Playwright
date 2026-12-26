import { test, expect} from '@playwright/test';

var userid;

test('Get All users', async ({request})=>
    {
        const response = await request.get('https://reqres.in/api/users?page=1')
        console.log(await response.json())
        expect(response.status()).toBe(200)
    })

test('Create users', async ({request})=>
    {
           const response= await request.post('https://reqres.in/api/users',
            {
                data :{"first_name" : "john", "last_name" : "DOE"},
                headers:{"Accepts":"application/json"}
            }
           )
            console.log(await response.json())
            expect(response.status()).toBe(201)

            var res= await response.json()
            userid = res.id
})

test('Update users', async ({request})=>
    {
         const response= await request.put('https://reqres.in/api/users/'+userid,
            {
                data :{"first_name" : "johnah", "last_name" : "DOEH"},
                headers:{"Accepts":"application/json"}
            }
           )
            console.log(await response.json())
            expect(response.status()).toBe(200)

})

test('Delete users', async({request})=>
{
  const response= await request.delete('https://reqres.in/api/users/'+userid)
}
)