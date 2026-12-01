# Reporte de Análisis de Valor Ganado - EVM

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha de corte | 05/11/2026 |
| Versión | 1.0.0 |
| Moneda | USD |

## Supuesto de medición

El BAC sale del presupuesto del proyecto: USD 10.175,20. Las historias US-001 a US-015 se tratan con el mismo peso. Hay 5 historias en el incremento, así que el valor ganado es 5/15 del BAC. El costo real imputado es USD 3.825,00 (45 % de los USD 8.500 de personal; licencias y nube en cero).

## Valores

| Indicador | Fórmula | Resultado |
|---|---|---|
| BAC | Presupuesto base | 10.175,20 |
| PV | Plan al cierre: 100 % del BAC | 10.175,20 |
| EV | 5/15 × BAC | 3.391,73 |
| AC | Costo imputado | 3.825,00 |
| SV | EV − PV | −6.783,47 |
| CV | EV − AC | −433,27 |
| SPI | EV / PV | 0,3333 |
| CPI | EV / AC | 0,8867 |

SPI menor que 1: se avanzó un tercio del alcance en el tiempo previsto para terminarlo. CPI menor que 1: cada dólar imputado compró menos de un dólar de valor, con este reparto uniforme de historias.

## Tres estimaciones a la conclusión

| Estimación | Fórmula | Resultado | Cuándo usarla |
|---|---|---|---|
| EAC típica | BAC / CPI | 11.475,01 | Si el rendimiento de costo se mantiene |
| EAC con variación atípica | AC + (BAC − EV) | 10.608,47 | Si el desvío de costo no se repite y el resto cuesta lo planeado |
| EAC con costo y plazo | AC + (BAC − EV) / (CPI × SPI) | 26.775,06 | Si siguen el ritmo lento y el rendimiento de costo actuales |

La tercera cifra es alta porque el SPI es 0,3333. Completar las diez historias restantes al ritmo de estos cuatro sprints alarga el esfuerzo. No es un nuevo presupuesto aprobado: es la lectura de las fórmulas con los datos de arriba.

## Lectura para la defensa

El proyecto académico cabe en el BAC si se recorta el alcance al núcleo ya construido. Si se exige el mapa, la reoptimización y los indicadores, el plazo del 05/11/2026 ya no alcanza y la tercera EAC muestra el tamaño de ese hueco.
