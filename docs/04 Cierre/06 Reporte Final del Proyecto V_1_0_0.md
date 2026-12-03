# Reporte Final del Proyecto (Final Project Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística – Sistema de Optimización de Rutas Sostenibles |
| Equipo | Híbridos |
| Director | Zevallos Melendres, Yimer Edyson |
| Integrantes | Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Fecha de cierre del acta | 05/11/2026 |
| Fecha de este informe | 03/12/2026 |
| Versión | 1.0.0 |

## 1. Descripción General del Proyecto

El acta del 27/08/2026 autoriza un sistema web para planificar el reparto en El Tambo, Huancayo y Chilca. El problema que nombra es concreto: los recorridos no integran la capacidad del vehículo, la ventana horaria y las emisiones, y por eso crecen la distancia, el combustible y el CO₂ estimado. El producto que se cierra es un panel con API en Python y pantalla en React. La ruta sale del depósito de Huancayo (−12,0689; −75,2103), ordena las paradas por vecino más cercano, respeta la carga y estima 0,18 kg de CO₂ por kilómetro de línea recta. El mapa puede dibujar además la calle. Esa línea es referencia visual y no sustituye la cifra oficial.

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

**Objetivos y criterios de éxito.** De forma predictiva, el acta pidió seis capacidades el 05/11/2026: autenticación, vehículos, puntos WGS84, pedidos, rutas e indicadores, solo en los tres distritos. El backlog de planificación partió ese objetivo en quince historias.

**Evidencia de cumplimiento.** De forma adaptativa se aceptó el panel que corre. Están la sesión con bloqueo de 15 minutos, la flota, los puntos, los pedidos de carga general, la ruta y la pantalla de indicadores. Cada registro guarda fecha y hora. Los conductores de la muestra son los otros dos integrantes y no tienen clave de acceso al panel.

**Variaciones, causas e impacto.** Diez historias del backlog no tienen incremento aceptado. La causa es el tiempo consumido en corregir la línea base y en construir el núcleo, no un recorte firmado del acta. El impacto es un SPI de 0,3333. El cierre no declara terminado el producto de quince historias.

### 2.2 Calidad

**Requisitos y criterios de aceptación.** La sesión no abre con una clave incorrecta. Si el bloqueo de 15 minutos ya venció, el contador vuelve a cero al empezar el intento, antes de validar la clave. El punto fuera de El Tambo, Huancayo o Chilca se rechaza. El pedido explosivo se rechaza por RN-016 y no aumenta la lista. La ruta no pasa la capacidad del vehículo.

**Verificación y validación.** Ocho pruebas unitarias en verde. Un flujo Playwright en Chromium, el 30/11/2026, en 1,6 s. La revisión OWASP y la revisión WCAG se hicieron sobre este código. El operador puede recorrer el ingreso, un pedido, la flota, los conductores, la ruta y los indicadores.

**Requisitos eximidos o variaciones.** No hay Quality Gate de SonarQube. Firefox y WebKit no se corrieron. No hay muestra de usabilidad de cinco personas ni puntaje SUS. FastAPI y PostgreSQL están en la decisión de stack y no en el proceso que se demuestra. Esas ausencias quedan escritas para no presentarlas como hechas.

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha planificada | Fecha real | Variación / Impacto |
|---|---|---|---|---|
| Acta de constitución | Predictivo | 27/08/2026 | 27/08/2026 | En plazo. Versión 1.1.0 tras la retroalimentación. |
| Inicio de los cuatro sprints | Predictivo | 11/09/2026 | 11/09/2026 | El ritmo de 14 días se sostuvo. |
| Sprint 1. Línea base | Predictivo | 24/09/2026 | 24/09/2026 | Documentos corregidos. Las historias todavía sin código en el repositorio. |
| Sprint 2. Núcleo de registros | Adaptativo | 08/10/2026 | 08/10/2026 | Sesión, vehículos, puntos y pedidos demostrados en local. |
| Sprint 3. Ruta | Adaptativo | 22/10/2026 | 22/10/2026 | Quinta historia aceptada. EV queda en USD 3.391,73. |
| Cierre del acta | Predictivo | 05/11/2026 | 05/11/2026 como fecha, no como alcance | SPI 0,3333. Quedan 10 historias fuera. |
| Panel que se sustenta | Adaptativo | 05/11/2026 | 03/12/2026 en la forma que se abre hoy | Misma operación, con fechas, conductores, indicadores y trazo de calle de referencia. |

### 2.4 Costo

**Presupuesto aprobado.** BAC USD 10.175,20. Personal USD 8.500 por 530 horas. Contingencia 12 %. La tolerancia no se usó para contratar nube.

**Costo final del trabajo imputado.** AC USD 3.825,00. EV USD 3.391,73. CPI 0,8867. CV USD −433,27.

**Variación e impacto.** Se gastó el 37,59 % del BAC para ganar el 33,33 %. La fórmula seleccionada para “seguir hasta el final” da USD 26.775,06 y no se adopta como presupuesto nuevo. El cierre administrativo del producto demostrable no ejecuta esa cifra.

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo | Impacto real | Respuesta aplicada |
|---|---|---|---|
| La distancia en línea recta se aleja de la calle | Riesgo | El CO₂ no representa el recorrido de manejo | Se declara el factor 0,18 sobre la línea recta. El mapa puede mostrar la calle sin cambiar los 11,41 km ni los 2,054 kg de la muestra. |
| Copiar datos o arquitectura de otro grupo del mismo caso | Riesgo | El docente vería dos proyectos iguales | Depósito, factor, placas, correos y capturas son de Híbridos. El otro grupo no se usa como fuente. |
| SonarQube no se ejecutó | Impedimento | No hay Quality Gate para citar | La calidad se escribe con las pruebas que sí corrieron. El tablero Jira sí está capturado en `docs/04 Cierre/evidencias`. |
| La muestra de usabilidad tiene tres personas | Impedimento | No hay puntaje SUS defendible | No se publica un número. Se dice que la muestra externa no se hizo. |
| El Sprint 1 no dejó código de las historias | Incidente | El burndown no bajó en el primer corte | El Sprint 2 implementó las cuatro historias de registro. |
| La API sigue en memoria y en la biblioteca estándar | Impedimento | La demostración no sobrevive a reiniciar el proceso | Se dice en la guía de despliegue. No se presenta PostgreSQL como si ya corriera. |

## 4. Evaluación del Éxito y Cierre

**Satisfacción de los interesados.** El patrocinador es el docente de Taller de Proyectos 2. Su criterio, leído en la retroalimentación, fue que el discurso, los documentos y la pantalla digan lo mismo. Ese criterio se cumple en el panel de las seis secciones y no se cumple en las quince historias. No hay una encuesta externa de satisfacción.

**Satisfacción y reconocimiento del equipo.** Los tres integrantes cierran un núcleo que pueden mostrar. La retrospectiva pide que la demostración de la ruta no dependa de una sola persona: Bryan confirma el rechazo de la carga prohibida y Josemaria recorre las etiquetas y el teclado.

**Transición operativa y cierre administrativo.** No hay paso a producción ni URL pública. La transición es el repositorio: `frontend` para la pantalla, `src/backend` para las reglas y la API, `docs/04 Cierre` para estos siete reportes y `docs/05 Video proyecto` para el MP4 que el equipo graba. El video no está reemplazado por un guion dentro del código. El producto de quince historias queda abierto. El producto demostrable queda cerrado en la versión que el README explica cómo ejecutar.
