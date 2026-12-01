# Tableros de Control Híbridos (Hybrid Dashboards)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha | 05/11/2026 |
| Versión | 1.0.0 |

## 1. Justificación de Métricas (Principio Less is More)

El tablero usa cuatro señales: historias hechas, SPI, CPI y pruebas en verde. No se agregan métricas de un tablero Jira que el equipo no tiene.

## 2. Tabla Semáforo (RAG Chart) por Componente

| Componente | Estado | Señal |
|---|---|---|
| Ingreso, flota, puntos y pedidos | Hecho y demostrable | Verde |
| Propuesta de ruta en línea recta | Hecha, con el límite declarado | Ámbar |
| Mapa de calles, reoptimización, reportes | No construidos | Rojo |
| SonarQube y SUS con n≥5 | Sin evidencia | Rojo |
| Pruebas unitarias y Playwright en Chromium | En verde el 30/11/2026 | Verde |

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

| Corte | PV | EV | AC |
|---|---|---|---|
| 24/09/2026 | 2.543,80 | 0 | 956,25 |
| 08/10/2026 | 5.087,60 | 2.713,39 | 1.912,50 |
| 22/10/2026 | 7.631,40 | 3.391,73 | 2.868,75 |
| 05/11/2026 | 10.175,20 | 3.391,73 | 3.825,00 |

El PV de cada corte es la fracción del BAC según los cuatro sprints. El EV sube a 4 historias en el Sprint 2 y a 5 en el Sprint 3, y no vuelve a subir.

### 3.2 Flujo Acumulado / Áreas Apiladas (evidencia Jira)

El equipo no tiene capturas de Jira. El flujo acumulado de historias es el de los radiadores: 0, 4, 5 y 5 historias hechas en los cuatro cortes.

### 3.3 Relación Costo-Cronograma (SPI vs. CPI, tamaño CSI)

Al corte, SPI = 0,3333 y CPI = 0,8867. El índice compuesto CSI = SPI × CPI = 0,2954. El plazo pesa más que el costo.

### 3.4 Medidores de Estado (Gauges) / Barras

| Medidor | Lectura |
|---|---|
| Alcance | 33 % |
| Pruebas unitarias | 8 de 8 |
| Playwright Chromium | 1 de 1 |
| Muestra SUS | 3 de 5 participantes mínimos |
