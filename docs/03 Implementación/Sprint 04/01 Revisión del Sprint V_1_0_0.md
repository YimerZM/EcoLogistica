# Revisión del Sprint

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Integrantes | Zevallos Melendres, Yimer Edyson (director); Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Curso | Taller de Proyectos 2 (NRC 30142) |
| Sprint | 4 |
| Periodo | 23/10/2026 al 05/11/2026 |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Objetivo

Cerrar la verificación del incremento que sí existe: inicio de sesión, vehículo, punto, pedido y propuesta de ruta. Las pruebas de extremo a extremo están escritas en `pruebas/flujo-registro.spec.js`. El flujo de referencia que ya se ejecutó en este equipo es `python -m unittest tests.test_reglas` (8 pruebas en verde).

## Historias y evidencia

| ID | Resultado al cierre del sprint | Dónde se ve |
|---|---|---|
| US-001 | El contador se evalúa al comenzar la sesión | `preparar_contador` y la prueba del bloqueo vencido |
| US-003 | Alta de vehículo | formulario Vehículo |
| US-004 | Punto WGS84 en los tres distritos | formulario Punto de entrega |
| US-005 | Pedido general en PENDIENTE; carga prohibida rechazada | RN-016 |
| US-006 | Lista ordenada, kilómetros y kg CO2 | formulario Propuesta de ruta |

## Historias que no se aceptan en este sprint

US-002, US-007, US-008 y US-009 a US-015 siguen fuera del incremento. No hay mapa de calles ni reoptimización.

## Integración continua

| Flujo | Archivo | Qué comprueba |
|---|---|---|
| ci | `.github/workflows/ci.yml` | Las pruebas unitarias en cada push y pull request |
| tests | `.github/workflows/tests.yml` | El mismo conjunto, con detalle |
| deploy-production | `.github/workflows/deploy-production.yml` | Que el proceso local responde en el puerto 8765 |

No hay una URL pública de producción. El presupuesto no incluye un hosting contratado y el servicio de demostración es local.
