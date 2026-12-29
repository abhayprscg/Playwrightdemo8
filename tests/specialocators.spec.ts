//chaining, filtering, first(), last, nth, And, or

//Locator chaining -- creating a locator from another locator to narrow the search scope.
  //first locate a parent element and then locate child elements inside it.


import {test, expect} from '@playwright/test'

// Chaining using getByPlaceholder
test('Fill user details using placeholder locators', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  const form = page.locator('#userForm');    

  await form.getByPlaceholder('Full Name').fill('Jimi');
  await form.getByPlaceholder('name@example.com').fill('jimi@test.com'); //fill for to fill the value

  await expect(page.locator('#userName')).toHaveValue('Jimi'); // tohavevalue for asserstion
  await expect(page.locator('#userEmail')).toHaveValue('jimi@test.com');
});

// Chaining using filter
test('Chaining using filter', async ({ page }) => {
await page.goto('https://demoqa.com/buttons');
const button = page.locator('button').filter({hasText: 'Double Click Me'});
await button.dblclick();
await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
});



// Using and()
test('Fill name and email using combined locators with and()', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  const fullName = page.getByPlaceholder('Full Name')
                  .and(page.locator('#userName'));

  const emailTextbox = page.getByPlaceholder('name@example.com')
                       .and(page.locator('#userEmail'));

  await fullName.fill('Jimi');
  await emailTextbox.fill('jimi@test.com');

  await expect(fullName).toHaveValue('Jimi');
  await expect(emailTextbox).toHaveValue('jimi@test.com');
});

// Using or()
test('Verify either Name or Email textbox is visible using or()', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  const fullName = page.locator('#userName');
  const email = page.locator('#userEmail');

  await expect(fullName.or(email).first()).toBeVisible();
  await expect(fullName).toBeVisible();
});


test('Demonstrate first, last and nth', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Locator matches ALL product names
  const products = page.locator('.inventory_item_name');

  const allproducts = await products.allTextContents();
  console.log('Products: ',allproducts );
 
  // Total number of products
  console.log('Total products:', await products.count());
  
  // First product
  console.log('First product:', await products.first().textContent());

  // Third product
  console.log('Third product:', await products.nth(2).textContent());

  // Last product
  console.log('Last product:', await products.last().textContent());

});


