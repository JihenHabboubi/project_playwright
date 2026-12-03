// @ts-check
import { test, expect, request } from '@playwright/test';

let Token;

test.beforeEach(async({request})=>{

    const response = await request.post('https://practice.expandtesting.com/notes/api/users/login', 
        {
        data: {
            email:	"admin123456@gmail.com",
            password:	"123456"
        }
    })
    
    console.log(await response.json());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('message', 'Login successful');
    
    Token = await responseBody.data.token;
    console.log(Token);
})

test('test note with API GET request', async({request})=>{
const responseGet = await request.get('https://practice.expandtesting.com/notes/api/notes',
    {
    headers: {
        'X-Auth-Token': Token
    }

})


expect(responseGet.ok()).toBeTruthy();
expect(responseGet.status()).toBe(200);

const responseBodyGet= await responseGet.json();
console.log(responseBodyGet);
})


test('update note with API PUT request', async({request})=>{
    const responsePut = await request.put('https://practice.expandtesting.com/notes/api/notes/6aedc6d21acec30296fac585',
        {
            headers: {
                'X-Auth-Token': Token
            },
            data: {
                category:  "Personal",
                completed: false,
                description: "this is my first note added, update487",
                title: "first note update325"
            }
        
        })  

        expect(responsePut.ok()).toBeTruthy();
        expect(responsePut.status()).toBe(200);
        
        const responseBodyPut= await responsePut.json();
        console.log(responseBodyPut);

        expect(responseBodyPut.data).toHaveProperty("category","Personal");
        expect(responseBodyPut.data).toHaveProperty("completed", false);

})

test('delete note with API DELETE request', async({request})=>{ 
    const responseCreate = await request.post('https://practice.expandtesting.com/notes/api',
        {
            headers: {
                'X-Auth-Token': Token
            },
            data: {
                category:  "Personal",
                completed: false,
                description: "this is my first note added, updat478459",
                title: "first note updat478459"
            }
        
        }); 

        expect(responseCreate.ok()).toBeTruthy();
        expect(responseCreate.status()).toBe(200);
        
        const responseBody= await responseCreate.json();
        console.log(responseBody);
        const noteID= responseBody.data.id;


        const responseDelete = await request.delete('https://practice.expandtesting.com/notes/api/notes/{noteID}', 
            {
                headers: {
                    'X-Auth-Token': Token
                }
        });

        expect(responseDelete.ok).toBeTruthy();
        expect(responseDelete.status()).toBe(200);
        const responseBodyDelete= await responseDelete.json();
        expect(responseBodyDelete).toHaveProperty("message", "Note successfully deleted");
        

})