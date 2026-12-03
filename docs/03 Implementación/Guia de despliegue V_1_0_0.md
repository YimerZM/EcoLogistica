# Guía de despliegue

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Versión | 1.0.0 |

## 1. Requisitos

Python 3.12 o superior y Node.js 20 o superior.

## 2. API

Desde `src/backend`:

```text
python -m unittest tests.test_reglas
python -m ecologistica
```

La API queda en http://127.0.0.1:8765.

## 3. Panel

Desde `frontend`:

```text
npm install
npm run dev
```

El panel de desarrollo queda en http://localhost:5173 y habla con la API por el proxy de Vite. La cuenta de demostración es `yimer.zevallos@gmail.com` / `operador123`. El botón «Ver una operación de muestra» entra con esa cuenta.

## 4. Construcción

`npm run build` dentro de `frontend` genera `frontend/dist`. Si esa carpeta existe, http://127.0.0.1:8765 sirve el mismo panel: ingreso, inicio, pedidos, vehículos, conductores, rutas e indicadores. Las capturas de `evidencias/panel` salen de esa dirección.

## 5. Lo que no hay

No hay URL pública ni base de datos contratada. El flujo `.github/workflows/deploy-production.yml` solo comprueba que el proceso local responde.
