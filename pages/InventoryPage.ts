import { type Page, type Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly addBackpackButton: Locator;
  readonly sortDropdown: Locator;
  readonly firstProductName: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.sortDropdown = page.locator('.product_sort_container');
    this.firstProductName = page.locator('.inventory_item_name').first();
  }

    async addBackpackToCart(): Promise<void> {
      await this.addBackpackButton.click();                                      // click addBackpackButton
  }

async expectLoaded(): Promise<void> {
    await expect(this.title).toHaveText('Products');
  }

  async expectCartCount(count: string): Promise<void> {
    await expect(this.cartBadge).toHaveText(count);
  }

    async sortBy(optionValue: string): Promise<void> {
    await this.sortDropdown.selectOption(optionValue);
  }

}