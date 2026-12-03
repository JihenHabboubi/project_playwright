// @ts-check
import { test, expect } from '@playwright/test';
import { NotePage } from '../pages/NotePage';

test.describe('testing note', () => {

  test.beforeEach(async ({ page }) => {
    // Bloquer les ressources inutiles
    await page.route("**/*", (route) => {
      const url = route.request().url();
      if (
        url.includes("ads") || // Bloquer les pubs
        url.includes("socket.io") || // Bloquer les connexions socket.io
        url.includes("analytics") // Bloquer Google Analytics
      ) {
        route.abort(); // Stopper la requête
      } else {
        route.continue(); // Continuer pour les autres requêtes
      }
    });
    const notespages = new NotePage(page);
    await notespages.NavigateToRegistration();
    //await page.goto('https://practice.expandtesting.com/notes/app');
  });

  test.afterEach(async ({ page }) => {

    //await page.close();
  })
  test.describe('authenticate with user1', () => {
    test.use({ storageState: 'playwright/.auth/user.json', });
    test('create note', async ({ page }) => {
      const notespages = new NotePage(page);
      await notespages.CreateNote('create 1st POM note', 'my first POM note', "Work", true);

      const titletext = await notespages.getFirstNoteTitle();
      await expect(titletext).toEqual('create 1st POM note');

      await notespages.getFirstNoteSwitchColor("rgb(0, 0, 255)");
      await notespages.closeAll();
    })
  })

  test.describe('authenticate with user2', () => {
    test.use({ storageState: 'playwright/.auth/user2.json' });
    test('delete note', async ({ page }) => {
      const notespages = new NotePage(page);
      await notespages.CreateNote('create 2st POM note', 'my second POM note', "Work", true);
      await notespages.deleteFirstNote();

      const NoNotemsg = await notespages.getNoNoteMessage();
      await expect(NoNotemsg).toEqual("You don't have any notes in all categories");
      await notespages.closeAll();


    })
  })

})



/* await page.getByTestId('add-new-note').click();
await page.getByTestId('note-category').selectOption('Work');
await page.getByTestId('note-completed').check();
await page.getByTestId('note-title').fill('first note');
await page.getByTestId('note-description').fill('this is my first note added')
await page.getByTestId('note-submit').click();
 
const titletext= await page.getByTestId('note-card').nth(0).getByTestId('note-card-title').innerText();
await expect(titletext).toEqual('first note');
await expect(page.getByTestId('note-card').nth(0).getByTestId('toggle-note-switch')).toHaveCSS('background-color', "rgb(0, 0, 255)");  


await page.getByTestId('add-new-note').click();
await page.getByTestId('note-category').selectOption('Work');
await page.getByTestId('note-completed').check();
await page.getByTestId('note-title').fill('first note');
await page.getByTestId('note-description').fill('this is my first note added')
await page.getByTestId('note-submit').click();
 
await page.getByTestId('note-delete').first().click();
await page.getByTestId('note-delete-confirm').click();  
 
await expect(page.getByTestId('no-notes-message')).toContainText("You don't have any notes in all categories");*/