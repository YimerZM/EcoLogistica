# Evaluación de Calidad de Código — SonarQube

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Sprint | 3 |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Alcance y método

Se revisó `src/backend/ecologistica` y `frontend/src`. No hay un servidor de SonarQube con token en este proyecto, así que no se publica un Quality Gate ni un porcentaje de cobertura de esa herramienta. `sonar-project.properties` deja el análisis listo para cuando el equipo tenga SonarCloud. La evidencia ejecutada es la de las pruebas.

## 1. Resumen ejecutivo de Quality Gate

Estado: no ejecutado en SonarQube. El criterio interno de este sprint es que las 8 pruebas unitarias pasen y que un pedido prohibido no quede guardado. Ese criterio se cumplió el 30/11/2026.

### Comparación con el snapshot del formulario

El formulario inicial no separaba reglas y pantalla. El panel separa `reglas.py` de las vistas y carga el mapa aparte. No hay un snapshot Sonar anterior contra el cual restar issues.

## 2. Métricas principales

| Medida | Resultado del 30/11/2026 |
|---|---|
| Pruebas unitarias | 8, resultado OK |
| Flujo Playwright en Chromium | 1, resultado OK, 1,6 s |
| Quality Gate Sonar | No ejecutado |
| Cobertura publicada por Sonar | No existe |

### Hallazgos de la lectura del código

| Hallazgo | Dónde | Efecto |
|---|---|---|
| SHA-256 sin sal | `servicio.py` | Vale para la demostración. No es un almacenamiento de producción. |
| Datos en memoria | `Servicio` | Al reiniciar el proceso se pierden los registros nuevos. |
| Ruta en línea recta | `proponer_paradas` | Los kilómetros no son la calle. |

## 3. Plan de remediación y deuda técnica

1. Ejecutar SonarCloud cuando haya token y guardar la captura en `evidencias/`.
2. Sustituir el hash de demostración antes de cualquier despliegue real.
3. No marcar el mapa de calles como hecho mientras la distancia siga siendo en línea recta.

## Control de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0.0 | 30/11/2026 | Informe con el método real: pruebas locales, sin Quality Gate inventado |
