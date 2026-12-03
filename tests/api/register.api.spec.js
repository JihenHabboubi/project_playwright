// @ts-check
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test create an account "register" with API post request', async({request})=>{


    const response = await request.post('https://practice.expandtesting.com/notes/api/users/register', 
        {
        data: {
            email:	faker.internet.email(),
            name:	faker.person.fullName(),
            password:	"741258"
        }});

    
    console.log(await response.json());
    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(201);


    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('message', 'User account created successfully');

})

