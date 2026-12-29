import { Page } from '@playwright/test';

export class CheckoutPage {

  readonly page: Page;

  readonly firstName;
  readonly lastName;
  readonly postalCode;
  readonly continueButton;
  readonly finishButton;
  readonly completeMessage;
  readonly pageTitle;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
    this.completeMessage = page.locator('.complete-header');
    this.pageTitle = page.locator('.title');
  }

  async enterCustomerDetails(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }
}