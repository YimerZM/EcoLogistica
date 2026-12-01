import { useEffect, useState } from "react";
import { api } from "../api";

export default function Resumen() {
  const [datos, setDatos] = useState(null);
  const [ruta, setRuta] = useState(null);

  useEffect(() => {
    Promise.all([api("/api/vehiculos"), api("/api/puntos"), api("/api/pedidos")]).then(([vehiculos, puntos, pedidos]) => {
      setDatos({
        vehiculos: vehiculos.paginacion?.total ?? 0,
        puntos: puntos.paginacion?.total ?? 0,
        pedidos: pedidos.paginacion?.total ?? 0,
        primerVehiculo: (vehiculos.vehiculos || [])[0],
      });
    });
  }, []);

  async function proponer() {
    if (!datos?.primerVehiculo) return;
    const resultado = await api("/api/rutas", {
      method: "POST",
      body: JSON.stringify({ vehiculo_id: datos.primerVehiculo.vehiculo_id }),
    });
    if (resultado.ok) setRuta(resultado.propuesta);
  }

  if (!datos) return <p>Cargando el tablero…</p>;

  return (
    <section>
      <p className="lead">
        El tablero muestra la operación de demostración del equipo Híbridos. La propuesta de ruta
        no usa un enrutador externo: ordena paradas por cercanía y respeta la capacidad del vehículo.
      </p>
      <div className="metricas">
        <article><span>Vehículos</span><strong>{datos.vehiculos}</strong></article>
        <article><span>Puntos de entrega</span><strong>{datos.puntos}</strong></article>
        <article><span>Pedidos pendientes</span><strong>{datos.pedidos}</strong></article>
        <article><span>Factor CO2</span><strong>0,18</strong><small>kg por km</small></article>
      </div>
      <div className="fila">
        <button type="button" onClick={proponer}>Proponer ruta con {datos.primerVehiculo?.placa}</button>
      </div>
      {ruta && (
        <div className="aviso">
          {ruta.placa}: {ruta.kilometros} km, {ruta.kg_co2} kg CO2, carga {ruta.carga_kg} kg.
          Paradas incluidas: {ruta.paradas.length}. Fuera de capacidad: {ruta.fuera_de_capacidad.length}.
        </div>
      )}
      <h2>Reglas que el panel no negocia</h2>
      <div className="rejilla">
        <article>
          <h3>Ámbito</h3>
          <p>Un punto fuera de El Tambo, Huancayo o Chilca no se guarda. La coordenada tiene que caer en la caja WGS84 del valle.</p>
        </article>
        <article>
          <h3>Carga</h3>
          <p>Solo entra carga general. Un explosivo, un residuo peligroso u otro tipo recibe el mensaje RN-016 y no queda en la lista.</p>
        </article>
        <article>
          <h3>Acceso</h3>
          <p>El contador de intentos se evalúa al empezar la sesión. Al tercer fallo la cuenta queda bloqueada 15 minutos.</p>
        </article>
      </div>
    </section>
  );
}
