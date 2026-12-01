# Evidencia de cobertura — 30/11/2026

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |

No hay captura de SonarQube. La cobertura que sí se ejecutó es la de las pruebas del repositorio.

## Frontend (panel)

El flujo `pruebas/flujo-registro.spec.js` recorrió ingreso, pedido prohibido, pedido general y ruta.

```text
ok 1 flujo-registro.spec.js › el operador recorre pedidos y obtiene la ruta del equipo (748ms)
1 passed (1.6s)
```

Navegador: Chromium. Firefox y WebKit no se ejecutaron en esta fecha.

## Backend (unittest)

Desde `src/backend`:

```text
python -m unittest tests.test_reglas
Ran 8 tests
OK
```

Cubren el contador al iniciar la sesión, el bloqueo de 15 minutos, la carga prohibida, los tres distritos y la ruta que respeta la capacidad.

## Historial

| Fecha | Qué se corrió | Resultado |
|---|---|---|
| 30/11/2026 | 8 pruebas unitarias | OK |
| 30/11/2026 | 1 flujo Playwright en Chromium | OK |
