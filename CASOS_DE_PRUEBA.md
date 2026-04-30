# Casos de prueba - Automatizacion bon-bonite

Documento que describe los casos de prueba cubiertos por la automatizacion del sitio [bon-bonite.com](https://www.bon-bonite.com/).

**Autor:** Javier David Duran Garcia
**Estado:** En construccion

---

## Flujo 1 - Registro de usuario

**Archivo:** `tests/registro_usuario.spec.ts`
**Prerequisito:** Ninguno. Los datos se generan dinamicamente con Faker.

| # | Caso de prueba | Condicion | Resultado esperado |
|---|---|---|---|
| 1 | Mostrar formulario de registro | El usuario hace clic en el icono de cuenta y selecciona "Registrarse" | El formulario de registro es visible |
| 2 | Diligenciar cedula | Se ingresa un numero de cedula generado aleatoriamente | El campo acepta el valor sin errores |
| 3 | Diligenciar nombre y apellido | Se ingresan nombre y apellido generados aleatoriamente | Los campos aceptan los valores |
| 4 | Diligenciar correo electronico | Se ingresa un email unico generado aleatoriamente | El campo acepta el valor sin errores |
| 5 | Diligenciar contrasena y confirmacion | Se ingresa una contrasena que cumple los requisitos del sistema | Ambos campos aceptan el valor |
| 6 | Aceptar politicas y suscripcion | Se marcan los checkboxes de tratamiento de datos y suscripcion | Los checkboxes quedan seleccionados |
| 7 | Enviar formulario de registro | Se hace clic en "Registrarme" | El sistema redirige a la cuenta y muestra el saludo con el nombre del usuario registrado |
| 8 | Cerrar sesion | Se hace clic en el icono de usuario y se selecciona "Cerrar Sesion" | El sistema cierra la sesion correctamente |

---

## Flujo 2 - Compra de producto

**Archivo:** `tests/compra_producto.spec.ts`
**Prerequisito:** Usuario registrado en bon-bonite.com. Credenciales configuradas en `.env`.

> El flujo finaliza con la apertura del modal de pago de Wompi. No se procesa ninguna transaccion bancaria real.

| # | Caso de prueba | Condicion | Resultado esperado |
|---|---|---|---|
| 1 | Login con usuario registrado | Se ingresan cedula y contrasena validas | El sistema autentica al usuario correctamente |
| 2 | Navegar a categoria Zapatos | Se accede a la categoria desde la navegacion | La pagina de Zapatos carga correctamente |
| 3 | Scroll en categoria Zapatos | Se hace scroll hasta el footer y se regresa al inicio | La pagina responde al scroll sin errores |
| 4 | Navegar a categoria Bolsos | Se accede a la categoria desde la navegacion | La pagina de Bolsos carga correctamente |
| 5 | Scroll en categoria Bolsos | Se hace scroll hasta el footer y se regresa al inicio | La pagina responde al scroll sin errores |
| 6 | Navegar a categoria Cinturones | Se accede a la categoria desde la navegacion | La pagina de Cinturones carga correctamente |
| 7 | Scroll en categoria Cinturones | Se hace scroll hasta el footer y se regresa al inicio | La pagina responde al scroll sin errores |
| 8 | Navegar a categoria Accesorios | Se accede a la categoria desde la navegacion | La pagina de Accesorios carga correctamente |
| 9 | Scroll en categoria Accesorios | Se hace scroll hasta el footer y se regresa al inicio | La pagina responde al scroll sin errores |
| 10 | Navegar a categoria Outlet | Se accede a la categoria desde la navegacion | La pagina de Outlet carga correctamente |
| 11 | Scroll en categoria Outlet | Se hace scroll hasta el footer y se regresa al inicio | La pagina responde al scroll sin errores |
| 12 | Seleccionar primer producto en Bolsos | Se regresa a Bolsos y se hace clic en el primer producto disponible | La pagina del producto carga correctamente |
| 13 | Comprar ahora | Se hace clic en el boton "Comprar Ahora" | El sistema redirige al carrito con el producto agregado |
| 14 | Finalizar compra desde el carrito | Se hace clic en "Finalizar compra" | El sistema redirige al checkout |
| 15 | Verificar resumen del pedido | Se valida que el resumen muestre Subtotal, Descuento, Envio y Total | Los cuatro elementos son visibles en pantalla |
| 16 | Continuar con datos guardados | Se hace clic en "Continuar" | El sistema avanza al formulario de datos de envio |
| 17 | Diligenciar datos de envio | Se ingresan telefono, departamento, ciudad, direccion, codigo postal y notas con datos generados aleatoriamente | Todos los campos aceptan los valores correctamente |
| 18 | Verificar resumen de la orden | Se valida que el resumen muestre Subtotal, Descuento, Envio y Total | Los cuatro elementos son visibles en la seccion de revision |
| 19 | Aceptar terminos y condiciones | Se marcan los checkboxes de suscripcion y tratamiento de datos | Los checkboxes quedan seleccionados |
| 20 | Realizar el pedido | Se hace clic en "Realizar el pedido" | El sistema procesa y redirige a la pagina de confirmacion |
| 21 | Verificar pagina de confirmacion | Se valida numero de pedido, total y metodo de pago Wompi | Los tres datos son visibles en pantalla |
| 22 | Abrir modal de pago Wompi | Se hace clic en "Paga con Wompi" | El modal de Wompi se abre correctamente |
| 23 | Cerrar modal de Wompi | Se hace clic en el boton de cierre del modal | El modal se cierra sin errores |
| 24 | Cerrar sesion | Se hace clic en el icono de usuario y se selecciona "Cerrar Sesion" | El sistema cierra la sesion correctamente |

---

## Flujo 3 - Servicio al cliente

**Archivo:** `tests/servicio_cliente.spec.ts`
**Prerequisito:** Usuario registrado en bon-bonite.com. Credenciales configuradas en `.env`.

| # | Caso de prueba | Condicion | Resultado esperado |
|---|---|---|---|
| 1 | Login con usuario registrado | Se ingresan cedula y contrasena validas | El sistema autentica al usuario correctamente |
| 2 | Navegar a Servicio al cliente | Se hace clic en el boton de menu y se selecciona "Servicio al cliente" | La pagina de Servicio al cliente carga correctamente |
| 3 | Verificar seccion Cambios, devoluciones y garantias | Se hace scroll hasta el heading de la seccion y se verifica visibilidad | El heading es visible en pantalla |
| 4 | Interactuar con preguntas de Cambios y devoluciones | Se hace clic en cada pregunta de la seccion verificando visibilidad | Cada pregunta es visible y responde al clic |
| 5 | Verificar seccion Creditos | Se hace scroll hasta el heading y se verifica visibilidad | El heading es visible en pantalla |
| 6 | Interactuar con preguntas de Creditos | Se hace clic en cada pregunta de la seccion verificando visibilidad | Cada pregunta es visible y responde al clic |
| 7 | Verificar seccion Otros | Se hace scroll hasta el heading y se verifica visibilidad | El heading es visible en pantalla |
| 8 | Interactuar con preguntas de Otros | Se hace clic en cada pregunta de la seccion verificando visibilidad | Cada pregunta es visible y responde al clic |
| 9 | Verificar seccion Pedidos y Envios | Se hace scroll hasta el heading y se verifica visibilidad | El heading es visible en pantalla |
| 10 | Interactuar con preguntas de Pedidos y Envios | Se hace clic en cada pregunta de la seccion verificando visibilidad | Cada pregunta es visible y responde al clic |
| 11 | Cerrar sesion | Se hace clic en el icono de usuario y se selecciona "Cerrar Sesion" | El sistema cierra la sesion correctamente |
