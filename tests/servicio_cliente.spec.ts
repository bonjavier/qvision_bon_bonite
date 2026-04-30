import { test } from '@playwright/test';
import { HomePage }               from '../pages/HomePage';
import { LoginPage }              from '../pages/LoginPage';
import { ServicioAlClientePage }  from '../pages/ServicioAlClientePage';

test.describe('Servicio al Cliente', () => {

  test('Flujo: login → Servicio al cliente → explorar FAQs → cerrar sesión', { timeout: 120000 }, async ({ page }) => {
    const documento = process.env.USER_DOCUMENT!;
    const password  = process.env.USER_PASSWORD!;

    const homePage              = new HomePage(page);
    const loginPage             = new LoginPage(page);
    const servicioAlClientePage = new ServicioAlClientePage(page);

    await homePage.navegar();
    await loginPage.login(documento, password);

    await servicioAlClientePage.navegarAServicioAlCliente();

    await servicioAlClientePage.explorarFaqs();

    await servicioAlClientePage.cerrarSesion();
  });
});
