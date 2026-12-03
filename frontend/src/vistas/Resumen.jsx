import { useEffect, useState } from "react";
import { api } from "../api";
import { fecha } from "../fecha";

function barra(parte) {
  return `${Math.round((parte || 0) * 100)}%`;
}

export default function Resumen({ onIr }) {
  const [datos, setDatos] = useState(null);

  function cargar() {
    api("/api/resumen").then((respuesta) => setDatos(respuesta.resumen || null));
  }

  useEffect(() => { cargar(); }, []);

  if (!datos) return <p>Cargando el tablero…</p>;

  const hoy = new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <section>
      <div className="fila-titulo">
        <div>
          <p className="sobre">{hoy} · tablero operativo</p>
          <h2>Centro de operaciones</h2>
        </div>
        <button type="button" className="secundario" onClick={cargar}>Actualizar</button>
      </div>
      <div className="kpis">
        <article><span>Pedidos</span><strong>{datos.pedidos}</strong></article>
        <article><span>Pendientes</span><strong>{datos.pendientes}</strong></article>
        <article><span>Flota</span><strong>{datos.vehiculos_disponibles}</strong></article>
        <article><span>Conductores</span><strong>{datos.conductores}</strong></article>
        <article><span>Rutas</span><strong>{datos.rutas_planificadas}</strong></article>
        <article><span>Entregados</span><strong>{datos.entregados}</strong></article>
      </div>
      <h3>Operaciones rápidas</h3>
      <div className="accesos">
        <button type="button" onClick={() => onIr("pedidos", "nuevo")}>
          <strong>Registrar pedido</strong>
        </button>
        <button type="button" onClick={() => onIr("vehiculos", "nuevo")}>
          <strong>Agregar vehículo</strong>
        </button>
        <button type="button" onClick={() => onIr("conductores", "nuevo")}>
          <strong>Registrar conductor</strong>
        </button>
        <button type="button" onClick={() => onIr("rutas", "nueva")}>
          <strong>Planificar ruta</strong>
        </button>
      </div>
      <div className="dos">
        <article className="tarjeta">
          <h3>Actividad reciente</h3>
          <ul className="actividad">
            {datos.recientes.map((pedido) => (
              <li key={pedido.pedido_id}>
                <div>
                  <strong>{pedido.descripcion}</strong>
                  <span>{fecha(pedido.registrado)} · {pedido.direccion} · {pedido.peso_kg} kg</span>
                </div>
                <em className={`pill ${pedido.estado.toLowerCase()}`}>{pedido.estado === "PENDIENTE" ? "Pendiente" : pedido.estado === "PLANIFICADO" ? "Planificado" : "Entregado"}</em>
              </li>
            ))}
          </ul>
          <button type="button" className="texto" onClick={() => onIr("pedidos")}>Abrir la cola</button>
        </article>
        <article className="tarjeta">
          <h3>Estado operativo</h3>
          <div className="medidor">
            <div><span>Pendientes</span><b>{datos.pendientes} / {datos.pedidos}</b></div>
            <div className="barra-estado"><span style={{ width: barra(datos.partes.pendientes) }} /></div>
          </div>
          <div className="medidor">
            <div><span>Planificados</span><b>{datos.planificados} / {datos.pedidos}</b></div>
            <div className="barra-estado"><span style={{ width: barra(datos.partes.planificados) }} /></div>
          </div>
          <div className="medidor">
            <div><span>Entregados</span><b>{datos.entregados} / {datos.pedidos}</b></div>
            <div className="barra-estado"><span style={{ width: barra(datos.partes.entregados) }} /></div>
          </div>
        </article>
      </div>
    </section>
  );
}
