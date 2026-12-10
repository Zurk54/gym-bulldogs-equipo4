const test = require("node:test");
const assert = require("node:assert/strict");
const { crearMedicion } = require("./medicion.js");
test("RF-10: 72 kg y 1.80 m producen 22.22", () => {
  assert.equal(crearMedicion(72, 1.8).imc.toFixed(2), "22.22");
});
test("RF-09: medidas inválidas en cualquiera de los campos", () => {
  for (const valor of [0, -1, NaN, Infinity, "", "texto"]) {
    assert.throws(() => crearMedicion(valor, 1.8));
    assert.throws(() => crearMedicion(72, valor));
  }
});
test("RF-11: una evaluación conserva sus medidas originales y el instante", () => {
  const registro = crearMedicion(70, 1.8);
  assert.equal(registro.peso, 70);
  assert.equal(registro.estatura, 1.8);
  assert.ok(Number.isFinite(Date.parse(registro.fecha)));
});
