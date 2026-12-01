# OWASP

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Referencia | OWASP Top 10 2021, aplicada al incremento Python de este repositorio |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

La API no usa base de datos en este incremento. Las filas describen el código que está en `src/backend/ecologistica/servidor.py` y `servicio.py`.

| ID | Riesgo | Qué hace hoy el incremento | Brecha |
|---|---|---|---|
| A01 | Control de acceso roto | Los recursos de vehículos, puntos, pedidos y rutas exigen un token Bearer emitido al iniciar sesión. | El token no distingue roles. Cualquier sesión de operador puede registrar. |
| A02 | Fallos criptográficos | La clave de demostración no viaja de vuelta en las listas. | SHA-256 sin sal no es adecuado fuera del aula. No hay HTTPS en `127.0.0.1`. |
| A03 | Inyección | No hay consultas SQL. El distrito, la coordenada, el peso y el tipo de carga se validan antes de guardar. | Un JSON mal formado responde 400. |
| A04 | Diseño inseguro | RN-016 impide persistir explosivos, residuos peligrosos y cualquier tipo distinto de GENERAL. | La regla está en el servidor, no solo en el combo de la pantalla. |
| A05 | Configuración de seguridad | Las respuestas llevan `X-Content-Type-Options: nosniff`. La API usa `Cache-Control: no-store`. | Faltan cabeceras de transporte seguro porque el servicio es local. |
| A06 | Componentes vulnerables | El servidor usa la biblioteca estándar de Python. Las pruebas de extremo a extremo declaran Playwright como dependencia de desarrollo y no forman parte del producto. | Hay que revisar esa dependencia cuando se instale. |
| A07 | Fallos de identificación | Al empezar el inicio de sesión se evalúa el bloqueo. Tres fallos bloquean 15 minutos. Si el plazo venció, el contador vuelve a cero antes de comprobar la clave. | El usuario de demostración está fijo en el código. |
| A08 | Integridad de software y datos | El pedido prohibido no se agrega a la lista. | No hay firma de artefactos ni registro de auditoría. |
| A09 | Fallos de registro y alerta | El servidor no escribe un registro de seguridad. | No hay alerta cuando una cuenta se bloquea. |
| A10 | Falsificación de solicitudes del lado del servidor | La propuesta de ruta no llama a servicios externos. | No aplica un cliente HTTP saliente en este incremento. |

## Decisión

El incremento es demostrable en local y deja cerrada la regla de carga prohibida. No se declara como una aplicación endurecida para internet.
