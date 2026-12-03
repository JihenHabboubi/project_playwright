import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');
const authFile2 = path.join(__dirname, '../playwright/.auth/user2.json');


setup('authenticate user1', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  await page.goto('https://practice.expandtesting.com/notes/app');
  await page.getByRole('link', {name: 'Login'}).click();
  await page.getByTestId('login-email').fill('admin123456@gmail.com');
  await page.getByTestId('login-password').fill('123456');
  await page.getByTestId('login-submit').click();

  await expect(page.getByTestId('home')).toBeVisible();

  // End of authentication steps.

  await page.context().storageState({ path: authFile });
});

setup('authenticate user2', async ({ page }) => {
    // Perform authentication steps. Replace these actions with your own.
    await page.goto('https://practice.expandtesting.com/notes/app');
    await page.getByRole('link', {name: 'Login'}).click();
    await page.getByTestId('login-email').fill('admin789456@gmail.com');
    await page.getByTestId('login-password').fill('789456');
    await page.getByTestId('login-submit').click();
  
    await expect(page.getByTestId('home')).toBeVisible();
  
    // End of authentication steps.
  
    await page.context().storageState({ path: authFile2 });
  });