import { useEffect, useState } from "react";
import { api } from "../api";
import { fecha } from "../fecha";

export default function Conductores({ senal, onSenal }) {
  const [lista, setLista] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    const respuesta = await api("/api/conductores");
    setLista(respuesta.conductores || []);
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
    const resultado = await api("/api/conductores", {
      method: "POST",
      body: JSON.stringify({ nombre: formulario.get("nombre"), correo: formulario.get("correo") }),
    });
    setMensaje(resultado.mensaje || "No se pudo registrar.");
    if (resultado.ok) {
      setAbierto(false);
      cargar();
    }
  }

  return (
    <section>
      <div className="fila-titulo">
        <button type="button" className="lima" onClick={() => setAbierto(true)}>Nuevo conductor</button>
      </div>
      <p className="estado" role="status">{mensaje}</p>
      <div className="tarjeta">
        <table>
          <thead>
            <tr><th>Nombre</th><th>Correo</th><th>Estado</th><th>Registrado</th></tr>
          </thead>
          <tbody>
            {lista.map((c) => (
              <tr key={c.conductor_id}>
                <td>{c.nombre}</td>
                <td>{c.correo}</td>
                <td><span className="pill">Disponible</span></td>
                <td>{fecha(c.registrado)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {abierto && (
        <div className="dialogo-fondo">
          <form className="dialogo" onSubmit={guardar}>
            <h2>Nuevo conductor</h2>
            <label htmlFor="nombre">Nombre
              <input id="nombre" name="nombre" required placeholder="Nombre y apellidos" />
            </label>
            <label htmlFor="correo">Correo
              <input id="correo" name="correo" type="email" required placeholder="nombre@gmail.com" />
            </label>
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
