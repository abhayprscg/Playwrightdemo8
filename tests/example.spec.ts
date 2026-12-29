import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  //for single test --
 await page.screenshot({path: 'title1.png'});
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test.only('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
 //await page.screenshot({path: 'title1.png'});
 //for full scrollable page
await page.screenshot({path: 'fullpage.png', fullPage:true});

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click({timeout:10000});
  //await page.pause();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  //for multiple test --
// await page.screenshot({path: 'screenshots/title2.png'});
});

//element-specific --
//await loginButton.screenshot({path:'button.png'});




// fixtures--browser, context, page, request

test('browser test', async({browser})=>{

  const context = await browser.newContext();
  const page = await browser.newPage();
  await page.goto("https://www.google.com");

});






// hooks - test.beforeEach, test.AfterEach, testbeforeAll, test.AfterAll

//grouping, tagging