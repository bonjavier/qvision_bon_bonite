import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async clickMostrarFormulario() {
    const btn = this.page.locator('#show_register');
    await btn.waitFor({ state: 'visible' });
    await btn.click();
    await this.page.getByRole('textbox', { name: 'Número de cédula  Obligatorio' }).waitFor({ state: 'visible' });
  }

  async llenarCedula(cedula: string) {
    await this.page.getByRole('textbox', { name: 'Número de cédula  Obligatorio' }).fill(cedula);
  }

  async llenarNombre(nombre: string) {
    await this.page.locator('#first_name').fill(nombre);
  }

  async llenarApellido(apellido: string) {
    await this.page.locator('#last_name').fill(apellido);
  }

  async llenarEmail(email: string) {
    await this.page.getByRole('textbox', { name: 'Dirección de correo electró' }).fill(email);
  }

  async llenarPassword(password: string) {
    await this.page.getByRole('textbox', { name: 'Contraseña  Obligatorio', exact: true }).fill(password);
  }

  async llenarConfirmarPassword(password: string) {
    await this.page.getByRole('textbox', { name: 'Confirmar contraseña' }).fill(password);
  }

  async aceptarCheckboxes() {
    await this.page.getByRole('checkbox', { name: 'Quiero recibir información' }).check();
    await this.page.getByRole('checkbox', { name: 'Autorizo el tratamiento de' }).check();
  }

  async clickRegistrarse() {
    const btn = this.page.getByRole('button', { name: 'Registrarme' });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
  }

  async verificarRegistroExitoso(nombre: string) {
    const primerNombre = nombre.split(' ')[0];
    await expect(this.page.getByRole('heading', { name: `Hola, ${primerNombre}.`, level: 3 })).toBeVisible();
  }
}
