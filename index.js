// index.js
const { registrar, leer } = require('./operaciones');

const args = process.argv.slice(2);
const operacion = args[0];

if (!operacion) {
  console.log('Uso: node index.js <operacion> [...args]');
  console.log('Operaciones disponibles: registrar, leer');
  console.log('Ejemplo registrar: node index.js registrar Benito "2 años" perro blanco vomitos');
  process.exit(1);
}

if (operacion === 'registrar') {
  const [nombre, edad, tipo, color, enfermedad] = args.slice(1);
  registrar(nombre, edad, tipo, color, enfermedad);
} else if (operacion === 'leer') {
  leer();
} else {
  console.log('Operación no reconocida. Usa "registrar" o "leer".');
}
