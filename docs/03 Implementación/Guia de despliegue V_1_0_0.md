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

El panel queda en http://localhost:5173 y habla con la API por el proxy de Vite. La cuenta de demostración es `operador@ecologistica.test` / `operador123`.

## 4. Construcción

`npm run build` dentro de `frontend` genera `frontend/dist`. Si esa carpeta existe, la API también puede servir el panel construido.

## 5. Lo que no hay

No hay URL pública ni base de datos contratada. El flujo `.github/workflows/deploy-production.yml` solo comprueba que el proceso local responde.
