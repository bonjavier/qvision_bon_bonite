import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { DatosEnvio } from '../utils/dataGenerator';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verificarResumenPedido() {
    await expect(this.page.locator('#step1').getByRole('heading', { name: 'Subtotal' })).toBeVisible();
    await expect(this.page.locator('#step1').getByRole('heading', { name: 'Descuento' })).toBeVisible();
    await expect(this.page.locator('#step1').getByRole('heading', { name: 'Envío' })).toBeVisible();
    await expect(this.page.locator('#step1').getByRole('heading', { name: 'Total', exact: true })).toBeVisible();
  }

  async continuarConDatosGuardados() {
    await this.page.getByRole('button', { name: 'Continuar' }).click();
  }

  async llenarDatosEnvio(datos: DatosEnvio) {
    await this.page.getByRole('textbox', { name: 'Teléfono fijo o celular' }).fill(datos.telefono);

    await this.page.getByRole('textbox', { name: 'Colombia' }).click();
    await this.page.getByRole('option', { name: 'Colombia' }).click();

    await this.page.getByRole('textbox', { name: 'Antioquía' }).click();
    await this.page.getByRole('option', { name: datos.departamento }).click();

    await this.page.locator('#select2-billing_city-container').click();
    await this.page.getByRole('option', { name: datos.ciudad }).click();

    await this.page.getByRole('textbox', { name: 'Dirección', exact: true }).fill(datos.direccion);
    await this.page.getByRole('textbox', { name: 'Código postal / ZIP (opcional)' }).fill(datos.codigoPostal);
    await this.page.getByRole('textbox', { name: 'Notas del pedido (opcional)' }).fill(datos.notas);
  }

  async verificarResumenOrden() {
    await expect(this.page.locator('#order_review').getByRole('heading', { name: 'Subtotal' })).toBeVisible();
    await expect(this.page.locator('#order_review').getByRole('heading', { name: 'Descuento' })).toBeVisible();
    await expect(this.page.locator('#order_review').getByRole('heading', { name: 'Envío', exact: true })).toBeVisible();
    await expect(this.page.locator('#order_review').getByRole('heading', { name: 'Total', exact: true })).toBeVisible();
  }

  async aceptarCheckboxes() {
    await this.page.getByRole('checkbox', { name: 'Quiero recibir información' }).check();
    await this.page.getByRole('checkbox', { name: 'Autorizo el tratamiento de' }).check();
  }

  async realizarPedido() {
    await this.page.getByRole('button', { name: 'Realizar el pedido' }).click();
  }

  async verificarPaginaPago() {
    await expect(this.page.getByRole('heading', { name: 'Finalizar compra' })).toBeVisible();
    await expect(this.page.getByText('Número de pedido:')).toBeVisible();
    await expect(this.page.getByText('Total: $')).toBeVisible();
    await expect(this.page.getByText('Método de pago: Wompi')).toBeVisible();
  }

  async pagarConWompi() {
    await this.page.getByRole('button', { name: 'Paga con Wompi' }).click();
    const closeBtn = this.page.getByRole('dialog', { name: 'Pagar' }).locator('iframe').contentFrame().getByRole('button', { name: '×' });
    await closeBtn.waitFor({ state: 'visible' });
    await closeBtn.click();
  }
}
