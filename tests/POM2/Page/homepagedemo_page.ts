import { Page, Locator } from '@playwright/test';

export class Homepage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProductToCart(productName: string) {
    const count = await this.productCards.count();

    for (let i = 0; i < count; i++) {
      const name = await this.productCards
        .nth(i)
        .locator('.inventory_item_name')
        .textContent();

      if (name?.trim() === productName) {
        await this.productCards
          .nth(i)
          .getByRole('button', { name: 'Add to cart' })
          .click();
        break;
      }
    }
  }
}