# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha de corte | 05/11/2026 |
| Presupuesto hasta la conclusión (BAC) | USD 10.175,20 |
| Estado general | Atrasado en plazo y levemente sobre el costo del valor ganado |
| Moneda | USD |
| Versión | 1.0.0 |

## Supuestos de medición

El BAC es el presupuesto del proyecto, USD 10.175,20. Las historias US-001 a US-015 pesan igual. Al corte hay 5 aceptadas, así que EV = 5/15 × 10.175,20 = USD 3.391,73. El PV al 05/11/2026 es el BAC completo, porque esa es la fecha en que el acta daba el trabajo por terminado. El AC es USD 3.825,00: 45 % de los USD 8.500 de personal, en cuatro partes iguales de USD 956,25. Licencias y nube no se contrataron y no entran al AC.

Los índices de la tabla se muestran a cuatro decimales. Las tres estimaciones a la conclusión se calculan con EV, PV y AC antes de redondear el índice, para que el resultado cuadre con las cifras de entrada: 10.175,20 / (3.391,73 / 3.825,00) = 11.475,01.

El periodo actual es el cuarto sprint, del 23/10/2026 al 05/11/2026. El acumulado anterior es el corte del 22/10/2026.

## 1. Métricas de Desempeño EVM

| Métrica / Indicador | Periodo actual | Acumulado periodo actual | Acumulado periodo anterior |
|---|---:|---:|---:|
| Valor planificado (PV) | 2.543,80 | 10.175,20 | 7.631,40 |
| Valor ganado (EV) | 0,00 | 3.391,73 | 3.391,73 |
| Costo real (AC) | 956,25 | 3.825,00 | 2.868,75 |
| Variación del cronograma (SV = EV − PV) | −2.543,80 | −6.783,47 | −4.239,67 |
| Variación del costo (CV = EV − AC) | −956,25 | −433,27 | 522,98 |
| Índice de desempeño del cronograma (SPI = EV / PV) | 0,0000 | 0,3333 | 0,4444 |
| Índice de desempeño del costo (CPI = EV / AC) | 0,0000 | 0,8867 | 1,1823 |

En el cuarto sprint no entró ninguna historia nueva. Por eso el EV del periodo es cero y los dos índices del periodo también. El costo del periodo sí se imputó. Hasta el 22/10/2026 el CPI acumulado era mayor que 1: el valor ganado todavía superaba al costo. El cuarto sprint, sin valor nuevo y con USD 956,25 de costo, dejó el CPI acumulado en 0,8867.

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

| Medida | Cálculo | Porcentaje |
|---|---|---:|
| Planificado (PV / BAC) | 10.175,20 / 10.175,20 | 100,00 % |
| Ganado (EV / BAC) | 3.391,73 / 10.175,20 | 33,33 % |
| Gastado (AC / BAC) | 3.825,00 / 10.175,20 | 37,59 % |

Se gastó un poco más de lo que se ganó, y se planificó el triple de lo que se ganó. Esa es la lectura del cierre: el calendario se consumió y el producto entregado es el tercio que el panel demuestra.

## 3. Análisis de Desviaciones

**Causa raíz de la variación del cronograma.** El valor planificado crece en cada sprint porque el acta reparte el BAC en cuatro cortes. El valor ganado subió a cuatro historias el 08/10/2026 (USD 2.713,39) y a cinco el 22/10/2026 (USD 3.391,73), y ahí se detuvo. La causa no es una fecha mal anotada: es el alcance que no se construyó.

**Impacto en el cronograma.** SPI acumulado 0,3333. Al ritmo observado, el trabajo restante no cabe en el calendario ya vencido. La ruta crítica del acta terminó el 05/11/2026 con diez historias todavía fuera del incremento.

**Causa raíz de la variación del costo.** El equipo sostuvo los cuatro sprints. El cuarto no aportó valor ganado y sí aportó la cuarta parte del costo de personal imputado. Por eso el CV acumulado pasó de USD 522,98 a favor el 22/10/2026 a USD −433,27 al cierre.

**Impacto en el presupuesto.** USD 433,27 de sobrecosto respecto del valor ganado. No compromete la contingencia del 12 % por sí solo. Sí impide decir que el costo “está bien” si al mismo tiempo se ignora el plazo.

## 4. Estimaciones a la Conclusión (EAC)

| Estimación | Fórmula | Resultado |
|---|---|---:|
| Fórmula 1 | EAC = BAC / CPI | 11.475,01 |
| Fórmula 2 | EAC = BAC / (CPI × SPI) | 34.425,07 |
| Fórmula 3 | EAC = AC + [(BAC − EV) / (CPI × SPI)] | 26.775,06 |

**EAC seleccionado.** Se selecciona la fórmula 3, USD 26.775,06.

La fórmula 1 solo arrastra el rendimiento de costo. Diría que terminar costaría USD 11.475,01, como si el atraso de plazo no importara. La fórmula 2 trata el BAC entero como si todavía hubiera que rehacerlo al ritmo combinado, y sube a USD 34.425,07. La fórmula 3 es la que corresponde a este corte: el costo ya gastado se queda (USD 3.825,00) y solo el trabajo que falta (BAC − EV = USD 6.783,47) se proyecta con el índice combinado CPI × SPI. El resultado es alto porque el SPI es 0,3333. No es un presupuesto aprobado nuevo. Es la lectura de lo que costaría insistir en las diez historias restantes con el mismo ritmo y el mismo costo. Si el cierre acepta el panel actual, esa proyección no se ejecuta.
