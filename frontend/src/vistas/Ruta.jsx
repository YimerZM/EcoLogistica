import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../api";
import Mapa from "../Mapa";
import { trazoCalle } from "../calle";
import { fecha } from "../fecha";

function numero(valor, decimales = 2) {
  return Number(valor || 0).toLocaleString("es-PE", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

function minutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

export default function Ruta({ senal, onSenal }) {
  const [rutas, setRutas] = useState([]);
  const [activa, setActiva] = useState(null);
  const [calle, setCalle] = useState(null);
  const [busca, setBusca] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [plan, setPlan] = useState(null);
  const scrollFijo = useRef(0);

  async function cargar() {
    const respuesta = await api("/api/rutas");
    const lista = respuesta.rutas || [];
    setRutas(lista);
    setActiva((actual) => lista.find((r) => r.ruta_id === actual?.ruta_id) || lista[lista.length - 1] || null);
  }

  useEffect(() => { cargar(); }, []);

  useEffect(() => {
    if (!plan) return undefined;
    const arriba = scrollFijo.current;
    const quieto = () => window.scrollTo(0, arriba);
    quieto();
    const marco = requestAnimationFrame(quieto);
    return () => cancelAnimationFrame(marco);
  }, [plan]);

  useEffect(() => {
    if (senal === "nueva") {
      abrirPlan();
      onSenal(null);
    }
  }, [senal]);

  useEffect(() => {
    let vivo = true;
    setCalle(null);
    if (!activa?.paradas?.length) return undefined;
    trazoCalle(activa.paradas)
      .then((trazo) => { if (vivo) setCalle(trazo); })
      .catch(() => { if (vivo) setCalle(null); });
    return () => { vivo = false; };
  }, [activa?.ruta_id]);

  async function abrirPlan() {
    scrollFijo.current = window.scrollY;
    const primera = await api("/api/pedidos?estado=PENDIENTE&pagina=1");
    const segunda = (primera.paginacion?.total || 0) > (primera.pedidos || []).length
      ? await api("/api/pedidos?estado=PENDIENTE&pagina=2")
      : { pedidos: [] };
    const pendientes = [...(primera.pedidos || []), ...(segunda.pedidos || [])];
    const [vehiculos, conductores] = await Promise.all([api("/api/vehiculos"), api("/api/conductores")]);
    const flota = vehiculos.vehiculos || [];
    const gente = conductores.conductores || [];
    setPlan({
      pendientes,
      flota,
      gente,
      ids: [],
      vehiculoId: flota[0]?.vehiculo_id || "",
      conductorId: gente[0]?.conductor_id || "",
      inicio: "08:00",
      fin: "12:00",
    });
  }

  function alternar(id) {
    setPlan((actual) => {
      const ids = actual.ids.includes(id) ? actual.ids.filter((item) => item !== id) : [...actual.ids, id];
      const elegidos = actual.pendientes.filter((p) => ids.includes(p.pedido_id));
      const carga = elegidos.reduce((suma, p) => suma + p.peso_kg, 0);
      const caben = actual.flota.filter((v) => v.capacidad_kg >= carga).sort((a, b) => a.capacidad_kg - b.capacidad_kg);
      const inicios = elegidos.map((p) => p.ventana_inicio).sort();
      const fines = elegidos.map((p) => p.ventana_fin).sort();
      return {
        ...actual,
        ids,
        vehiculoId: caben[0]?.vehiculo_id || actual.vehiculoId,
        inicio: inicios[0] || "08:00",
        fin: fines[fines.length - 1] || "12:00",
      };
    });
  }

  const recomendado = useMemo(() => {
    if (!plan) return null;
    const carga = plan.pendientes.filter((p) => plan.ids.includes(p.pedido_id)).reduce((s, p) => s + p.peso_kg, 0);
    const caben = plan.flota.filter((v) => v.capacidad_kg >= carga).sort((a, b) => a.capacidad_kg - b.capacidad_kg);
    return caben[0] ? { ...caben[0], carga, utiles: caben[0].capacidad_kg - carga } : null;
  }, [plan]);

  async function guardar(evento) {
    evento.preventDefault();
    const resultado = await api("/api/rutas", {
      method: "POST",
      body: JSON.stringify({
        guardar: true,
        vehiculo_id: Number(plan.vehiculoId),
        conductor_id: Number(plan.conductorId),
        pedido_ids: plan.ids,
        inicio: plan.inicio,
        fin: plan.fin,
      }),
    });
    setMensaje(resultado.mensaje || "No se pudo planificar.");
    if (resultado.ok) {
      setPlan(null);
      await cargar();
      setActiva(resultado.ruta);
    }
  }

  async function completar() {
    if (!activa) return;
    const resultado = await api("/api/rutas", {
      method: "POST",
      body: JSON.stringify({ accion: "completar", ruta_id: activa.ruta_id }),
    });
    setMensaje(resultado.mensaje || "");
    if (resultado.ok) {
      setActiva(resultado.ruta);
      cargar();
    }
  }

  const visibles = rutas.filter((r) => `${r.placa} ${r.conductor}`.toLowerCase().includes(busca.trim().toLowerCase()));
  const jornadaLarga = plan && minutos(plan.fin) - minutos(plan.inicio) > 8 * 60;

  return (
    <section>
      <div className="fila-titulo">
        <div className="tope-acciones">
          <button type="button" className="secundario" onClick={cargar}>Actualizar</button>
          <button type="button" className="lima" onClick={abrirPlan}>Planificar ruta</button>
        </div>
      </div>
      <div className="kpis kpis-4">
        <article><span>Rutas</span><strong>{rutas.length}</strong></article>
        <article><span>Planificadas</span><strong>{rutas.filter((r) => r.estado === "PLANIFICADA").length}</strong></article>
        <article><span>Completadas</span><strong>{rutas.filter((r) => r.estado === "COMPLETADA").length}</strong></article>
        <article><span>CO₂ kg</span><strong>{numero(rutas.reduce((s, r) => s + r.kg_co2, 0), 3)}</strong></article>
      </div>
      <div className="toolbar">
        <input aria-label="Buscar por placa o conductor" placeholder="Buscar por placa o conductor" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      <p className="estado" role="status">{mensaje}</p>
      <div className="tarjeta">
        <table>
          <thead>
            <tr><th>Registrada</th><th>Vehículo</th><th>Jornada</th><th>Conductor</th><th>Estado</th><th>Resultado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {visibles.map((r) => (
              <tr key={r.ruta_id} className={activa?.ruta_id === r.ruta_id ? "fila-activa" : ""}>
                <td>{fecha(r.registrado)}</td>
                <td>{r.placa}</td>
                <td>{fecha(r.fecha)} {r.inicio}–{r.fin}</td>
                <td>{r.conductor}</td>
                <td><span className={`pill ${r.estado === "COMPLETADA" ? "entregado" : "planificado"}`}>{r.estado === "COMPLETADA" ? "Completada" : "Planificada"}</span></td>
                <td>{numero(r.kilometros)} km · {numero(r.kg_co2, 3)} kg CO₂</td>
                <td><button type="button" className="texto" onClick={() => setActiva(r)}>Ver mapa</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activa && (
        <div className="dos ruta-viva">
          <article className="tarjeta">
            <div className="fila-titulo">
              <div>
                <h2>Mapa de la ruta</h2>
                <p className="ayuda">{activa.placa} · {activa.conductor} · {activa.paradas.length} paradas</p>
              </div>
              {activa.estado === "PLANIFICADA" && <button type="button" className="lima" onClick={completar}>Marcar entregada</button>}
            </div>
            <Mapa paradas={activa.paradas} linea={calle?.linea} color="#39b54a" />
            <p className="ayuda">
              Línea recta {numero(activa.kilometros)} km · {numero(activa.kg_co2, 3)} kg CO₂ · {numero(activa.litros)} L.
              {calle ? ` Calle ${numero(calle.km)} km · ${Math.round(calle.minutos)} min.` : " El trazo de calle no respondió: queda la línea recta."}
              {activa.ahorro_km > 0 ? ` Ahorro de ${numero(activa.ahorro_km)} km frente al orden de alta.` : ""}
            </p>
          </article>
          <aside className="tarjeta secuencia">
            <h2>Secuencia</h2>
            <article>
              <span className="deposito">D</span>
              <div><strong>Depósito Huancayo</strong><span>Punto de partida y regreso</span></div>
            </article>
            {activa.paradas.map((p, i) => (
              <article key={p.pedido_id}>
                <span className="numero">{i + 1}</span>
                <div>
                  <strong>{p.descripcion}</strong>
                  <span>{p.direccion} · {p.distrito}</span>
                  <span>{p.peso_kg} kg · llega {p.llegada} · ventana hasta {p.ventana_fin}{p.en_ventana ? "" : " · fuera de ventana"}</span>
                </div>
              </article>
            ))}
          </aside>
        </div>
      )}

      {plan && (
        <div className="dialogo-fondo">
          <form className="dialogo" onSubmit={guardar}>
            <h2>Nueva ruta</h2>
            <p className="aviso-suave">Marca los pedidos. El vehículo recomendado es el más ajustado que todavía tiene kilos libres.</p>
            <div className="checks">
              {plan.pendientes.map((p) => (
                <label key={p.pedido_id}>
                  <input type="checkbox" checked={plan.ids.includes(p.pedido_id)} onChange={() => alternar(p.pedido_id)} />
                  <span>{p.descripcion} · {p.direccion} · {p.peso_kg} kg · {p.ventana_inicio}–{p.ventana_fin}</span>
                </label>
              ))}
              {plan.pendientes.length === 0 && <p>No hay pedidos pendientes.</p>}
            </div>
            <label htmlFor="vehiculo">Vehículo
              <select id="vehiculo" value={plan.vehiculoId} onChange={(e) => setPlan({ ...plan, vehiculoId: Number(e.target.value) })}>
                {plan.flota.map((v) => (
                  <option key={v.vehiculo_id} value={v.vehiculo_id}>
                    {recomendado?.vehiculo_id === v.vehiculo_id ? `Recomendado · ${v.placa} · ${Math.round(recomendado.utiles)} kg útiles` : `${v.placa} · ${v.capacidad_kg} kg`}
                  </option>
                ))}
              </select>
            </label>
            <label htmlFor="conductor">Conductor
              <select id="conductor" value={plan.conductorId} onChange={(e) => setPlan({ ...plan, conductorId: Number(e.target.value) })}>
                {plan.gente.map((c) => <option key={c.conductor_id} value={c.conductor_id}>{c.nombre}</option>)}
              </select>
            </label>
            <div className="dos-campos">
              <label htmlFor="inicio">Inicio
                <input id="inicio" type="time" required value={plan.inicio} onChange={(e) => setPlan({ ...plan, inicio: e.target.value })} />
              </label>
              <label htmlFor="fin">Fin
                <input id="fin" type="time" required value={plan.fin} onChange={(e) => setPlan({ ...plan, fin: e.target.value })} />
              </label>
            </div>
            {plan.ids.length > 0 && (
              <p className="aviso-suave">Horario tomado de las ventanas: {plan.inicio} a {plan.fin}. Puedes ajustarlo antes de guardar.</p>
            )}
            {jornadaLarga && <p className="estado">La jornada pasa de 8 horas. Conviene partirla en dos rutas.</p>}
            <div className="acciones">
              <button type="button" className="secundario" onClick={() => setPlan(null)}>Cancelar</button>
              <button type="submit" className="lima">Guardar ruta</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
