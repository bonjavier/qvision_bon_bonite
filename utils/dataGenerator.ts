import { faker } from '@faker-js/faker/locale/es';

export const generarUsuario = () => {
  const nombre   = faker.person.firstName();
  const apellido = faker.person.lastName();
  const password = 'Test' + faker.number.int({ min: 1000, max: 9999 }) + '@';

  return {
    cedula:          faker.number.int({ min: 10000000, max: 9999999999 }).toString(),
    nombre:          nombre,
    apellido:        apellido,
    email:           faker.internet.email({ firstName: nombre + '4321', lastName: apellido + '1234' }).toLowerCase(),
    password:        password,
    confirmPassword: password,
  };
};

export interface DatosEnvio {
  telefono:     string;
  departamento: string;
  ciudad:       string;
  direccion:    string;
  codigoPostal: string;
  notas:        string;
}

export const generarDatosEnvio = (): DatosEnvio => {
  const opciones = [
    { departamento: 'Antioquía', ciudad: 'Abejorral' },
    { departamento: 'Antioquía', ciudad: 'Medellín' },
    { departamento: 'Antioquía', ciudad: 'Envigado' },
  ];
  const lugar = faker.helpers.arrayElement(opciones);

  return {
    telefono:     faker.string.numeric(10),
    departamento: lugar.departamento,
    ciudad:       lugar.ciudad,
    direccion:    `${faker.location.streetAddress()}`,
    codigoPostal: faker.string.numeric(7),
    notas:        faker.lorem.sentence(),
  };
};

