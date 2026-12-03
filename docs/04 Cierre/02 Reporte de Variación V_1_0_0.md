# Reporte de Variación (Variance Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Periodo reportado | 11/09/2026 al 05/11/2026 |
| Fecha de corte | 05/11/2026 |
| Versión | 1.0.0 |

Las cifras salen del presupuesto (BAC USD 10.175,20) y del conteo de historias de la línea base. Quince historias pesan igual. Al corte hay cinco aceptadas, así que el valor ganado es 5/15 del BAC. El costo imputado es el 45 % de los USD 8.500 de personal. Licencias y nube están en cero.

## 1. Variación de Cronograma

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados | Cerrar US-001 a US-015 el 05/11/2026, al terminar el cuarto sprint de 14 días. PV al corte = USD 10.175,20, el 100 % del BAC, porque la fecha de cierre del acta ya llegó. |
| Resultados reales | Cinco historias aceptadas: sesión, vehículos, puntos, pedidos y ruta. EV = USD 3.391,73. El panel se demuestra en local. Las otras diez historias no tienen incremento aceptado. |
| Variación obtenida | SV = EV − PV = 3.391,73 − 10.175,20 = USD −6.783,47. SPI = EV / PV = 0,3333. Se avanzó un tercio del valor en el tiempo previsto para terminarlo. |
| Causa raíz | El primer sprint dejó la documentación y no el código. Las cuatro historias de registro entraron en el segundo sprint y la ruta en el tercero. El cuarto sprint no abrió el resto del backlog: se usó para pruebas y para que el discurso no se adelantara a la pantalla. |
| Respuesta planificada | No se mueve la fecha del acta para hacer parecer que el SPI es 1. En la sustentación se muestra el panel que sí corre y se nombran las historias que faltan. Una historia nueva solo se marca hecha si tiene prueba y se ve en la pantalla. |

## 2. Variación de Costo

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados | BAC USD 10.175,20. De ese total, USD 8.500 son personal (530 horas). El resto es contingencia y partidas de herramienta o nube que en la estimación académica quedaron en cero cuando la herramienta es gratuita. |
| Resultados reales | AC = USD 3.825,00. Es el 45 % de la línea de personal, repartido en cuatro sprints de USD 956,25. No se pagó nube ni licencia. |
| Variación obtenida | CV = EV − AC = 3.391,73 − 3.825,00 = USD −433,27. CPI = EV / AC = 0,8867. Cada dólar imputado compró menos de un dólar de valor con este reparto uniforme de historias. El porcentaje gastado sobre el BAC es 37,59 %. |
| Causa raíz | El equipo mantuvo el ritmo de los cuatro sprints después de que el alcance se detuvo en cinco historias. El costo siguió; el valor ganado no volvió a subir en el cuarto sprint (el EV del 22/10/2026 y el del 05/11/2026 son el mismo: USD 3.391,73). |
| Respuesta planificada | No se carga más costo de infraestructura para compensar el plazo. Si el docente acepta el panel actual como cierre del producto demostrable, el presupuesto no se ejecuta más allá de lo ya imputado. |

## 3. Variación de Calidad

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados | Cada historia aceptada con su criterio: la sesión se bloquea a los 3 fallos durante 15 minutos y el contador se restablece al empezar el intento si el bloqueo ya venció; el punto es WGS84 y solo entra en El Tambo, Huancayo o Chilca; la carga distinta de general se rechaza; la ruta respeta la capacidad y estima CO₂ a 0,18 kg/km. Además, la consigna de calidad pedía análisis estático y una muestra de usabilidad de al menos cinco personas. |
| Resultados reales | `python -m unittest tests.test_reglas` pasa 8 pruebas. Playwright en Chromium pasó el 30/11/2026 una prueba de 1,6 s sobre el flujo de pedido y ruta. OWASP y WCAG se revisaron sobre este código, no sobre un stack ajeno. SonarQube no se ejecutó. Firefox y WebKit no entraron en esa corrida. La usabilidad se conversó con los tres integrantes; no hay puntaje SUS. |
| Variación obtenida | La verificación del núcleo está en verde. La variación está en lo que no se midió: no hay Quality Gate y la muestra de usabilidad tiene 3 personas, no 5. |
| Causa raíz | El equipo priorizó que la regla viviera en el servidor y que la prueba de extremo a extremo corriera en el navegador disponible. Publicar un número de SonarQube o de SUS sin la corrida habría sido un defecto peor que el hueco. |
| Respuesta planificada | El informe de calidad dice qué se corrió y qué no. No se copia un tablero de otro grupo. Firefox, WebKit y SonarQube quedan pendientes de una corrida real antes de citarlos como evidencia. |
