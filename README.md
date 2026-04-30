# Automatización bon-bonite

Proyecto de automatización de pruebas end-to-end para el sitio web [bon-bonite.com](https://www.bon-bonite.com/) desarrollado con Playwright y TypeScript bajo el patrón Page Object Model (POM).

**Autor:** Javier David Duran Garcia
**Estado:** En construcción

---

## Requisitos previos

Verificar que las siguientes herramientas están instaladas antes de continuar:

```bash
node --version      # v18.x o superior
npm --version       # v9.x o superior
npx --version       # incluido con npm
```

---

## Clonar el repositorio

```bash
git clone https://github.com/bonjavier/qvision_bon_bonite.git
cd qvision_bon_bonite
```

---

## Instalación de dependencias

```bash
npm install
```

Instalar los navegadores requeridos por Playwright:

```bash
npx playwright install
```

Para instalar solo Chromium (navegador principal del proyecto):

```bash
npx playwright install chromium
```

---

## Configuración del archivo .env

En la raíz del proyecto crear un archivo `.env` con el siguiente contenido:

```
BASE_URL=https://www.bon-bonite.com/
USER_DOCUMENT=tu_numero_de_cedula
USER_PASSWORD=tu_contrasena
```

| Variable | Descripcion |
|---|---|
| `BASE_URL` | URL base del sitio a automatizar |
| `USER_DOCUMENT` | Numero de cedula del usuario registrado en bon-bonite.com |
| `USER_PASSWORD` | Contrasena del usuario registrado en bon-bonite.com |

> `USER_DOCUMENT` y `USER_PASSWORD` son requeridos para los flujos `compra_producto` y `servicio_cliente`. El usuario debe existir previamente en la plataforma.

El archivo `.env` no se incluye en el repositorio. Esta declarado en `.gitignore`.

---

## Ejecucion de pruebas

Cada test almacena sus resultados en una carpeta independiente dentro de `test-results/`.

### Ejecutar los 3 tests con resultados separados (recomendado)

```bash
npm run test:all
```

Los resultados quedan organizados asi:

```
test-results/
├── registro_usuario/
├── compra_producto/
└── servicio_cliente/
```

### Ejecutar un test individual

```bash
npm run test:registro
npm run test:compra
npm run test:servicio
```

### Ejecutar en modo visual (headed)

```bash
npm run test:registro -- --headed
npm run test:compra   -- --headed
npm run test:servicio -- --headed
```

### Ejecutar en un navegador especifico

```bash
npm run test:compra -- --project=chromium --headed
npm run test:compra -- --project=firefox  --headed
npm run test:compra -- --project=webkit   --headed
```

### Ver el reporte HTML tras la ejecucion

```bash
npx playwright show-report
```

---

## Estructura del proyecto

```
qvision_bon_bonite/
├── pages/
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── MyAccountPage.ts
│   └── ServicioAlClientePage.ts
├── tests/
│   ├── registro_usuario.spec.ts
│   ├── compra_producto.spec.ts
│   └── servicio_cliente.spec.ts
├── utils/
│   └── dataGenerator.ts
├── .env                    # no incluido en el repositorio
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Notas importantes

- **Todos los flujos terminan con cierre de sesion.** El logout se ejecuta al final de cada test como parte del flujo.
- **compra_producto**: el flujo cubre desde el login hasta la apertura del modal de pago de Wompi. No se ejecuta una transaccion bancaria real.
- **compra_producto y servicio_cliente**: requieren credenciales de un usuario registrado en bon-bonite.com configuradas en el `.env`.
- **registro_usuario**: genera datos aleatorios con Faker. No requiere credenciales en `.env`.
