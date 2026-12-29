# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: multicsv.spec.ts >> Login with locked_out_user
- Location: tests\multicsv.spec.ts:17:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en">…</html>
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
  2  | import fs from 'fs';
  3  | import { parse } from 'csv-parse/sync';
  4  | 
  5  | // Read CSV file
  6  | const csvData = fs.readFileSync('utils/multicsv.csv','utf-8');
  7  | 
  8  | // Parse CSV
  9  | const data = parse(csvData, {
  10 |   columns: true,
  11 |   skip_empty_lines: true
  12 | }) as Array<{username: string; password: string}>;
  13 | 
  14 | // Create test for each CSV row
  15 | for (const user of data) {
  16 | 
  17 |   test(`Login with ${user.username}`, async ({ page }) => {
  18 | 
  19 |     await page.goto('https://www.saucedemo.com');
  20 |     await page.locator('#user-name').fill(user.username);
  21 |     await page.locator('#password').fill(user.password);
  22 |     await page.locator('#login-button').click();
  23 | 
> 24 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  25 | 
  26 |   });
  27 | 
  28 | }
```