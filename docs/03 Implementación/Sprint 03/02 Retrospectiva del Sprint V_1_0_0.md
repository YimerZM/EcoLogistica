# Retrospectiva del sprint

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Equipo | Híbridos |
| Sprint | 3 |
| Fecha | 22/10/2026 |
| Versión | 1.0.0 |

## ¿Qué aprendimos?

El formulario cumplía las reglas, pero no se podía defender. En cuanto el operador pide “muéstrame dónde cae el punto”, hace falta mapa, lista paginada y una cifra de kilómetros. También aprendimos a no copiar la solución de otro grupo del mismo caso: ellos enrutan por calle con un servicio externo; Híbridos declara la línea recta y el factor 0,18.

## ¿Qué estamos haciendo bien?

- La regla de los tres distritos y la de la carga prohibida están en Python, no solo en el combo de la pantalla.
- El contador de intentos se revisa al empezar la sesión.
- El mapa se carga cuando hace falta, no en el ingreso.

## ¿Qué podemos hacer mejor?

### Personas

Yimer concentra la narración del alcance. Bryan y Josemaria tienen que poder abrir el panel y repetir la ruta sin depender de una sola persona.

### Relaciones

Las decisiones de stack quedaron escritas, pero el discurso de la exposición se adelantó a la pantalla. A partir de este sprint se muestra primero y se explica después.

### Procesos

Cada historia que se marque hecha necesita una captura en `evidencias/` del mismo día.

### Herramientas

Falta ejecutar SonarQube con token del equipo. El archivo `sonar-project.properties` ya apunta a `src/backend/ecologistica` y a `frontend/src`.

### Acciones a realizar

| Acción | Responsable | Fecha |
|---|---|---|
| Repetir la ruta HYB-101 antes de grabar | Zevallos Melendres, Yimer Edyson | Antes del video |
| Revisar que un explosivo siga rechazado en el panel | Pomachagua Yapias, Bryan Antony | Sprint 4 |
| Recorrer el panel con teclado | Cajamalqui Dávila, Josemaria Piero | Sprint 4 |

## Seguimiento de acciones

Las tres acciones alimentan la revisión del Sprint 4. No se cierran en esta retrospectiva.

## Control de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0.0 | 30/11/2026 | Retrospectiva alineada al panel |
