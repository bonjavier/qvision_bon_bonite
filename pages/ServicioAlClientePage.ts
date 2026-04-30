import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ServicioAlClientePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private async scrollVerificarYClick(locator: ReturnType<typeof this.page.locator>) {
    await locator.scrollIntoViewIfNeeded();
    await expect(locator).toBeVisible();
    await locator.click();
  }

  async navegarAServicioAlCliente() {
    await this.page.getByRole('button', { name: 'Menu' }).click();
    await this.scrollVerificarYClick(
      this.page.locator('#menu-item-37').getByRole('link', { name: 'Servicio al cliente' })
    );
  }

  async explorarFaqs() {
    const cambios = this.page.getByRole('heading', { name: 'Cambios, devoluciones y garantías' });
    await this.scrollVerificarYClick(cambios);
    await this.scrollVerificarYClick(this.page.getByText('¿Puedo cambiar un producto adquirido en www.bon-bonite.com?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Puedo cambiar un producto adquirido en bon-bonite?'));
    await this.scrollVerificarYClick(this.page.getByText('¿bon-bonite ofrece garantía en sus productos?'));

    const creditos = this.page.getByRole('heading', { name: 'Créditos' });
    await this.scrollVerificarYClick(creditos);
    await this.scrollVerificarYClick(this.page.getByText('¿Cómo puedo pagar un crédito en bon-bonite?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Puedo consultar el estado de mis créditos por Internet?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Puedo realizar una solicitud de crédito por Internet?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Cómo puedo adquirir un crédito en bon-bonite?'));

    const otros = this.page.getByRole('heading', { name: 'Otros' });
    await this.scrollVerificarYClick(otros);
    await this.scrollVerificarYClick(this.page.getByText('¿Qué debo hacer para trabajar en bon-bonite?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Ofrece bon-bonite sistema de franquicias?'));

    const pedidos = this.page.getByRole('heading', { name: 'Pedidos y Envíos' });
    await this.scrollVerificarYClick(pedidos);
    await this.scrollVerificarYClick(this.page.getByText('¿Aparecen en el catálogo de su sitio Web todos los productos'));
    await this.scrollVerificarYClick(this.page.getByText('¿Cómo puedo comprar por Internet?'));
    await this.scrollVerificarYClick(this.page.getByText('¿Dónde puedo adquirir los productos bon-bonite?'));
  }

}
