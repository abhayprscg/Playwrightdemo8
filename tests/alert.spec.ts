import { test, expect } from '@playwright/test';

//handling simple alert
test('DemoQA Simple Alert Example', async ({ page }) => {

  await page.goto('https://demoqa.com/alerts');
  

  page.on('dialog', async popup => {

  // expect(popup.type()).toBe('alert');
  // expect(popup.message()).toBe('You clicked a button');

    await popup.accept(); // Click OK
  });

  await page.locator('#alertButton').click();

});

//handling timer alert
test('DemoQA Timer Alert Example', async ({ page }) => {
  await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async popup => {
      await page.pause();
    console.log(`Timer Alert Message: ${popup.message()}`);
    await popup.accept();
  });

  // Trigger the alert that takes 5 seconds to show up
  await page.pause();
  await page.locator('#timerAlertButton').click();

 
});

//handling confirmation box 
test('DemoQA Confirmation Box - Dismiss Example', async ({ page }) => {
  await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toBe('Do you confirm action?');
    await dialog.dismiss(); 
  });

  await page.locator('#confirmButton').click();

    await expect(page.locator('#confirmResult')).toHaveText('You selected Cancel');
});

//handling prompt -- test.only execute only one file
test('DemoQA Prompt Box Example', async ({ page }) => {
  await page.goto('https://demoqa.com/alerts');

  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('prompt');
    expect(dialog.message()).toBe('Please enter your name');
    
    // Type text into the prompt box and click OK
    await dialog.accept('Playwright Automation');
    
  });

  await page.locator('#promtButton').click();

   await expect(page.locator('#promptResult')).toHaveText('You entered Playwright Automation');
   const text =await page.locator('#promptResult').textContent();
   console.log(text);
});




