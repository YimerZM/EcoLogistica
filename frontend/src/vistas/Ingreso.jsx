import { useState } from "react";
import { api } from "../api";
import Logo from "../Logo";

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
        <div className="wordmark">
          <Logo size={42} />
          <span>EcoLogística</span>
        </div>
        <p className="sobre">Última milla en el valle</p>
        <h1>Menos kilómetros. Menos combustible. La misma entrega.</h1>
        <p className="manifiesto">
          Planifica el reparto de El Tambo, Huancayo y Chilca desde un solo panel.
          La ruta sale del depósito, respeta la carga del vehículo y estima el CO₂ del viaje.
        </p>
        <div className="ciudades">
          <span>El Tambo</span>
          <span>Huancayo</span>
          <span>Chilca</span>
        </div>
        <div className="stats">
          <div><strong>0,18</strong><small>kg CO₂ por km</small></div>
          <div><strong>3</strong><small>distritos activos</small></div>
          <div><strong>12</strong><small>pedidos por página</small></div>
        </div>
      </section>
      <section className="ingreso-panel">
        <form className="ficha" onSubmit={enviar}>
          <Logo size={36} />
          <h2>Entra a operar</h2>
          <p className="ayuda">Tu jornada empieza aquí. Si la cuenta estuvo bloqueada y ya pasaron 15 minutos, el acceso se restablece solo.</p>
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" autoComplete="username" placeholder="tunombre@gmail.com" defaultValue="yimer.zevallos@gmail.com" required />
          <label htmlFor="clave">Clave</label>
          <input id="clave" name="password" type="password" autoComplete="current-password" placeholder="••••••••" required />
          <button type="submit" disabled={cargando}>{cargando ? "Entrando…" : "Iniciar sesión"}</button>
          <button
            type="button"
            className="secundario"
            onClick={() => {
              document.getElementById("email").value = "yimer.zevallos@gmail.com";
              document.getElementById("clave").value = "operador123";
              document.querySelector(".ficha").requestSubmit();
            }}
          >
            Ver una operación de muestra
          </button>
          <p className="estado" role="status">{mensaje}</p>
        </form>
      </section>
    </main>
  );
}
