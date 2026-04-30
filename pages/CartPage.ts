import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async irAlCarrito() {
    await this.page.goto('/carrito/');
  }

  async finalizarCompra() {
    await this.page.getByRole('link', { name: 'Finalizar compra' }).click();
  }
}
