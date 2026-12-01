# Tableros de Control - Híbridos

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha | 05/11/2026 |
| Versión | 1.0.0 |

## Tablero de alcance

| Historia | Sprint en el que se trabajó | Estado al corte |
|---|---|---|
| US-001 Iniciar sesión | 1 y 2 | Hecha |
| US-003 Vehículos | 1 y 2 | Hecha |
| US-004 Puntos de entrega | 1 y 2 | Hecha |
| US-005 Pedidos | 1 y 2 | Hecha |
| US-006 Proponer ruta | 3 | Hecha, en línea recta |
| US-002 Usuarios | — | No empezada |
| US-007 Mapa | — | No empezada |
| US-008 Reoptimizar | — | No empezada |
| US-009 a US-015 | — | No empezadas |

## Tablero de reglas que no se negocian

| Regla | Control |
|---|---|
| RN-001, contador al iniciar la sesión | Tres fallos, bloqueo de 15 minutos, reinicio solo si el plazo ya venció |
| RN-016, carga prohibida | El pedido no se guarda |
| Ámbito | El Tambo, Huancayo, Chilca |
| Geolocalización | WGS84 dentro de la caja latitud −12,20 a −11,90 y longitud −75,40 a −75,00 |

## Tablero de costo y plazo

| Señal | Valor | Lectura |
|---|---|---|
| SPI | 0,3333 | Atraso de alcance |
| CPI | 0,8867 | Costo algo por encima del valor entregado |
| Pruebas unitarias | 8 de 8 | El núcleo que existe se puede volver a ejecutar |

El equipo no tiene un sitio Jira propio. Este tablero es el de control del cierre y no simula un tablero de otra cuenta.
