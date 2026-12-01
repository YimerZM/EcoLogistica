# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha de corte | 05/11/2026 |
| Moneda | USD |
| Versión | 1.0.0 |

### Supuestos de medición

El BAC es el presupuesto del proyecto: USD 10.175,20. Las historias US-001 a US-015 pesan igual. Hay 5 en el incremento, así que EV = 5/15 del BAC. El AC es USD 3.825,00 (45 % de la línea de personal; licencias y nube en cero).

## 1. Métricas de Desempeño EVM

| Indicador | Fórmula | Resultado |
|---|---|---|
| BAC | Presupuesto base | 10.175,20 |
| PV | 100 % del BAC al cierre | 10.175,20 |
| EV | 5/15 × BAC | 3.391,73 |
| AC | Costo imputado | 3.825,00 |
| SV | EV − PV | −6.783,47 |
| CV | EV − AC | −433,27 |
| SPI | EV / PV | 0,3333 |
| CPI | EV / AC | 0,8867 |

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

| Medida | Porcentaje del BAC |
|---|---|
| PV | 100 % |
| EV | 33,33 % |
| AC | 37,59 % |

## 3. Análisis de Desviaciones

SPI menor que 1: se avanzó un tercio del alcance en el tiempo previsto para terminarlo. CPI menor que 1: cada dólar imputado compró menos de un dólar de valor con este reparto uniforme de historias.

## 4. Estimaciones a la Conclusión (EAC)

| Estimación | Fórmula | Resultado | Cuándo usarla |
|---|---|---|---|
| EAC típica | BAC / CPI | 11.475,01 | Si el rendimiento de costo se mantiene |
| EAC con variación atípica | AC + (BAC − EV) | 10.608,47 | Si el resto cuesta lo planeado |
| EAC con costo y plazo | AC + (BAC − EV) / (CPI × SPI) | 26.775,06 | Si siguen el ritmo y el costo actuales |

La tercera cifra es alta porque el SPI es 0,3333. No es un presupuesto nuevo: es la lectura de las fórmulas.
