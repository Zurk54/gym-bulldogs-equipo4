const test = require("node:test");
const assert = require("node:assert/strict");
const { comparar } = require("./evolucion.js");
const { crearMedicion } = require("./medicion.js");
test("RF-19: hacen falta dos mediciones", () => {
  assert.equal(comparar([]), null);
  assert.equal(comparar([crearMedicion(70, 1.8)]), null);
});
test("RF-19: solo intervienen las dos últimas y se redondea al final", () => {
  const historial = [72, 70, 65].map(peso => crearMedicion(peso, 1.8));
  assert.equal(comparar(historial).peso, 2);
  assert.equal(comparar(historial).imc.toFixed(2), "0.62");
});
test("RF-19: una disminución conserva el signo", () => {
  const historial = [70, 72].map(peso => crearMedicion(peso, 1.8));
  assert.equal(comparar(historial).peso, -2);
  assert.equal(comparar(historial).imc.toFixed(2), "-0.62");
});

test("RF-19: dos evaluaciones iguales tienen cambio cero", () => {
  const historial = [70, 70].map(peso => crearMedicion(peso, 1.8));
  assert.deepEqual(comparar(historial), { peso: 0, imc: 0 });
});
test("RF-19: redondear antes de restar altera la centésima", () => {
  const historial = [70.01, 70].map(peso => crearMedicion(peso, 1.8));
  assert.equal(comparar(historial).imc.toFixed(2), "0.00");
  const [reciente, anterior] = historial.map(m => Number(m.imc.toFixed(2)));
  assert.equal((reciente - anterior).toFixed(2), "0.01");
});
