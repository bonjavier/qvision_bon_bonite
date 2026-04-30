import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navegar() {
    await this.page.goto('/');
    await this.cerrarCookies();
  }

  async clickCuenta() {
    await this.page.goto('/mi-cuenta/', { waitUntil: 'domcontentloaded' });
  }

  async irAZapatos() {
    await this.page.goto('/categoria-producto/zapatos-mujer/', { waitUntil: 'domcontentloaded' });
  }

  async irABolsos() {
    await this.page.goto('/categoria-producto/bolsos-mujer/', { waitUntil: 'domcontentloaded' });
  }

  async irACinturones() {
    await this.page.goto('/categoria-producto/cinturones-mujer/', { waitUntil: 'domcontentloaded' });
  }

  async irAAccesorios() {
    await this.page.goto('/categoria-producto/accesorios-mujer/', { waitUntil: 'domcontentloaded' });
  }

  async irAOutlet() {
    await this.page.goto('/categoria-producto/outlet/', { waitUntil: 'domcontentloaded' });
  }
}
