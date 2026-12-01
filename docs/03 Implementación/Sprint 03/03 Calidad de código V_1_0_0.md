# Calidad de código

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Sprint | 3 |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Alcance medido

Se revisó el incremento que está en el repositorio: `src/backend/ecologistica` y `src/frontend`. No hay un servidor de SonarQube configurado con token en este proyecto, así que este informe no inventa un Quality Gate ni un porcentaje de cobertura de esa herramienta. El archivo `sonar-project.properties` solo deja preparado el análisis para cuando el equipo tenga SonarCloud.

## Evidencia que sí se ejecutó

El 30/11/2026, desde `src/backend`:

```text
python -m unittest tests.test_reglas
Ran 8 tests in 0.002s
OK
```

Las ocho pruebas cubren el contador de intentos al iniciar la sesión, el bloqueo de 15 minutos, la carga prohibida, la geolocalización de los tres distritos, el pedido que no se guarda y la propuesta de ruta que respeta la capacidad.

## Hallazgos de la lectura del código

| Hallazgo | Dónde | Efecto |
|---|---|---|
| La clave se guarda con SHA-256 y sin sal | `servicio.py` | Sirve para la demostración local. No es un almacenamiento de contraseñas para producción. |
| Los datos viven en memoria | `Servicio` | Al reiniciar el proceso se pierden vehículos, puntos y pedidos. |
| La ruta no usa la red vial | `proponer_paradas` | El orden y los kilómetros no representan calles. |
| Las listas de la API se cortan en 12 ítems | `paginar` | Evita devolver colecciones completas en una sola respuesta. |

## Quality Gate

Estado: no ejecutado en SonarQube. El criterio interno del equipo para este sprint es que las 8 pruebas pasen y que un pedido prohibido no quede persistido. Ese criterio se cumplió en la ejecución local.
