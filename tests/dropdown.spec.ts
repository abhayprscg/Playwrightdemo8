import{test,expect} from "@playwright/test"

test('Dropdown By Visible Text', async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
    //await page.locator('#oldSelectMenu').selectOption({label: 'Purple'}); //using label
   // await page.locator('#oldSelectMenu').selectOption('5');
    await page.locator('#oldSelectMenu').selectOption({index:2}); 
    await page.pause()
  //  await expect(page.locator('#oldSelectMenu')).toHaveValue('4');
});