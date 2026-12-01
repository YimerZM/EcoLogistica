# Informe de reducción del impacto ambiental

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Ámbito | El Tambo, Huancayo y Chilca |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Stack real

La interfaz es HTML, CSS y JavaScript sin empaquetador. El servidor es Python con la biblioteca estándar. No es una aplicación MERN: no hay MongoDB, Express, React ni Node en el producto. Las optimizaciones de este informe son las que están en este repositorio, no las de un ejemplo ajeno.

## Peso medido el 30/11/2026

| Archivo | Bytes |
|---|---|
| `src/frontend/index.html` | 3820 |
| `src/frontend/css/estilos.css` | 1128 |
| `src/frontend/js/app.js` | 5369 |
| Total de la interfaz | 10317 (unos 10 KB) |

No hay imágenes, fuentes descargadas ni librerías de mapas. Por eso no se publica un antes y después de Lighthouse: no se corrió Lighthouse y no se va a reutilizar el puntaje de otro informe.

## Decisiones que bajan el trabajo del navegador y del servidor

| Decisión | Dónde | Efecto |
|---|---|---|
| Las listas de la API devuelven como máximo 12 ítems | `paginar` | La respuesta no crece con todo el historial en una sola página. |
| Los estáticos se pueden cachear una hora | `Cache-Control: public, max-age=3600` | El navegador no vuelve a pedir HTML, CSS y JS en cada clic de la misma sesión. |
| La API no se cachea | `Cache-Control: no-store` | Un pedido o una ruta no quedan guardados como si fueran un archivo estático. |
| No hay teselas de mapa | la ruta es una lista | Se evita el tráfico de un proveedor de mapas. |
| El CO2 es un cálculo local | 0,18 kg por kilómetro, factor del equipo | No hay una llamada de red para estimar la emisión. |

## Lo que el factor no cubre

0,18 kg CO2/km es un supuesto para un furgón liviano en los tres distritos. La distancia es en línea recta desde el depósito (-12,0689; -75,2103). No reemplaza un inventario de emisiones de la flota ni un informe SWDM, porque no se midió el tráfico de red con esa metodología.

## Relación con el negocio

La regla RN-016 evita planificar carga peligrosa. La capacidad del vehículo deja fuera los pedidos que no caben, así que la propuesta no arma un viaje que después habría que repetir por exceso de peso.
