import { useEffect, useState } from "react";
import { api } from "../api";
import Mapa from "../Mapa";

export default function Ruta() {
  const [vehiculos, setVehiculos] = useState([]);
  const [puntos, setPuntos] = useState([]);
  const [propuesta, setPropuesta] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    Promise.all([api("/api/vehiculos"), api("/api/puntos")]).then(([v, p]) => {
      setVehiculos(v.vehiculos || []);
      setPuntos(p.puntos || []);
    });
  }, []);

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    const resultado = await api("/api/rutas", {
      method: "POST",
      body: JSON.stringify({ vehiculo_id: Number(datos.get("vehiculo_id")) }),
    });
    if (!resultado.ok) {
      setMensaje(resultado.mensaje || "No se pudo proponer la ruta.");
      return;
    }
    setPropuesta(resultado.propuesta);
    setMensaje(`${resultado.propuesta.placa}: ${resultado.propuesta.kilometros} km y ${resultado.propuesta.kg_co2} kg CO2.`);
  }

  const paradas = propuesta?.paradas || [];

  return (
    <section>
      <p className="lead">
        El orden sale del vecino más cercano desde el depósito de Huancayo. No es el trazado de la calle:
        es la propuesta propia de Híbridos para comparar distancia y emisión.
      </p>
      <form onSubmit={enviar} className="tarjeta filtros">
        <label htmlFor="vehiculo">Vehículo
          <select id="vehiculo" name="vehiculo_id">
            {vehiculos.map((v) => <option key={v.vehiculo_id} value={v.vehiculo_id}>{v.placa} · {v.capacidad_kg} kg</option>)}
          </select>
        </label>
        <button type="submit">Proponer ruta</button>
      </form>
      <p className="estado" role="status">{mensaje}</p>
      {propuesta && (
        <>
          <div className="metricas">
            <article><span>Kilómetros</span><strong>{propuesta.kilometros}</strong></article>
            <article><span>CO2 estimado</span><strong>{propuesta.kg_co2}</strong><small>kg</small></article>
            <article><span>Carga asignada</span><strong>{propuesta.carga_kg}</strong><small>kg</small></article>
            <article><span>Sin cupo</span><strong>{propuesta.fuera_de_capacidad.length}</strong></article>
          </div>
          <Mapa puntos={puntos} paradas={paradas} />
          <ol className="paradas">
            {paradas.map((p) => <li key={p.pedido_id}>{p.nombre} · {p.distrito} · {p.peso_kg} kg</li>)}
          </ol>
        </>
      )}
    </section>
  );
}
