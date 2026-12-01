# Analisis PlayWrigth

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Herramienta prevista | Playwright |
| Versión del documento | 1.0.0 |
| Fecha | 30/11/2026 |

El nombre del archivo conserva la grafía pedida por la consigna.

## Qué está escrito

`pruebas/flujo-registro.spec.js` tiene dos casos:

1. El operador inicia sesión, registra el vehículo HYB-204, un punto en Huancayo, un pedido general y pide la propuesta de ruta. El texto esperado contiene «kg CO2».
2. Un pedido con tipo explosivo muestra el mensaje RN-016 y no debe quedar planificado.

`pruebas/playwright.config.js` arranca `python -m ecologistica` y usa `http://127.0.0.1:8765`.

## Qué no se afirma

En esta preparación no se ejecutaron Chromium, Firefox ni WebKit, y no hay capturas de esos navegadores en el repositorio. Por eso este documento no publica TTFB, FCP ni LCP. Inventar esos tres valores rompería la evidencia.

La verificación que sí corrió es la de unidad, el 30/11/2026: 8 pruebas, resultado OK.

## Cómo ejecutarlas cuando los navegadores estén instalados

Desde la carpeta `pruebas`, con Node.js:

```text
npm install
npx playwright install
npx playwright test
```

El servidor de la aplicación tiene que poder usar el puerto 8765.
