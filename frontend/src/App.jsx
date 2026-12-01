import { useState } from "react";
import Ingreso from "./vistas/Ingreso";
import Panel from "./vistas/Panel";

export default function App() {
  const [sesion, setSesion] = useState(() => {
    const guardada = sessionStorage.getItem("sesion");
    return guardada ? JSON.parse(guardada) : null;
  });

  if (!sesion) {
    return (
      <Ingreso
        onListo={(datos) => {
          sessionStorage.setItem("token", datos.token);
          const perfil = { nombre: datos.nombre, rol: datos.rol };
          sessionStorage.setItem("sesion", JSON.stringify(perfil));
          setSesion(perfil);
        }}
      />
    );
  }

  return (
    <Panel
      sesion={sesion}
      onSalir={() => {
        sessionStorage.clear();
        setSesion(null);
      }}
    />
  );
}
