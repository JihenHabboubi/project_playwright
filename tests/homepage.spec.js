// @ts-check
import { test, expect } from '@playwright/test';
//You can reset storage state in a test file to avoid authentication that was set up for the whole project.
test.use({ storageState: { cookies: [], origins: [] } });  


test.describe('verify homepage', ()=> {

  test.beforeEach(async({page})=>{
    console.log('single test started');
    await page.goto('https://practice.expandtesting.com/notes/app/');
  })

  test.afterEach(async({page})=>{
    console.log('single test completed');
    await page.close();
  })

  test.beforeAll(async() => {
    console.log('all test started');
  })

  test.afterAll(async() => {
    console.log('all test finished');
  })

  test('verify welcome', async ({page}) => {
    console.log('verify welcome');
    await expect(page).toHaveTitle('Notes React Application for Automation Testing Practice');
    await expect(page.getByRole('heading', { name: 'Welcome to Notes App' })).toBeVisible();
  });
  
  test('verify redirected to registration page', async ({ page }) => {
    console.log('verify redirected to registration page');
    await page.getByTestId('open-register-view').click();
    await expect(page).toHaveURL('https://practice.expandtesting.com/notes/app/register')
  });
  
  

  


})

