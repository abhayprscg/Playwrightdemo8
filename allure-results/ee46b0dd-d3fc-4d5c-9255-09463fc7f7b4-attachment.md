# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shadowDOM.spec.ts >> Nested Shadow DOM
- Location: tests\shadowDOM.spec.ts:22:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('outer-component').locator('inner-component').getByRole('button', { name: 'Submit' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e7]: This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.
  - paragraph [ref=e8]: هذا النطاق مُخصص للاستخدام في أمثلة التوثيق دون الحاجة إلى إذن. هذه ليست خدمة، يُرجى تجنب الاعتماد عليها لأغراض الاختبار والمراقبة.
  - paragraph [ref=e9]: 该域名仅用于文档示例，无需获得许可。这并非一项服务，请勿将其用于测试和监控目的。
  - paragraph [ref=e10]: L’usage de ce domaine est réservé à des exemples de documentation, sans autorisation préalable. Il ne s’agit pas d’un service ; son utilisation à des fins de test ou de surveillance est à éviter.
  - paragraph [ref=e11]: Данный домен предназначен для использования в примерах документации без необходимости получения предварительного разрешения. Это не сервис; не рекомендуется его использование для тестирования и мониторинга.
  - paragraph [ref=e12]: Este dominio está destinado al uso en ejemplos de documentación sin necesidad de permiso. Esto no es un servicio; evitar utilizarlo para realizar pruebas o monitoreos.
  - link "Learn more" [ref=e13] [cursor=pointer]:
    - /url: https://iana.org/help/example-domains
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test('Testing Shadow DOM using user-facing locators', async ({ page }) => {
  4  |   await page.goto('https://practice.expandtesting.com/shadowdom');
  5  |   const shadowButton = page.getByRole('button', { name: /This button is inside a Shadow DOM/i });
  6  |   await expect(shadowButton).toBeVisible();
  7  |   });
  8  | 
  9  | 
  10 |    //Shadow Host + Child Element
  11 | test('Locate element through shadow host', async ({ page }) => {
  12 |   await page.goto('https://practice.expandtesting.com/shadowdom');
  13 | 
  14 |   const shadowHost = page.locator('#shadow-host');
  15 |   const button = shadowHost.locator('button');
  16 | 
  17 |   await expect(button).toBeVisible();
  18 | });
  19 | 
  20 | 
  21 | //Nested Shadow DOM Example
  22 | test('Nested Shadow DOM', async ({ page }) => {
  23 |   await page.goto('https://example.com');
  24 | 
  25 |   const nestedButton = page
  26 |     .locator('outer-component')
  27 |     .locator('inner-component')
  28 |     .getByRole('button', { name: 'Submit' });
  29 | 
> 30 |   await nestedButton.click();
     |                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  31 | });
```