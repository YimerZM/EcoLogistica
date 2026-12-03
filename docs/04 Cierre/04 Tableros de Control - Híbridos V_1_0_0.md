# Tableros de Control Híbridos (Hybrid Dashboards)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Frecuencia de actualización | Al cierre de cada sprint de 14 días, y otra vez el día de la sustentación |
| Fecha de esta vista | 05/11/2026, con la lectura del panel al 03/12/2026 |
| Versión | 1.0.0 |

## 1. Justificación de Métricas (Principio Less is More)

**Necesidades de los interesados.** El docente necesita ver si el plazo, el costo y el producto demostrable coinciden. El operador necesita ver si la sesión, el pedido y la ruta funcionan. El equipo necesita saber qué no debe nombrar en la sustentación.

**Criterios de selección.** Entran solo señales que este repositorio puede mostrar: historias aceptadas, SPI, CPI y pruebas corridas. No entra un tablero de Jira que el equipo no tiene, ni un puntaje de SonarQube que no se ejecutó, ni un SUS calculado con tres personas.

## 2. Tabla Semáforo (RAG Chart) por Componente

| Componente / Entregable | Enfoque | Estado | Observación / Umbral |
|---|---|---|---|
| Ingreso, vehículos, puntos y pedidos | Adaptativo | Verde | Se demuestran en el panel. El explosivo no se guarda. El punto fuera de los tres distritos no se guarda. |
| Ruta por vecino más cercano y CO₂ a 0,18 kg/km | Adaptativo | Verde | 11,41 km y 2,054 kg CO₂ en la ruta de muestra, con HYB-101. La calle del mapa es referencia y no cambia esa cifra. |
| Conductores, fechas de registro e indicadores en pantalla | Adaptativo | Verde | Están en el panel del 03/12/2026. No se sumaron como historias nuevas al BAC del 05/11/2026. |
| Usuarios, reoptimización, entregas en calle y reportes exportables | Predictivo | Rojo | Estaban en las quince historias. No hay incremento aceptado. |
| SonarQube y usabilidad con cinco personas | Predictivo | Rojo | No hay corrida ni muestra externa. Las 8 pruebas unitarias y 1 prueba Playwright en Chromium sí están en verde. |
| Presupuesto y plazo del acta | Predictivo | Ámbar | CPI 0,8867: el sobrecosto frente al valor es de USD 433,27. SPI 0,3333: el plazo sí se venció. |

Verde: se puede mostrar en los 10 minutos de demostración. Ámbar: se explica con la cifra, no se esconde. Rojo: se nombra como no entregado.

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

```mermaid
xychart-beta
    title "PV, EV y AC en USD"
    x-axis ["24-09", "08-10", "22-10", "05-11"]
    y-axis "USD" 0 --> 11000
    line "PV" [2543.80, 5087.60, 7631.40, 10175.20]
    line "EV" [0, 2713.39, 3391.73, 3391.73]
    line "AC" [956.25, 1912.50, 2868.75, 3825.00]
```

| Corte | PV | EV | AC |
|---|---:|---:|---:|
| 24/09/2026 | 2.543,80 | 0,00 | 956,25 |
| 08/10/2026 | 5.087,60 | 2.713,39 | 1.912,50 |
| 22/10/2026 | 7.631,40 | 3.391,73 | 2.868,75 |
| 05/11/2026 | 10.175,20 | 3.391,73 | 3.825,00 |

El PV sube un cuarto del BAC en cada corte. El EV sube cuando entran las cuatro historias de registro y, después, la ruta. En el último corte el EV no se mueve y el AC sí. Esa separación es el atraso.

### 3.2 Flujo Acumulado / Áreas Apiladas

```mermaid
xychart-beta
    title "Historias hechas y alcance previsto"
    x-axis ["24-09", "08-10", "22-10", "05-11"]
    y-axis "Historias" 0 --> 16
    line "Alcance" [15, 15, 15, 15]
    bar "Hechas" [0, 4, 5, 5]
```

El alcance previsto no cambió: sigue en 15. Lo hecho pasó de 0 a 4 y luego a 5, y se quedó ahí. No hubo crecimiento de alcance; hubo trabajo que no alcanzó la línea prevista. El equipo no tiene un diagrama acumulado de Jira. Esta serie es el flujo que sí se puede reconstruir desde los informes de sprint.

### 3.3 Relación Costo-Cronograma (SPI vs. CPI, tamaño CSI)

Al corte, SPI = 0,3333 y CPI = 0,8867. El índice compuesto CSI = SPI × CPI = 0,2954. El punto cae en el cuadrante de atraso y de costo por encima del valor. El tamaño del problema es el plazo, no los USD 433,27.

| Corte | SPI | CPI | CSI |
|---|---:|---:|---:|
| 22/10/2026 | 0,4444 | 1,1823 | 0,5254 |
| 05/11/2026 | 0,3333 | 0,8867 | 0,2954 |

Del penúltimo corte al cierre, los dos índices empeoran. El cuarto sprint no aportó valor y sí aportó costo.

### 3.4 Medidores de Estado (Gauges) / Barras

| Medidor | Lectura | Umbral para verde |
|---|---|---|
| Alcance ganado | 33 % del BAC | 100 % al 05/11/2026 |
| Costo gastado | 38 % del BAC | No superar el porcentaje ganado |
| Pruebas unitarias | 8 de 8 | Todas en verde |
| Playwright Chromium | 1 de 1 el 30/11/2026 | El flujo de pedido y ruta |
| Muestra de usabilidad | 3 de 5 personas mínimas | No se publica un puntaje |
