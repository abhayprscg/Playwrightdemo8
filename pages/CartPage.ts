import { Page } from '@playwright/test';

export class CartPage {

  readonly page: Page;

  readonly productNames;
  readonly checkoutButton;
  readonly pageTitle;

  constructor(page: Page) {
    this.page = page;

    this.productNames = page.locator('.cart_item .inventory_item_name');
    this.checkoutButton = page.locator('#checkout');
    this.pageTitle = page.locator('.title');

  }

  async checkout() {
    await this.checkoutButton.click();
  }
}