import { useEffect, useState } from "react";
import { api } from "../api";
import { diaCorto, fecha } from "../fecha";

function numero(valor, decimales = 2) {
  return Number(valor || 0).toLocaleString("es-PE", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

export default function Indicadores() {
  const [datos, setDatos] = useState(null);

  useEffect(() => {
    api("/api/resumen").then((respuesta) => setDatos(respuesta.resumen || null));
  }, []);

  if (!datos) return <p>Cargando indicadores…</p>;

  const dias = datos.por_dia || [];
  const tope = Math.max(1, ...dias.map((dia) => dia.pedidos));
  const manual = datos.kilometros_manual || 0;

  return (
    <section>
      <div className="kpis">
        <article><span>Kilómetros</span><strong>{numero(datos.kilometros)}</strong></article>
        <article><span>CO₂ kg</span><strong>{numero(datos.kg_co2, 3)}</strong></article>
        <article><span>Litros</span><strong>{numero(datos.litros)}</strong></article>
        <article><span>Ahorro km</span><strong>{numero(datos.ahorro_km)}</strong></article>
        <article><span>En ventana</span><strong>{datos.paradas ? Math.round((datos.en_ventana / datos.paradas) * 100) : 0}%</strong></article>
        <article><span>Rutas</span><strong>{datos.rutas}</strong></article>
      </div>

      <div className="dos">
        <article className="tarjeta">
          <h2>Altas por día</h2>
          <div className="serie">
            {dias.map((dia) => (
              <div key={dia.fecha}>
                <b>{dia.pedidos}</b>
                <i style={{ height: `${Math.max(12, (dia.pedidos / tope) * 110)}px` }} />
                <small>{diaCorto(dia.fecha)}</small>
              </div>
            ))}
          </div>
        </article>
        <article className="tarjeta">
          <h2>Por distrito</h2>
          <table>
            <thead>
              <tr><th>Distrito</th><th>Pedidos</th><th>Kilos</th><th>Última alta</th></tr>
            </thead>
            <tbody>
              {(datos.por_distrito || []).map((fila) => (
                <tr key={fila.distrito}>
                  <td>{fila.distrito}</td>
                  <td>{fila.pedidos}</td>
                  <td>{numero(fila.kg, 1)}</td>
                  <td>{fecha(fila.ultimo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </div>

      <article className="tarjeta">
        <h2>Kilómetros</h2>
        <div className="medidor">
          <div><span>Orden de registro</span><b>{numero(manual)} km</b></div>
          <div className="barra-estado"><span style={{ width: "100%" }} /></div>
        </div>
        <div className="medidor">
          <div><span>Ruta planificada</span><b>{numero(datos.kilometros)} km</b></div>
          <div className="barra-estado"><span style={{ width: manual ? `${Math.min(100, (datos.kilometros / manual) * 100)}%` : "0%" }} /></div>
        </div>
      </article>

      <article className="tarjeta">
        <h2>Rutas registradas</h2>
        <table>
          <thead>
            <tr><th>Registrada</th><th>Jornada</th><th>Vehículo</th><th>Conductor</th><th>Paradas</th><th>km</th><th>CO₂</th><th>Litros</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {(datos.detalle_rutas || []).map((ruta) => (
              <tr key={ruta.ruta_id}>
                <td>{fecha(ruta.registrado)}</td>
                <td>{fecha(ruta.fecha)} {ruta.inicio}–{ruta.fin}</td>
                <td>{ruta.placa}</td>
                <td>{ruta.conductor}</td>
                <td>{ruta.paradas}</td>
                <td>{numero(ruta.kilometros)}</td>
                <td>{numero(ruta.kg_co2, 3)}</td>
                <td>{numero(ruta.litros)}</td>
                <td>{ruta.estado === "COMPLETADA" ? `Cerrada ${fecha(ruta.cerrado)}` : "Planificada"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </section>
  );
}
