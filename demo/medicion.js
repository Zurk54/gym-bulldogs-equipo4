function crearMedicion(peso, estatura, fecha = new Date().toISOString()) {
  if (![peso, estatura].every(valor => Number.isFinite(valor) && valor > 0)) {
    throw new Error("Introduce peso y estatura mayores que cero.");
  }
  const imc = peso / (estatura * estatura);
  if (!Number.isFinite(imc) || imc <= 0) throw new Error("Revisa las medidas introducidas.");
  return { peso, estatura, imc, fecha };
}
if (typeof module !== "undefined") module.exports = { crearMedicion };
