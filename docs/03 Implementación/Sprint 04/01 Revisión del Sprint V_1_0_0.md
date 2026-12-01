# Revisión del sprint

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Sprint | 4 |
| Periodo | 23/10/2026 al 05/11/2026 |
| Versión | 1.0.0 |

## Historias de Usuario completadas en este Sprint

| ID | Resultado | Dónde se ve |
|---|---|---|
| US-001 | El contador se evalúa al comenzar la sesión | Ingreso del panel |
| US-003 | Alta de vehículo | Vista Vehículos |
| US-004 | Punto WGS84 en los tres distritos | Vista Puntos y el mapa |
| US-005 | Pedido general en PENDIENTE; carga prohibida rechazada | Vista Pedidos, mensaje RN-016 |
| US-006 | Lista ordenada, kilómetros y kg CO2 | Vista Ruta: 11,41 km y 2,054 kg con HYB-101 |

### Definición de terminado aplicada

La historia está hecha si el panel la muestra y una prueba la vuelve a ejecutar. El flujo de Chromium del 30/11/2026 cubre ingreso, rechazo RN-016, pedido general y ruta.

## Demostración del trabajo completado

1. Abrir http://localhost:5173 con la API en el puerto 8765.
2. Entrar con la cuenta de demostración.
3. Recorrer Pedidos (14 registros, 12 por página) y Ruta.

![Pedidos](../../../evidencias/04-pedidos.png)

![Ruta](../../../evidencias/06-ruta.png)

## Pendientes

Usuarios, trazado por calles, reoptimización, Firefox, WebKit, SonarQube y una muestra SUS de al menos cinco personas. No hay URL pública.
