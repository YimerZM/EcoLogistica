import { useEffect, useState } from "react";
import { api } from "../api";

export default function Vehiculos() {
  const [lista, setLista] = useState([]);
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    const resultado = await api("/api/vehiculos");
    setLista(resultado.vehiculos || []);
  }

  useEffect(() => { cargar(); }, []);

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    const resultado = await api("/api/vehiculos", {
      method: "POST",
      body: JSON.stringify({ placa: datos.get("placa"), capacidad_kg: Number(datos.get("capacidad_kg")) }),
    });
    setMensaje(resultado.mensaje || "Vehículo registrado.");
    if (resultado.ok) {
      evento.target.reset();
      cargar();
    }
  }

  return (
    <section className="dos">
      <form onSubmit={enviar} className="tarjeta">
        <h2>Nuevo vehículo</h2>
        <label htmlFor="placa">Placa</label>
        <input id="placa" name="placa" required placeholder="HYB-330" />
        <label htmlFor="capacidad">Capacidad (kg)</label>
        <input id="capacidad" name="capacidad_kg" type="number" min="1" step="0.1" required />
        <button type="submit">Registrar vehículo</button>
        <p className="estado" role="status">{mensaje}</p>
      </form>
      <div className="tarjeta">
        <h2>Flota disponible</h2>
        <table>
          <thead><tr><th>Placa</th><th>Capacidad</th><th>Estado</th></tr></thead>
          <tbody>
            {lista.map((v) => (
              <tr key={v.vehiculo_id}><td>{v.placa}</td><td>{v.capacidad_kg} kg</td><td><span className="pill">{v.estado}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
