# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: multiexcel.spec.ts >> Login with locked_out_user
- Location: tests\multiexcel.spec.ts:14:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    20 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": locked_out_user
    - textbox "Password": secret_sauce
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Sorry, this user has been locked out."
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import * as XLSX from 'xlsx';
  3  | 
  4  | const workbook = XLSX.readFile('./utils/multiexcel.xlsx');
  5  | const sheet = workbook.Sheets[workbook.SheetNames[0]];
  6  | 
  7  | const data = XLSX.utils.sheet_to_json<{
  8  |   username: string;
  9  |   password: string;
  10 | }>(sheet);
  11 | 
  12 | for (const user of data) {
  13 | 
  14 |   test(`Login with ${user.username}`, async ({ page }) => {
  15 | 
  16 |     await page.goto('https://www.saucedemo.com');
  17 | 
  18 |     await page.locator('#user-name').fill(user.username);
  19 |     await page.locator('#password').fill(user.password);
  20 |     await page.locator('#login-button').click();
> 21 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html",{timeout: 10000});
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  22 | 
  23 |   });
  24 | 
  25 | }
  26 | 
  27 | 
```