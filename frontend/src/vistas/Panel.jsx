import { lazy, Suspense, useState } from "react";
import Logo from "../Logo";

const Resumen = lazy(() => import("./Resumen"));
const Vehiculos = lazy(() => import("./Vehiculos"));
const Conductores = lazy(() => import("./Conductores"));
const Pedidos = lazy(() => import("./Pedidos"));
const Ruta = lazy(() => import("./Ruta"));
const Indicadores = lazy(() => import("./Indicadores"));

const VISTAS = [
  ["inicio", "Inicio", Resumen],
  ["pedidos", "Pedidos", Pedidos],
  ["vehiculos", "Vehículos", Vehiculos],
  ["conductores", "Conductores", Conductores],
  ["rutas", "Rutas", Ruta],
  ["indicadores", "Indicadores", Indicadores],
];

export default function Panel({ sesion, onSalir }) {
  const [vista, setVista] = useState("inicio");
  const [senal, setSenal] = useState(null);
  const Actual = VISTAS.find(([id]) => id === vista)[2];

  function ir(id, accion) {
    setVista(id);
    setSenal(accion || null);
  }

  return (
    <div className="app">
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <aside className="barra">
        <div className="marca">
          <Logo size={36} />
          <div>
            <strong>EcoLogística</strong>
            <span>Valle del Mantaro</span>
          </div>
        </div>
        <nav aria-label="Secciones">
          {VISTAS.map(([id, nombre]) => (
            <button
              key={id}
              type="button"
              className={vista === id ? "activo" : ""}
              aria-current={vista === id ? "page" : undefined}
              onClick={() => ir(id)}
            >
              {nombre}
            </button>
          ))}
        </nav>
        <p className="ambito">El Tambo · Huancayo · Chilca</p>
      </aside>
      <div className="cuerpo">
        <header className="tope">
          <div>
            <p className="sobre">Operación en vivo · depósito Huancayo</p>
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
            <Actual senal={senal} onSenal={setSenal} onIr={ir} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
