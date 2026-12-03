# Radiadores de Información (Information Radiators)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Marco ágil utilizado | Scrum de cuatro sprints de 14 días, dentro de un acta y un presupuesto predictivos |
| Fecha | 05/11/2026 |
| Versión | 1.0.0 |

Las capturas son del espacio EcoLogística, tablero EC board, con Yimer Edyson Zevallos Melendres, Bryan Antony Pomachagua Yapias y Josemaria Piero Cajamalqui Dávila. Los diagramas de más abajo siguen la línea del acta. Las imágenes son el tablero que el equipo tiene abierto.

![Resumen del tablero](evidencias/jira-resumen.jpg)

![Actividad reciente](evidencias/jira-actividad.jpg)

![Cronograma](evidencias/jira-cronograma.png)

![Backlog](evidencias/jira-backlog.png)

## 1. Burndown Chart (Trabajo Restante)

```mermaid
xychart-beta
    title "Historias restantes"
    x-axis ["11-09", "24-09", "08-10", "22-10", "05-11"]
    y-axis "Historias" 0 --> 16
    line "Real" [15, 15, 11, 10, 10]
    line "Ideal" [15, 11.25, 7.5, 3.75, 0]
```

| Corte | Historias restantes | Tasa ideal |
|---|---:|---:|
| 11/09/2026 | 15 | 15 |
| 24/09/2026 | 15 | 11,25 |
| 08/10/2026 | 11 | 7,50 |
| 22/10/2026 | 10 | 3,75 |
| 05/11/2026 | 10 | 0 |

La línea ideal baja 3,75 historias por sprint. La línea real no se movió en el Sprint 1, bajó 4 en el Sprint 2, bajó 1 en el Sprint 3 y no bajó en el Sprint 4. Al cierre quedan 10 historias. La velocidad observada del último sprint es cero.

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

```mermaid
xychart-beta
    title "Hechas contra alcance"
    x-axis ["24-09", "08-10", "22-10", "05-11"]
    y-axis "Historias" 0 --> 16
    line "Alcance previsto" [15, 15, 15, 15]
    line "Hechas" [0, 4, 5, 5]
```

| Corte | Historias hechas | Alcance previsto |
|---|---:|---:|
| 24/09/2026 | 0 | 15 |
| 08/10/2026 | 4 | 15 |
| 22/10/2026 | 5 | 15 |
| 05/11/2026 | 5 | 15 |

El alcance previsto no creció ni se recortó en el acta. La separación entre las dos líneas es trabajo no aceptado, no un cambio de alcance. Lo que sí cambió, después del corte y sin tocar el BAC, es la forma de mostrar la ruta: el mapa puede dibujar la calle y el CO₂ sigue en la línea recta.

## 3. Task Board / Tablero Kanban

| Por hacer | En curso | Hecho |
|---|---|---|
| US-002 usuarios. US-008 reoptimizar. Seguimiento de la entrega, exportación, auditoría y parámetros. PostgreSQL y FastAPI, que siguen en la decisión de stack y no en el proceso que corre. | Ninguna historia nueva al 05/11/2026. La sustentación y el video están pendientes de grabación, no de desarrollo. | US-001 sesión. US-003 vehículos. US-004 puntos. US-005 pedidos. US-006 ruta. En el panel también se ven conductores, fechas e indicadores de esa operación. |

El cuello de botella no es una columna “en curso” atascada. Es el salto de “por hacer” a “hecho”: después de la ruta, el tablero dejó de mover tarjetas. La causa está en el burndown del Sprint 4.

## 4. Mood Chart (Estado de Ánimo del Equipo)

No hay una encuesta diaria. La celda resume lo que cada retrospectiva escrita dejó de esa persona. No es un puntaje.

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint final |
|---|---|---|---|---|
| Zevallos Melendres, Yimer Edyson. Director. | Presión: la línea base se corrigió y el código de las historias todavía no estaba en el repositorio. | Alivio: la demostración local ya recorre sesión, vehículo, punto y pedido. | Concentración: la ruta y el CO₂ tienen que decir lo mismo que la pantalla. | Exigencia: la narración no puede adelantarse a lo que el panel muestra. |
| Pomachagua Yapias, Bryan Antony. Reglas de distrito y de carga. | La regla de los tres distritos estaba en el documento y faltaba verla rechazar un punto. | La regla ya rechaza el distrito ajeno y la carga prohibida. | Cuidado de no heredar el factor ni el depósito de otro grupo. | Confirma, antes de exponer, que un explosivo sigue rechazado. |
| Cajamalqui Dávila, Josemaria Piero. Etiquetas y mensajes. | Los textos del formulario todavía no bastaban para una revisión. | El mensaje de RN-016 ya se puede leer en la demostración. | El mapa y la lista tienen que entenderse sin explicación extra. | Recorre el panel con teclado y revisa que el mensaje de error sea el de la pantalla. |

**Interpretación del clima.** El Sprint 1 fue el más tenso porque el repositorio no podía demostrarse. El Sprint 2 bajó esa tensión. El Sprint 3 y el cierre volvieron a subir la exigencia, no por un conflicto entre las tres personas, sino por la decisión de no marcar como hecho lo que la pantalla no muestra. Yimer concentra la narración; la retrospectiva del Sprint 4 pide que Bryan y Josemaria puedan repetir la ruta sin depender de una sola persona.

## 5. Tableros de Retrospectiva

| Sprint | Lo que funcionó | Oportunidad de mejora | Acción que quedó |
|---|---|---|---|
| 3 | Las reglas de negocio viven en Python, separadas de la pantalla. | No presentar Git, Docker o un diagrama como si fueran el stack del producto. | Medir con las pruebas que sí existen. |
| 4 | El mapa, los pedidos y la cifra de CO₂ están en el mismo panel. | No copiar cifras, depósito ni factor de otro grupo. No declarar Firefox o WebKit sin la corrida. | Una prueba por cada historia que se declare hecha. Repetir la ruta HYB-101 antes de la exposición. |

La evidencia escrita está en `docs/03 Implementación/Sprint 03/02 Retrospectiva del Sprint V_1_0_0.md` y en `docs/03 Implementación/Sprint 04/02 Retrospectiva del Sprint V_1_0_0.md`.
