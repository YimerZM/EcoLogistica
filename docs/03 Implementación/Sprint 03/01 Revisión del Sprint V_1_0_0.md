# Revisión del Sprint

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Integrantes | Zevallos Melendres, Yimer Edyson (director); Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Curso | Taller de Proyectos 2 — Ingeniería de Sistemas e Informática (NRC 30142) |
| Sprint | 3 |
| Periodo | 09/10/2026 al 22/10/2026 |
| Versión del documento | 1.0.0 |
| Fecha | 30/11/2026 |

## Objetivo del sprint

Entregar una propuesta de ruta propia para los pedidos pendientes, sin depender de un enrutador externo. La distancia es en línea recta desde el depósito de Huancayo y el CO2 usa el factor del equipo: 0,18 kg por kilómetro.

## Historias revisadas

| ID | Historia | Resultado | Evidencia |
|---|---|---|---|
| US-006 | Proponer una ruta con la capacidad del vehículo | Aceptada en el incremento local | `proponer_paradas` en `src/backend/ecologistica/reglas.py` y `POST /api/rutas` |
| US-001, US-003, US-004, US-005 | Núcleo de registro del Sprint 2 | Se mantienen y se vuelven a ejecutar | `src/frontend` y `python -m unittest tests.test_reglas` (8 pruebas) |

## Lo que quedó fuera

El mapa de calles, la reoptimización, los indicadores agregados y la administración de usuarios no forman parte de este sprint. La propuesta ordena paradas; no simula el tránsito de El Tambo, Huancayo o Chilca.

## Demostración

1. Iniciar sesión como operador.
2. Registrar un vehículo, un punto WGS84 y un pedido de carga general.
3. Elegir el vehículo y pulsar «Proponer ruta».
4. La pantalla muestra kilómetros, kg de CO2 y los pedidos que no caben.

## Decisión

El incremento se acepta como propuesta interna. No se presenta como una ruta de calle ni como el cierre del producto.
