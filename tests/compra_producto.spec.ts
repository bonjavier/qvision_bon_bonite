import { test } from '@playwright/test';
import { HomePage }     from '../pages/HomePage';
import { LoginPage }    from '../pages/LoginPage';
import { ProductPage }  from '../pages/ProductPage';
import { CartPage }     from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { generarDatosEnvio } from '../utils/dataGenerator';

test.describe('Compra de producto', () => {

  test('Flujo end-to-end: login → explorar categorías → comprar en Bolsos → checkout', { timeout: 120000 }, async ({ page }) => {
    const documento = process.env.USER_DOCUMENT!;
    const password  = process.env.USER_PASSWORD!;
    const envio     = generarDatosEnvio();

    const homePage     = new HomePage(page);
    const loginPage    = new LoginPage(page);
    const productPage  = new ProductPage(page);
    const cartPage     = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await homePage.navegar();
    await loginPage.login(documento, password);

    await homePage.irAZapatos();
    await homePage.scrollAlFooterYVolver();

    await homePage.irABolsos();
    await homePage.scrollAlFooterYVolver();

    await homePage.irACinturones();
    await homePage.scrollAlFooterYVolver();

    await homePage.irAAccesorios();
    await homePage.scrollAlFooterYVolver();

    await homePage.irAOutlet();
    await homePage.scrollAlFooterYVolver();

    await homePage.irABolsos();
    await productPage.seleccionarPrimerProducto();
    await productPage.comprarAhora();

    await cartPage.finalizarCompra();

    await checkoutPage.verificarResumenPedido();
    await checkoutPage.continuarConDatosGuardados();

    await checkoutPage.llenarDatosEnvio(envio);
    await checkoutPage.verificarResumenOrden();
    await checkoutPage.aceptarCheckboxes();
    await checkoutPage.realizarPedido();

    await checkoutPage.verificarPaginaPago();
    await checkoutPage.pagarConWompi();
    await homePage.cerrarSesion();
  });
});
