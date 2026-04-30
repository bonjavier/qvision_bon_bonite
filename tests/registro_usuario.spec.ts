import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { generarUsuario } from '../utils/dataGenerator';

test.describe('Registro de usuario', () => {

  let homePage: HomePage;
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    registerPage = new RegisterPage(page);
    await homePage.navegar();
  });

  test('Registro exitoso con datos válidos', async ({ page }) => {
    const usuario = generarUsuario();

    await homePage.clickCuenta();
    await registerPage.clickMostrarFormulario();

    await registerPage.llenarCedula(usuario.cedula);
    await registerPage.llenarNombre(usuario.nombre);
    await registerPage.llenarApellido(usuario.apellido);
    await registerPage.llenarEmail(usuario.email);
    await registerPage.llenarPassword(usuario.password);
    await registerPage.llenarConfirmarPassword(usuario.confirmPassword);
    await registerPage.aceptarCheckboxes();
    await registerPage.clickRegistrarse();

    await registerPage.verificarRegistroExitoso(usuario.nombre);
    await homePage.cerrarSesion();
  });
});
