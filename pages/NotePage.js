// @ts-check
import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage';

exports.NotePage = class NotePage extends BasePage{
    /**
     * @param {import('playwright').Page} page
     */

    //define the Locator 
    constructor(page){
        // initiate page instance
        super(page);
        // locator add new note
        this.NoteCard = page.getByTestId('note-card');
        this.NoteaddButton = page.getByTestId('add-new-note');
        this.NoteCategorySelected = page.getByTestId('note-category');
        this.NoteCompletedButton = page.getByTestId('note-completed');
        this.NoteTitleInput = page.getByTestId('note-title');
        this.NoteDescriptionInput = page.getByTestId('note-description');
        this.NoteSubmit = page.getByTestId('note-submit');
        //locator delete note
        this.NoteDelete = page.getByTestId('note-delete');
        this.NoteConfirmDelete = page.getByTestId('note-delete-confirm');

        // locator for check
        this.NoNoteMessage = page.getByTestId('no-notes-message');
        this.toggleNoteSwitch = 'toggle-note-switch';
    };

    //define the Methods


    async CreateNote(Title, description, category="Work", completed=true){
        
        await this.NoteaddButton.click();
        await this.NoteCategorySelected.selectOption(category);
        if(completed)
            {
                await this.NoteCompletedButton.check();
            }
        await this.NoteTitleInput.fill(Title);
        await this.NoteDescriptionInput.fill(description);
        await this.NoteSubmit.click();
    }

    async getFirstNoteTitle(){
        return await this.NoteCard.nth(0).getByTestId('note-card-title').innerText();
    }

    async getFirstNoteSwitchColor(expectedColor){
        await expect(this.NoteCard.nth(0).getByTestId(this.toggleNoteSwitch)).toHaveCSS('background-color', expectedColor);
    }

    async deleteFirstNote(){
        await this.NoteDelete.first().click();
        await this.NoteConfirmDelete.click();
    }

    async getNoNoteMessage(){
        //await expect(this.NoNoteMessage).toContainText(expectedMessage);
        return await this.NoNoteMessage.innerText();
    }

    async closeAll(){
        await this.page.close();
    }
    
}