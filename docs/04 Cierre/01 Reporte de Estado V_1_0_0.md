# Reporte de Estado del Proyecto (Status Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Director | Zevallos Melendres, Yimer Edyson |
| Integrantes | Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Fecha de corte | 05/11/2026 |
| Periodo que cierra | Cuarto sprint, 23/10/2026 al 05/11/2026 |
| Versión | 1.0.0 |

El corte de valor ganado sigue siendo el 05/11/2026, la fecha de cierre del acta. El panel que se abre después de esa fecha muestra la misma operación, con conductores, fechas de registro e indicadores en pantalla. Esas pantallas no reabren el presupuesto.

## 1. Información de Alcance

**Logros completados.** Al corte están aceptadas cinco historias de las quince de la línea base: iniciar sesión (US-001), registrar vehículos (US-003), registrar puntos WGS84 (US-004), registrar pedidos de carga general (US-005) y proponer la ruta por vecino más cercano con capacidad (US-006). El panel que el docente puede ejecutar en http://127.0.0.1:8765 recorre esas historias en seis secciones: Inicio, Pedidos, Vehículos, Conductores, Rutas e Indicadores. La cuenta de demostración es `yimer.zevallos@gmail.com`. El depósito de cálculo es Huancayo (−12,0689; −75,2103). El factor de CO₂ es 0,18 kg por kilómetro de línea recta. Los litros salen del consumo de cada unidad (HYB-101 a 0,11 L/km y HYB-220 a 0,16 L/km).

**Cambios al alcance.** No se agregaron historias al acta. Sí se precisó, después del corte, cómo se muestra la ruta: el mapa puede dibujar la calle como referencia visual, y esa línea no cambia los kilómetros ni el CO₂. También se muestran la fecha de cada registro y el desglose por día y por distrito. Siguen fuera de lo entregado la administración de usuarios, la reoptimización, el seguimiento de la entrega en calle, la exportación de reportes, PostgreSQL y una URL pública.

**Información de calidad.** Ocho pruebas unitarias pasan en `src/backend`. El flujo de Playwright en Chromium pasó el 30/11/2026: una prueba, 1,6 s. Un pedido marcado como explosivo no se guarda (RN-016). Un punto fuera de El Tambo, Huancayo o Chilca no se guarda. No hay Quality Gate de SonarQube ejecutado. La muestra de usabilidad tiene a los tres integrantes; la consigna de una muestra externa pide al menos cinco personas y esa muestra no se hizo.

## 2. Información de Cronograma

**Actividades o hitos planificados y no completados.** El acta fijó el MVP el 05/11/2026, con cuatro sprints de 14 días desde el 11/09/2026. En esa fecha el panel se puede demostrar, pero no cubre las quince historias. Quedaron sin cerrar, entre otras, la gestión de usuarios, la reoptimización y los reportes exportables.

**Causa raíz.** El Sprint 1 cerró la línea base documental y no dejó código de las historias en el repositorio. El Sprint 2 recuperó cuatro historias. La ruta entró en el Sprint 3. El Sprint 4 se usó en verificación y en alinear el discurso con la pantalla, no en abrir las diez historias restantes. El calendario de cuatro sprints se cumplió como ritmo; el alcance no.

**Impacto en la ruta crítica.** SPI = 0,3333. El cierre previsto ya llegó con un tercio del valor. Agregar las historias faltantes después del 05/11/2026 alarga la ruta crítica; no cabe dentro del calendario del acta.

**Acciones correctivas o preventivas.** Se declara hecho solo lo que la pantalla muestra y lo que una prueba cubre. No se presenta el trazado de calle como si fuera el cálculo oficial. No se publica un puntaje de SonarQube ni de usabilidad que el equipo no haya medido.

## 3. Información de Costos

**Fondos ejecutados en este periodo.** El cuarto sprint imputa USD 956,25, la cuarta parte de los USD 3.825,00 acumulados. Ese acumulado es el 45 % de los USD 8.500 de personal del presupuesto. Licencias y nube siguen en cero: GitHub, el entorno local y las herramientas usadas no se contrataron.

**Causa raíz de la variación.** El valor ganado al corte es USD 3.391,73 (5/15 del BAC de USD 10.175,20). El costo imputado es USD 3.825,00. CV = USD −433,27. El núcleo costó un poco más que el tercio del presupuesto que representan esas cinco historias, porque el equipo siguió reunido los cuatro sprints aunque el alcance se detuvo en la quinta historia.

**Impacto en el presupuesto o en la reserva.** La contingencia del presupuesto es 12 %. La variación de USD 433,27 cabe en una lectura de reserva, pero no autoriza a tratar el proyecto como terminado: el SPI muestra que el plazo sí se consumió.

**Acciones.** No se contrata nube para “completar” el despliegue en el cierre. Si el alcance aceptado es el panel actual, no se ejecuta más presupuesto. Si se exigiera construir las diez historias restantes al ritmo y al costo actuales, la fórmula que junta costo y plazo da USD 26.775,06. Esa cifra es una lectura, no un presupuesto nuevo.

## 4. Proyección (Look Ahead)

**Entregables del próximo periodo.** El siguiente acto del equipo no es otro sprint de desarrollo dentro del acta. Es la sustentación: 10 minutos de gestión y 10 minutos de demostración del panel, más el video de unos 5 minutos que el equipo graba y deja en `docs/05 Video proyecto`.

**Costos del próximo periodo.** La grabación y la sustentación no agregan una línea nueva al BAC. Siguen dentro del tiempo ya imputado del equipo.

## 5. Riesgos, Incidentes y Comentarios

**Riesgos.** La línea recta puede alejarse de la calle real. El mapa avisa esa diferencia al dibujar la calle cuando el servicio responde, y el CO₂ permanece en 0,18 kg por kilómetro recto. Otro riesgo es que el discurso nombre herramientas que no están en el código. El stack que corre es React y Python de biblioteca estándar, con datos en memoria. FastAPI y PostgreSQL siguen siendo la decisión documentada, no el proceso que se demuestra.

**Incidentes.** No hay tablero Jira del equipo, así que los radiadores están en tablas y diagramas de este repositorio, no en capturas de otra cuenta. La muestra de usabilidad sigue en tres personas.

**Comentarios.** Yimer Edyson Zevallos Melendres responde por que lo que se dice coincida con http://127.0.0.1:8765. Bryan Antony Pomachagua Yapias cuida las reglas de distrito y de carga. Josemaria Piero Cajamalqui Dávila cuida las etiquetas y los mensajes que ve el operador.
