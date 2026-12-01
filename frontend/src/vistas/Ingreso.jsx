import { useState } from "react";
import { api } from "../api";

export default function Ingreso({ onListo }) {
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    setCargando(true);
    const resultado = await api("/api/sesion", {
      method: "POST",
      body: JSON.stringify({ email: datos.get("email"), password: datos.get("password") }),
    });
    setCargando(false);
    if (!resultado.ok) {
      setMensaje(resultado.mensaje || "No se pudo iniciar sesión.");
      return;
    }
    onListo(resultado);
  }

  return (
    <main className="ingreso">
      <section className="ingreso-marca">
        <p className="sobre">Taller de Proyectos 2 · NRC 30142 · Equipo Híbridos</p>
        <h1>Planifica el reparto de El Tambo, Huancayo y Chilca sin alargar la ruta.</h1>
        <p>
          EcoLogística registra la flota, los puntos y los pedidos de carga general, y propone
          un orden de paradas desde el depósito de Huancayo. La distancia es en línea recta y
          la emisión usa el factor del equipo: 0,18 kg de CO2 por kilómetro.
        </p>
        <ul>
          <li>Solo coordenadas WGS84 dentro de los tres distritos.</li>
          <li>La carga prohibida se rechaza antes de guardarse.</li>
          <li>Tres intentos fallidos bloquean el acceso 15 minutos.</li>
        </ul>
      </section>
      <section className="ingreso-panel">
        <img src="/marca.svg" alt="" width="56" height="56" />
        <h2>Entrar al panel</h2>
        <p className="ayuda">Al comenzar, el sistema revisa si el bloqueo ya venció y, solo en ese caso, pone el contador en cero.</p>
        <form onSubmit={enviar}>
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" autoComplete="username" defaultValue="operador@ecologistica.test" required />
          <label htmlFor="clave">Clave</label>
          <input id="clave" name="password" type="password" autoComplete="current-password" required />
          <button type="submit" disabled={cargando}>{cargando ? "Comprobando…" : "Iniciar sesión"}</button>
          <button
            type="button"
            className="secundario"
            onClick={() => {
              document.getElementById("email").value = "operador@ecologistica.test";
              document.getElementById("clave").value = "operador123";
              document.querySelector(".ingreso-panel form").requestSubmit();
            }}
          >
            Entrar con la cuenta de demostración
          </button>
        </form>
        <p className="estado" role="status">{mensaje}</p>
        <p className="pie-login">Clave de demostración: operador123</p>
      </section>
    </main>
  );
}
