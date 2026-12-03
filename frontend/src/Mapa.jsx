import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DEPOSITO = [-12.0689, -75.2103];
const SUR_OESTE = [-12.2, -75.4];
const NOR_ESTE = [-11.9, -75.0];
const ZONA = L.latLngBounds(SUR_OESTE, NOR_ESTE);

function dentro(lat, lon) {
  return lat <= -11.9 && lat >= -12.2 && lon <= -75.0 && lon >= -75.4;
}

export default function Mapa({ puntos = [], paradas = [], linea = null, destino = null, onPick, onFuera, color = "#39b54a", className = "mapa" }) {
  const caja = useRef(null);
  const mapa = useRef(null);
  const capa = useRef(null);
  const alElegir = useRef(onPick);
  const alSalir = useRef(onFuera);
  alElegir.current = onPick;
  alSalir.current = onFuera;

  useEffect(() => {
    if (!caja.current || mapa.current) return undefined;
    const instancia = L.map(caja.current, {
      scrollWheelZoom: true,
      maxBounds: ZONA,
      maxBoundsViscosity: 1,
      maxZoom: 17,
      zoomSnap: 0.25,
    });
    mapa.current = instancia;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(instancia);
    L.rectangle(ZONA, {
      color: "#101412",
      weight: 2,
      dashArray: "7 6",
      fillColor: "#d6ff4a",
      fillOpacity: 0.05,
      interactive: false,
    }).addTo(instancia);
    capa.current = L.layerGroup().addTo(instancia);
    instancia.on("click", (evento) => {
      const { lat, lng } = evento.latlng;
      if (!dentro(lat, lng)) {
        if (alSalir.current) alSalir.current();
        return;
      }
      if (alElegir.current) alElegir.current(lat, lng);
    });
    instancia.fitBounds(ZONA, { animate: false, padding: [18, 18] });
    instancia.setMinZoom(instancia.getZoom());
    const observer = new ResizeObserver(() => {
      const centro = instancia.getCenter();
      const zoom = instancia.getZoom();
      instancia.invalidateSize({ animate: false, pan: false });
      instancia.setView(centro, zoom, { animate: false });
    });
    observer.observe(caja.current);
    return () => {
      observer.disconnect();
      instancia.remove();
      mapa.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapa.current || !capa.current) return;
    capa.current.clearLayers();
    L.circleMarker(DEPOSITO, { radius: 7, color: "#101412", fillColor: "#d6ff4a", fillOpacity: 1 })
      .bindTooltip("Depósito Huancayo")
      .addTo(capa.current);
    puntos.forEach((p) => {
      L.circleMarker([p.latitud, p.longitud], { radius: 6, color: "#14382a", fillColor: "#1f6b45", fillOpacity: 0.9 })
        .bindTooltip(`${p.nombre} · ${p.distrito}`)
        .addTo(capa.current);
    });
    if (destino && dentro(destino.lat, destino.lon)) {
      L.circleMarker([destino.lat, destino.lon], { radius: 8, color: "#101412", fillColor: "#d6ff4a", fillOpacity: 1 })
        .bindTooltip("Destino elegido")
        .addTo(capa.current);
    }
    if (paradas.length) {
      const recta = [DEPOSITO, ...paradas.map((p) => [p.latitud, p.longitud]), DEPOSITO];
      const trazo = linea && linea.length > 1 ? linea : recta;
      L.polyline(trazo, { color: "#101412", weight: 8, opacity: 0.9 }).addTo(capa.current);
      L.polyline(trazo, { color, weight: 4.5, opacity: 1 }).addTo(capa.current);
      paradas.forEach((p, indice) => {
        L.marker([p.latitud, p.longitud], {
          icon: L.divIcon({
            className: "numero",
            html: String(indice + 1),
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          }),
        }).addTo(capa.current);
      });
    }
  }, [puntos, paradas, linea, destino, color]);

  return <div ref={caja} className={className} role="application" aria-label="Mapa limitado a El Tambo, Huancayo y Chilca" />;
}
