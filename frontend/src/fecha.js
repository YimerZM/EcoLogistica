export function fecha(valor) {
  if (!valor) return "—";
  const texto = String(valor);
  const [dia, hora = ""] = texto.split(" ");
  const partes = dia.split("-");
  if (partes.length !== 3) return texto;
  const [anio, mes, numero] = partes;
  return hora ? `${numero}/${mes}/${anio} ${hora}` : `${numero}/${mes}/${anio}`;
}

export function diaCorto(valor) {
  const texto = fecha(valor);
  return texto.slice(0, 5);
}
