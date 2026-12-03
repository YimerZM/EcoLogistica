import { useEffect, useState } from "react";
import { api } from "../api";
import { fecha } from "../fecha";
import Mapa from "../Mapa";

const VACIO = {
  descripcion: "",
  direccion: "",
  distrito: "Huancayo",
  latitud: "",
  longitud: "",
  peso_kg: "",
  tipo_carga: "GENERAL",
  prioridad: "Normal",
  ventana_inicio: "08:00",
  ventana_fin: "12:00",
};

function dentro(lat, lon) {
  return lat >= -12.2 && lat <= -11.9 && lon >= -75.4 && lon <= -75;
}

export default function Pedidos({ senal, onSenal }) {
  const [pagina, setPagina] = useState(1);
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("");
  const [datos, setDatos] = useState({ pedidos: [], paginacion: { total: 0, limite: 12, pagina: 1 } });
  const [mensaje, setMensaje] = useState("");
  const [formulario, setFormulario] = useState(null);
  const [detalle, setDetalle] = useState(null);

  async function cargar(numero = pagina, busca = texto, filtro = estado) {
    const params = new URLSearchParams({ pagina: String(numero), q: busca, estado: filtro });
    const respuesta = await api(`/api/pedidos?${params}`);
    setDatos(respuesta.ok ? respuesta : { pedidos: [], paginacion: { total: 0, limite: 12, pagina: 1 } });
  }

  useEffect(() => { cargar(pagina, texto, estado); }, [pagina, estado]);

  useEffect(() => {
    if (senal === "nuevo") {
      setFormulario({ ...VACIO, modo: "nuevo" });
      onSenal(null);
    }
  }, [senal]);

  function elegir(lat, lon) {
    if (!dentro(lat, lon)) {
      setMensaje("Ese punto queda fuera de El Tambo, Huancayo y Chilca.");
      return;
    }
    setMensaje("");
    setFormulario((actual) => ({ ...actual, latitud: lat.toFixed(5), longitud: lon.toFixed(5) }));
  }

  async function guardar(evento) {
    evento.preventDefault();
    const cuerpo = {
      descripcion: formulario.descripcion,
      peso_kg: Number(formulario.peso_kg),
      tipo_carga: formulario.tipo_carga,
      prioridad: formulario.prioridad,
      ventana_inicio: formulario.ventana_inicio,
      ventana_fin: formulario.ventana_fin,
    };
    const resultado = formulario.modo === "editar"
      ? await api("/api/pedidos", { method: "POST", body: JSON.stringify({ ...cuerpo, accion: "editar", pedido_id: formulario.pedido_id }) })
      : await api("/api/pedidos", {
        method: "POST",
        body: JSON.stringify({
          ...cuerpo,
          direccion: formulario.direccion,
          distrito: formulario.distrito,
          latitud: Number(formulario.latitud),
          longitud: Number(formulario.longitud),
        }),
      });
    setMensaje(resultado.mensaje || "No se pudo guardar el pedido.");
    if (resultado.ok) {
      setFormulario(null);
      cargar(pagina, texto, estado);
    }
  }

  async function quitar(pedido) {
    const resultado = await api("/api/pedidos", {
      method: "POST",
      body: JSON.stringify({ accion: "eliminar", pedido_id: pedido.pedido_id }),
    });
    setMensaje(resultado.mensaje || "No se pudo quitar el pedido.");
    if (resultado.ok) cargar(pagina, texto, estado);
  }

  const total = datos.paginacion?.total || 0;
  const limite = datos.paginacion?.limite || 12;
  const paginas = Math.max(1, Math.ceil(total / limite));
  const destino = formulario?.latitud && formulario?.longitud
    ? { lat: Number(formulario.latitud), lon: Number(formulario.longitud) }
    : null;

  return (
    <section>
      <div className="fila-titulo">
        <p className="lead">12 por página</p>
        <button type="button" className="lima" onClick={() => setFormulario({ ...VACIO, modo: "nuevo" })}>Nuevo pedido</button>
      </div>
      <div className="toolbar">
        <input
          aria-label="Buscar por producto o dirección"
          placeholder="Buscar por producto o dirección"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { setPagina(1); cargar(1, texto, estado); } }}
        />
        <select aria-label="Estado" value={estado} onChange={(e) => { setEstado(e.target.value); setPagina(1); }}>
          <option value="">Todos los estados</option>
          <option value="PENDIENTE">Pendiente</option>
          <option value="PLANIFICADO">Planificado</option>
          <option value="ENTREGADO">Entregado</option>
        </select>
      </div>
      <p className="estado" role="status">{mensaje}</p>
      <div className="tarjeta">
        <table>
          <thead>
            <tr>
              <th>Producto o carga</th><th>Dirección</th><th>Distrito</th><th>Peso</th><th>Prioridad</th><th>Estado</th><th>Ventana</th><th>Registrado</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(datos.pedidos || []).map((p) => (
              <tr key={p.pedido_id}>
                <td>{p.descripcion}</td>
                <td>{p.direccion}</td>
                <td>{p.distrito}</td>
                <td>{p.peso_kg} kg</td>
                <td><span className={`pill ${p.prioridad === "Alta" ? "alta" : ""}`}>{p.prioridad}</span></td>
                <td><span className={`pill ${p.estado.toLowerCase()}`}>{p.estado === "PENDIENTE" ? "Pendiente" : p.estado === "PLANIFICADO" ? "Planificado" : "Entregado"}</span></td>
                <td>{p.ventana_inicio}–{p.ventana_fin}</td>
                <td>{fecha(p.registrado)}</td>
                <td className="acciones-fila">
                  <button type="button" className="texto" onClick={() => setDetalle(p)}>Ver</button>
                  {p.estado === "PENDIENTE" && (
                    <>
                      <button type="button" className="texto" onClick={() => setFormulario({ ...p, modo: "editar" })}>Editar</button>
                      <button type="button" className="texto" onClick={() => quitar(p)}>Quitar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="paginador">
          <button type="button" className="secundario" disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
          <span>{pagina} de {paginas}</span>
          <button type="button" className="secundario" disabled={pagina >= paginas} onClick={() => setPagina(pagina + 1)}>Siguiente</button>
        </div>
      </div>

      {formulario && (
        <div className="dialogo-fondo">
          <form className="dialogo" onSubmit={guardar}>
            <h2>{formulario.modo === "editar" ? "Editar pedido" : "Nuevo pedido"}</h2>
            <p className="aviso-suave">La carga prohibida se rechaza antes de guardarse. El destino tiene que caer en El Tambo, Huancayo o Chilca.</p>
            <label htmlFor="descripcion">Producto o carga
              <input id="descripcion" required value={formulario.descripcion} onChange={(e) => setFormulario({ ...formulario, descripcion: e.target.value })} />
            </label>
            {formulario.modo === "nuevo" && (
              <>
                <label htmlFor="direccion">Dirección
                  <input id="direccion" required value={formulario.direccion} onChange={(e) => setFormulario({ ...formulario, direccion: e.target.value })} placeholder="Jr. Real 450" />
                </label>
                <label htmlFor="distrito">Distrito
                  <select id="distrito" value={formulario.distrito} onChange={(e) => setFormulario({ ...formulario, distrito: e.target.value })}>
                    <option>Huancayo</option>
                    <option>El Tambo</option>
                    <option>Chilca</option>
                  </select>
                </label>
                <p className="ayuda">Un clic en el mapa marca el destino.</p>
                <Mapa className="mapa mapa-chico" destino={destino} onPick={elegir} onFuera={() => setMensaje("Ese punto queda fuera de El Tambo, Huancayo y Chilca.")} />
                <div className="dos-campos">
                  <label htmlFor="latitud">Latitud
                    <input id="latitud" required value={formulario.latitud} onChange={(e) => setFormulario({ ...formulario, latitud: e.target.value })} />
                  </label>
                  <label htmlFor="longitud">Longitud
                    <input id="longitud" required value={formulario.longitud} onChange={(e) => setFormulario({ ...formulario, longitud: e.target.value })} />
                  </label>
                </div>
              </>
            )}
            <div className="dos-campos">
              <label htmlFor="peso">Peso (kg)
                <input id="peso" type="number" min="0.1" step="0.1" required value={formulario.peso_kg} onChange={(e) => setFormulario({ ...formulario, peso_kg: e.target.value })} />
              </label>
              <label htmlFor="prioridad">Prioridad
                <select id="prioridad" value={formulario.prioridad} onChange={(e) => setFormulario({ ...formulario, prioridad: e.target.value })}>
                  <option>Normal</option>
                  <option>Alta</option>
                </select>
              </label>
            </div>
            <div className="dos-campos">
              <label htmlFor="ventana_inicio">Ventana desde
                <input id="ventana_inicio" type="time" required value={formulario.ventana_inicio} onChange={(e) => setFormulario({ ...formulario, ventana_inicio: e.target.value })} />
              </label>
              <label htmlFor="ventana_fin">Ventana hasta
                <input id="ventana_fin" type="time" required value={formulario.ventana_fin} onChange={(e) => setFormulario({ ...formulario, ventana_fin: e.target.value })} />
              </label>
            </div>
            <label htmlFor="tipo">Tipo de carga
              <select id="tipo" value={formulario.tipo_carga} onChange={(e) => setFormulario({ ...formulario, tipo_carga: e.target.value })}>
                <option value="GENERAL">General</option>
                <option value="explosivo">Explosivo (prohibido)</option>
                <option value="residuo peligroso">Residuo peligroso (prohibido)</option>
              </select>
            </label>
            <div className="acciones">
              <button type="button" className="secundario" onClick={() => setFormulario(null)}>Cancelar</button>
              <button type="submit" className="lima">Guardar pedido</button>
            </div>
          </form>
        </div>
      )}

      {detalle && (
        <div className="dialogo-fondo">
          <div className="dialogo" role="dialog" aria-label="Detalle del pedido">
            <h2>{detalle.descripcion}</h2>
            <p>{detalle.direccion} · {detalle.distrito}</p>
            <p>{detalle.peso_kg} kg · {detalle.prioridad} · {detalle.ventana_inicio}–{detalle.ventana_fin}</p>
            <p>Coordenada WGS84: {detalle.latitud}, {detalle.longitud}</p>
            <div className="acciones">
              <button type="button" className="lima" onClick={() => setDetalle(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
