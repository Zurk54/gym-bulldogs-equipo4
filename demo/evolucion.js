// El formulario mantiene el historial por orden de registro, con el más reciente primero.
function comparar(historial) {
  if (historial.length < 2) return null;
  const [reciente, anterior] = historial;
  return { peso: reciente.peso - anterior.peso, imc: reciente.imc - anterior.imc };
}
if (typeof module !== "undefined") module.exports = { comparar };
