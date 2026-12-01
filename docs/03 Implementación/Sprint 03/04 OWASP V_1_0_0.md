# Reporte de Seguridad — OWASP Top 10 2025

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Alcance y criterio de lectura

La revisión cubre la API de `src/backend/ecologistica/servidor.py` y el panel de `frontend/src`. No hay base de datos en ejecución. Una fila en verde significa que el incremento actual ya hace ese control, no que el sistema esté listo para internet.

## 1. Matriz de revisión OWASP Top 10 2025

| ID | Riesgo | Qué hace el incremento | Brecha |
|---|---|---|---|
| A01 | Control de acceso roto | Vehículos, puntos, pedidos y rutas exigen Bearer. | El token no distingue roles. |
| A02 | Fallos criptográficos | La clave no vuelve en los listados. | SHA-256 sin sal. No hay HTTPS en local. |
| A03 | Inyección | No hay SQL. Distrito, coordenada, peso y tipo se validan antes de guardar. | Un JSON mal formado responde 400. |
| A04 | Diseño inseguro | RN-016 impide persistir lo que no sea carga general. | La regla está en el servidor. |
| A05 | Configuración | `X-Content-Type-Options: nosniff`. La API usa `no-store`. | Falta transporte seguro porque el servicio es local. |
| A06 | Componentes | La API usa la biblioteca estándar. Playwright es de desarrollo. | Revisar esa dependencia al instalarla. |
| A07 | Identificación | Al empezar la sesión se evalúa el bloqueo. Tres fallos bloquean 15 minutos. | El usuario de demostración está fijo en el código. |
| A08 | Integridad | El pedido prohibido no entra a la lista. | No hay firma de artefactos ni auditoría. |
| A09 | Registro | El servidor no escribe un registro de seguridad. | No hay alerta cuando una cuenta se bloquea. |
| A10 | SSRF | La ruta no llama a servicios externos. | No hay cliente HTTP saliente. |

## 2. Security Hotspots y vulnerabilidades críticas

El punto que no debe pasar a una exposición pública es el hash sin sal y el servicio solo en `127.0.0.1`. No se encontró un camino para guardar un explosivo: la prueba y el flujo Playwright lo rechazan con RN-016.

## 3. Evidencia del cierre de Bajo revisión

El flujo del 30/11/2026 registró un pedido explosivo y la pantalla mostró RN-016. Después registró carga general y obtuvo la ruta. Esa corrida está en `pruebas/flujo-registro.spec.js` (1 prueba, 1,6 s, Chromium).

## Control de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0.0 | 30/11/2026 | Matriz sobre el código del panel y de la API |
