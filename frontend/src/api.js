export async function api(ruta, opciones = {}) {
  const token = sessionStorage.getItem("token") || "";
  const encabezados = { "Content-Type": "application/json", ...(opciones.headers || {}) };
  if (token) encabezados.Authorization = `Bearer ${token}`;
  const respuesta = await fetch(ruta, { ...opciones, headers: encabezados });
  const cuerpo = await respuesta.json();
  if (respuesta.status === 401) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("sesion");
    window.dispatchEvent(new Event("sesion-vencida"));
  }
  return cuerpo;
}
