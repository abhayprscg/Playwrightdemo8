import {test, expect } from '@playwright/test';

/*
page.getByRole()
page.getByText()
page.getByLable()
page.getByPlaceholder()
page.getByAltText()
page.getByTitle()
page.getByTestId()
*/

test('getByRole example', async ({ page }) => {

await page.goto('https://demoqa.com/text-box');

await page.getByRole('button', { name: 'Submit' }).click();

//await page.getByText('Submit').click();
});


test('getByText example', async ({ page }) => {

await page.goto('https://demoqa.com/text-box');

await page.getByText('Buttons').click();

});


//Locating Elements by Label

test('getByLabel example', async ({page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');
     await page.getByLabel('Male', { exact: true }).click();

 });

//Locating Elements By Placeholder
 test('getByPlaceholder example', async ({ page }) => { 

    await page.goto('https://demoqa.com/text-box');
     await page.getByPlaceholder ('Full Name').fill('Jimi');
     await page.pause();
      await page.getByPlaceholder('name@example.com').fill('jimi@example.com');

 }); 

//getBy AltText
test('Locating Elements By Alt Text', async ({ page }) => { 
    
    await page.goto("https://demoqa.com/"); 
    const logo = page.getByAltText('Selenium Online Training');
    await expect(logo).toBeVisible();
    
 });



//page.getByTitle() https://demoqa.com/checkbox

//<span title="Downloads">Add</span>

//await page.getBylitle('Downloads').click();



//get by test idto locate an element based on its data-testid attribute.

//<button data-testid="directions">Itinéraire</button>

//await page.getByTestId('directions').click();




