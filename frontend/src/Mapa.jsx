import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DEPOSITO = [-12.0689, -75.2103];

export default function Mapa({ puntos = [], paradas = [], onPick }) {
  const caja = useRef(null);
  const mapa = useRef(null);
  const capa = useRef(null);
  const alElegir = useRef(onPick);
  alElegir.current = onPick;

  useEffect(() => {
    if (!caja.current || mapa.current) return undefined;
    const instancia = L.map(caja.current, { scrollWheelZoom: false }).setView(DEPOSITO, 13);
    mapa.current = instancia;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(instancia);
    capa.current = L.layerGroup().addTo(instancia);
    instancia.on("click", (evento) => {
      if (alElegir.current) alElegir.current(evento.latlng.lat, evento.latlng.lng);
    });
    return () => {
      instancia.remove();
      mapa.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapa.current || !capa.current) return;
    capa.current.clearLayers();
    L.circleMarker(DEPOSITO, { radius: 8, color: "#8a5a12", fillColor: "#e7c27a", fillOpacity: 1 })
      .bindTooltip("Depósito Huancayo")
      .addTo(capa.current);
    puntos.forEach((p) => {
      L.circleMarker([p.latitud, p.longitud], { radius: 6, color: "#14382a", fillColor: "#1f6b45", fillOpacity: 0.9 })
        .bindTooltip(`${p.nombre} · ${p.distrito}`)
        .addTo(capa.current);
    });
    if (paradas.length) {
      const linea = [DEPOSITO, ...paradas.map((p) => [p.latitud, p.longitud]), DEPOSITO];
      L.polyline(linea, { color: "#8a5a12", weight: 4 }).addTo(capa.current);
      paradas.forEach((p, indice) => {
        L.marker([p.latitud, p.longitud], {
          icon: L.divIcon({ className: "numero", html: String(indice + 1) }),
        }).addTo(capa.current);
      });
    }
    setTimeout(() => mapa.current.invalidateSize(), 80);
  }, [puntos, paradas]);

  return <div ref={caja} className="mapa" role="application" aria-label="Mapa de El Tambo, Huancayo y Chilca" />;
}
