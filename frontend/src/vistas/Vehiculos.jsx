import { useEffect, useState } from "react";
import { api } from "../api";
import { fecha } from "../fecha";

export default function Vehiculos({ senal, onSenal }) {
  const [lista, setLista] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    const respuesta = await api("/api/vehiculos");
    setLista(respuesta.vehiculos || []);
  }

  useEffect(() => { cargar(); }, []);
  useEffect(() => {
    if (senal === "nuevo") {
      setAbierto(true);
      onSenal(null);
    }
  }, [senal]);

  async function guardar(evento) {
    evento.preventDefault();
    const formulario = new FormData(evento.target);
    const resultado = await api("/api/vehiculos", {
      method: "POST",
      body: JSON.stringify({
        placa: formulario.get("placa"),
        capacidad_kg: Number(formulario.get("capacidad_kg")),
        consumo_l_km: Number(formulario.get("consumo_l_km")),
      }),
    });
    setMensaje(resultado.mensaje || (resultado.ok ? "Vehículo en flota." : "No se pudo registrar."));
    if (resultado.ok) {
      setAbierto(false);
      cargar();
    }
  }

  const capacidad = lista.reduce((suma, v) => suma + v.capacidad_kg, 0);

  return (
    <section>
      <div className="fila-titulo">
        <button type="button" className="lima" onClick={() => setAbierto(true)}>Nuevo vehículo</button>
      </div>
      <div className="kpis kpis-4">
        <article><span>Unidades</span><strong>{lista.length}</strong></article>
        <article><span>Disponibles</span><strong>{lista.filter((v) => v.estado === "DISPONIBLE").length}</strong></article>
        <article><span>Capacidad</span><strong>{capacidad}</strong><small>kg</small></article>
        <article><span>Factor CO₂</span><strong>0,18</strong><small>kg por km</small></article>
      </div>
      <p className="estado" role="status">{mensaje}</p>
      <div className="tarjeta">
        <table>
          <thead>
            <tr><th>Placa</th><th>Capacidad</th><th>Consumo</th><th>Estado</th><th>Registrado</th></tr>
          </thead>
          <tbody>
            {lista.map((v) => (
              <tr key={v.vehiculo_id}>
                <td>{v.placa}</td>
                <td>{v.capacidad_kg} kg</td>
                <td>{v.consumo_l_km} L/km</td>
                <td><span className="pill">{v.estado === "DISPONIBLE" ? "Disponible" : v.estado}</span></td>
                <td>{fecha(v.registrado)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {abierto && (
        <div className="dialogo-fondo">
          <form className="dialogo" onSubmit={guardar}>
            <h2>Nuevo vehículo</h2>
            <label htmlFor="placa">Placa
              <input id="placa" name="placa" required placeholder="HYB-330" />
            </label>
            <div className="dos-campos">
              <label htmlFor="capacidad_kg">Capacidad (kg)
                <input id="capacidad_kg" name="capacidad_kg" type="number" min="1" step="1" required />
              </label>
              <label htmlFor="consumo_l_km">Consumo por km (L)
                <input id="consumo_l_km" name="consumo_l_km" type="number" min="0.01" max="1.5" step="0.01" defaultValue="0.11" required />
              </label>
            </div>
            <div className="acciones">
              <button type="button" className="secundario" onClick={() => setAbierto(false)}>Cancelar</button>
              <button type="submit" className="lima">Guardar</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
