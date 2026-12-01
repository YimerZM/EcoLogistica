# Analisis PlayWrigth

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Versión | 1.0.0 |
| Fecha de ejecución | 30/11/2026 |

El nombre del archivo conserva la grafía de la consigna.

## 1. Configuración del entorno de pruebas

### 1.1 Arquitectura de carpetas

| Ruta | Rol |
|---|---|
| `pruebas/playwright.config.js` | Abre el panel en `http://localhost:5173` |
| `pruebas/flujo-registro.spec.js` | Recorre ingreso, pedido prohibido, pedido general y ruta |
| `pruebas/capturar.mjs` | Guarda las capturas de `evidencias/` |
| `frontend/` | Panel React que se prueba |
| `src/backend` | API Python en el puerto 8765 |

### 1.2 Navegadores evaluados

El 30/11/2026 se ejecutó Chromium, el navegador que instala Playwright en este equipo. Firefox y WebKit no se instalaron en esta corrida, así que no se publican resultados de esos dos.

### 1.3 Cómo ejecutar

Con la API en marcha (`python -m ecologistica` desde `src/backend`) y el panel en marcha (`npm run dev` desde `frontend`):

```text
cd pruebas
npx playwright test flujo-registro.spec.js
```

## 2. Pruebas End-to-End (E2E)

### 2.1 Casos críticos cubiertos

El operador entra con la cuenta de demostración, abre Pedidos, intenta un explosivo y ve RN-016, registra una carga general y pide la ruta hasta leer los kilogramos de CO2.

### 2.2 Fragmento representativo

El caso vive en `pruebas/flujo-registro.spec.js`. Entra con la cuenta de demostración, comprueba el texto «12 por página», rechaza el tipo explosivo y espera «kg CO2» después de proponer la ruta.

### 2.3 Resultados de ejecución (30/11/2026)

```text
Running 1 test using 1 worker
ok 1 flujo-registro.spec.js:3:1 › el operador recorre pedidos y obtiene la ruta del equipo (748ms)
1 passed (1.6s)
```

## 3. Monitoreo de rendimiento

No se publicó un Lighthouse inventado. Lo que sí midió `npm run build` está en el informe ambiental: el ingreso no descarga Leaflet; el mapa pesa 43,40 kB gzip y llega al abrir Puntos o Ruta.

## 4. Disponibilidad y resiliencia

Si la API del puerto 8765 no está levantada, el panel no puede iniciar sesión ni proponer la ruta. El flujo de arriba pasó con los dos procesos activos.

## 5. Evidencias

Las capturas de esa sesión están en `evidencias/02-login.png`, `evidencias/04-pedidos.png` y `evidencias/06-ruta.png`.
