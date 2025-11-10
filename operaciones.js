// operaciones.js
const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'citas.json');

function _ensureFile() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf8');
  }
}

function _loadCitas() {
  _ensureFile();
  const data = fs.readFileSync(filePath, 'utf8') || '[]';
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error al parsear citas.json. Reseteando archivo.');
    fs.writeFileSync(filePath, '[]', 'utf8');
    return [];
  }
}

function _saveCitas(citas) {
  fs.writeFileSync(filePath, JSON.stringify(citas, null, 2), 'utf8');
}

const registrar = (nombre, edad, tipo, color, enfermedad) => {
  if (!nombre || !edad || !tipo || !color || !enfermedad) {
    console.log('❌ Faltan argumentos. Uso: node index.js registrar Nombre "Edad" tipo color enfermedad');
    console.log('Ejemplo: node index.js registrar Benito "2 años" perro blanco vomitos');
    return;
  }
  const citas = _loadCitas();
  citas.push({ nombre, edad, tipo, color, enfermedad });
  _saveCitas(citas);
  console.log('✅ Cita registrada con éxito:');
  console.log({ nombre, edad, tipo, color, enfermedad });
};

const leer = () => {
  const citas = _loadCitas();
  if (citas.length === 0) {
    console.log('📭 No hay citas registradas.');
    return;
  }
  console.log('📋 Citas registradas:');
  citas.forEach((c, i) => {
    console.log(`${i + 1}. Nombre: ${c.nombre} | Edad: ${c.edad} | Tipo: ${c.tipo} | Color: ${c.color} | Enfermedad: ${c.enfermedad}`);
  });
};

module.exports = { registrar, leer };
