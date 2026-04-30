import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async seleccionarPrimerProducto() {
    await this.page.locator('.bg-bb-product-gray > .relative').first().click();
  }

  async comprarAhora() {
    await this.page.getByRole('link', { name: 'Comprar Ahora' }).click();
  }
}
