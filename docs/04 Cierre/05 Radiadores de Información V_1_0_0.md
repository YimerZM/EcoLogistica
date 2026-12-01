# Radiadores de Información

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha | 05/11/2026 |
| Versión | 1.0.0 |

No hay capturas de Jira en este repositorio. El equipo no publica un tablero que no es suyo. Los radiadores de abajo se arman con las historias y con el resultado de las pruebas.

## Burndown del alcance comprometido

Quince historias al inicio. Cada sprint cierra las que el incremento realmente contiene.

| Corte | Historias restantes |
|---|---|
| Inicio, 11/09/2026 | 15 |
| Fin del Sprint 1, 24/09/2026 | 15 (el sprint dejó especificación, no código) |
| Fin del Sprint 2, 08/10/2026 | 11 |
| Fin del Sprint 3, 22/10/2026 | 10 |
| Corte del 05/11/2026 | 10 |

## Burnup

| Corte | Historias hechas | Historias previstas al cierre |
|---|---|---|
| 24/09/2026 | 0 | 15 |
| 08/10/2026 | 4 | 15 |
| 22/10/2026 | 5 | 15 |
| 05/11/2026 | 5 | 15 |

La línea de hecho se separa de la línea prevista desde el Sprint 1 y no vuelve a juntarse.

## Kanban del incremento

| Por hacer | En curso | Hecho |
|---|---|---|
| US-002, US-007, US-008, US-009 a US-015 | Ninguna al corte | US-001, US-003, US-004, US-005, US-006 |

## Ánimo del equipo

En la retrospectiva del Sprint 4 el acuerdo fue no marcar como hecho lo que no está en la pantalla. Ese acuerdo baja la tensión de la defensa: se muestra el registro y la ruta, y se dice qué falta.

## Pruebas

El radiador técnico vigente es la salida de `python -m unittest tests.test_reglas`: 8 pruebas, OK, medida el 30/11/2026.
