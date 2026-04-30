import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(documento: string, password: string) {
    await this.page.goto('/mi-cuenta/', { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('textbox', { name: 'Número de cédula Obligatorio' }).fill(documento);
    await this.page.getByRole('textbox', { name: 'Contraseña  Obligatorio' }).fill(password);
    await this.page.getByRole('button', { name: 'Iniciar Sesión' }).click();
  }

}
