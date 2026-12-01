import { lazy, Suspense, useState } from "react";

const Resumen = lazy(() => import("./Resumen"));
const Vehiculos = lazy(() => import("./Vehiculos"));
const Puntos = lazy(() => import("./Puntos"));
const Pedidos = lazy(() => import("./Pedidos"));
const Ruta = lazy(() => import("./Ruta"));

const VISTAS = [
  ["resumen", "Resumen", Resumen],
  ["vehiculos", "Vehículos", Vehiculos],
  ["puntos", "Puntos", Puntos],
  ["pedidos", "Pedidos", Pedidos],
  ["ruta", "Ruta", Ruta],
];

export default function Panel({ sesion, onSalir }) {
  const [vista, setVista] = useState("resumen");
  const Actual = VISTAS.find(([id]) => id === vista)[2];

  return (
    <div className="app">
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <aside className="barra">
        <div className="marca">
          <img src="/marca.svg" alt="" width="36" height="36" />
          <div>
            <strong>EcoLogística</strong>
            <span>Híbridos</span>
          </div>
        </div>
        <nav aria-label="Secciones">
          {VISTAS.map(([id, nombre]) => (
            <button key={id} type="button" className={vista === id ? "activo" : ""} onClick={() => setVista(id)}>
              {nombre}
            </button>
          ))}
        </nav>
        <p className="ambito">El Tambo · Huancayo · Chilca</p>
      </aside>
      <div className="cuerpo">
        <header className="tope">
          <div>
            <p className="sobre">Depósito Huancayo · −12,0689 · −75,2103</p>
            <h1>{VISTAS.find(([id]) => id === vista)[1]}</h1>
          </div>
          <div className="usuario">
            <span>{sesion.nombre}</span>
            <small>{sesion.rol}</small>
            <button type="button" className="secundario" onClick={onSalir}>Cerrar sesión</button>
          </div>
        </header>
        <main id="contenido">
          <Suspense fallback={<p>Cargando sección…</p>}>
            <Actual />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
