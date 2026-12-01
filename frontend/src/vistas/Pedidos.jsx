import { useEffect, useState } from "react";
import { api } from "../api";

export default function Pedidos() {
  const [pagina, setPagina] = useState(1);
  const [datos, setDatos] = useState({ pedidos: [], paginacion: { total: 0, limite: 12, pagina: 1 } });
  const [puntos, setPuntos] = useState([]);
  const [mensaje, setMensaje] = useState("");

  async function cargar(numero = pagina) {
    const [pedidos, puntosRes] = await Promise.all([
      api(`/api/pedidos?pagina=${numero}`),
      api("/api/puntos"),
    ]);
    setDatos(pedidos);
    setPuntos(puntosRes.puntos || []);
  }

  useEffect(() => { cargar(pagina); }, [pagina]);

  async function enviar(evento) {
    evento.preventDefault();
    const formulario = new FormData(evento.target);
    const resultado = await api("/api/pedidos", {
      method: "POST",
      body: JSON.stringify({
        punto_id: Number(formulario.get("punto_id")),
        peso_kg: Number(formulario.get("peso_kg")),
        tipo_carga: formulario.get("tipo_carga"),
        descripcion: formulario.get("descripcion"),
      }),
    });
    setMensaje(resultado.mensaje || "Pedido registrado en estado PENDIENTE.");
    if (resultado.ok) cargar(pagina);
  }

  const total = datos.paginacion?.total || 0;
  const limite = datos.paginacion?.limite || 12;
  const paginas = Math.max(1, Math.ceil(total / limite));
  const nombres = Object.fromEntries(puntos.map((p) => [p.punto_id, p.nombre]));

  return (
    <section>
      <p className="lead">Evidencia de paginación: {total} pedidos, {limite} por página.</p>
      <form onSubmit={enviar} className="tarjeta filtros">
        <label htmlFor="descripcion">Carga<input id="descripcion" name="descripcion" required placeholder="Cajas de víveres" /></label>
        <label htmlFor="punto">Punto
          <select id="punto" name="punto_id" required>
            {puntos.map((p) => <option key={p.punto_id} value={p.punto_id}>{p.nombre} ({p.distrito})</option>)}
          </select>
        </label>
        <label htmlFor="peso">Peso (kg)<input id="peso" name="peso_kg" type="number" min="0.1" step="0.1" required /></label>
        <label htmlFor="tipo">Tipo
          <select id="tipo" name="tipo_carga" defaultValue="GENERAL">
            <option value="GENERAL">General</option>
            <option value="explosivo">Explosivo (prohibido)</option>
            <option value="residuo peligroso">Residuo peligroso (prohibido)</option>
          </select>
        </label>
        <button type="submit">Registrar pedido</button>
      </form>
      <p className="estado" role="status">{mensaje}</p>
      <div className="tarjeta">
        <table>
          <thead>
            <tr><th>Carga</th><th>Punto</th><th>Peso</th><th>Tipo</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {(datos.pedidos || []).map((p) => (
              <tr key={p.pedido_id}>
                <td>{p.descripcion}</td>
                <td>{nombres[p.punto_id] || p.distrito}</td>
                <td>{p.peso_kg} kg</td>
                <td>{p.tipo_carga}</td>
                <td><span className="pill">{p.estado}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="paginador">
          <button type="button" className="secundario" disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
          <span>Página {pagina} de {paginas}</span>
          <button type="button" className="secundario" disabled={pagina >= paginas} onClick={() => setPagina(pagina + 1)}>Siguiente</button>
        </div>
      </div>
    </section>
  );
}
