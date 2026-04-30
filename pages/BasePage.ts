import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async cerrarCookies() {
    const btnAceptar = this.page.getByRole('button', { name: 'Aceptar todo' });
    if (await btnAceptar.isVisible()) {
      await btnAceptar.click();
    }
  }

  async scrollAlFooterYVolver() {
    await this.page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await this.page.waitForFunction(() => window.scrollY > 0);
    await this.page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await this.page.waitForFunction(() => window.scrollY === 0);
  }

  async cerrarSesion() {
    await this.page.goto('/mi-cuenta/', { waitUntil: 'load' });
    const logoutHref = await this.page.evaluate(() => {
      const link = Array.from(document.querySelectorAll('a')).find(a => a.href.includes('customer-logout'));
      return link?.href ?? null;
    });
    if (logoutHref) {
      await this.page.goto(logoutHref);
    }
  }
}
