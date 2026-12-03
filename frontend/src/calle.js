const DEPOSITO = [-12.0689, -75.2103];

export async function trazoCalle(paradas) {
  if (!paradas?.length) return null;
  const puntos = [DEPOSITO, ...paradas.map((p) => [p.latitud, p.longitud]), DEPOSITO];
  const camino = puntos.map(([lat, lon]) => `${lon},${lat}`).join(";");
  const respuesta = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${camino}?overview=full&geometries=geojson`,
  );
  const datos = await respuesta.json();
  if (datos.code !== "Ok" || !datos.routes?.[0]) return null;
  const ruta = datos.routes[0];
  return {
    linea: ruta.geometry.coordinates.map(([lon, lat]) => [lat, lon]),
    km: ruta.distance / 1000,
    minutos: ruta.duration / 60,
  };
}
