import { useEffect, useState } from "react";
import { api } from "../api";
import Mapa from "../Mapa";

export default function Puntos() {
  const [lista, setLista] = useState([]);
  const [marca, setMarca] = useState({ latitud: -12.0689, longitud: -75.2103 });
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    const resultado = await api("/api/puntos?pagina=1");
    setLista(resultado.puntos || []);
  }

  useEffect(() => { cargar(); }, []);

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    const resultado = await api("/api/puntos", {
      method: "POST",
      body: JSON.stringify({
        nombre: datos.get("nombre"),
        direccion: datos.get("direccion"),
        distrito: datos.get("distrito"),
        latitud: Number(datos.get("latitud")),
        longitud: Number(datos.get("longitud")),
      }),
    });
    setMensaje(resultado.mensaje || "Punto registrado con geolocalización WGS84.");
    if (resultado.ok) cargar();
  }

  return (
    <section>
      <p className="lead">Haz clic en el mapa para tomar la coordenada. Solo se aceptan puntos dentro de El Tambo, Huancayo y Chilca.</p>
      <Mapa
        puntos={lista}
        onPick={(latitud, longitud) => setMarca({ latitud: Number(latitud.toFixed(6)), longitud: Number(longitud.toFixed(6)) })}
      />
      <div className="dos" style={{ marginTop: "1rem" }}>
        <form onSubmit={enviar} className="tarjeta">
          <h2>Nuevo punto</h2>
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" required />
          <label htmlFor="direccion">Dirección</label>
          <input id="direccion" name="direccion" required />
          <label htmlFor="distrito">Distrito</label>
          <select id="distrito" name="distrito" defaultValue="Huancayo">
            <option>El Tambo</option>
            <option>Huancayo</option>
            <option>Chilca</option>
          </select>
          <label htmlFor="latitud">Latitud</label>
          <input id="latitud" name="latitud" type="number" step="0.000001" value={marca.latitud} onChange={(e) => setMarca({ ...marca, latitud: Number(e.target.value) })} required />
          <label htmlFor="longitud">Longitud</label>
          <input id="longitud" name="longitud" type="number" step="0.000001" value={marca.longitud} onChange={(e) => setMarca({ ...marca, longitud: Number(e.target.value) })} required />
          <button type="submit">Registrar punto</button>
          <p className="estado" role="status">{mensaje}</p>
        </form>
        <div className="tarjeta">
          <h2>Puntos cargados</h2>
          <table>
            <thead><tr><th>Nombre</th><th>Distrito</th><th>WGS84</th></tr></thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.punto_id}><td>{p.nombre}<br /><small>{p.direccion}</small></td><td>{p.distrito}</td><td>{p.latitud}, {p.longitud}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
