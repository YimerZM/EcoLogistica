# Reporte Final del Proyecto

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Director | Zevallos Melendres, Yimer Edyson |
| Integrantes | Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Asignatura | Taller de Proyectos 2 — Ingeniería de Sistemas e Informática, NRC 30142 |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |

## Qué es el producto

EcoLogística es un sistema web para planificar reparto en El Tambo, Huancayo y Chilca. El contratante y el responsable de operaciones necesitan bajar distancia, tiempo, combustible y emisión frente a una planilla manual. El incremento entregado registra vehículos, puntos y pedidos, rechaza la carga prohibida y propone un orden de paradas.

## Qué solución construyó este equipo

El servidor está en Python, sin un framework, y la interfaz es HTML. La ruta sale del vecino más cercano desde el depósito de Huancayo (−12,0689; −75,2103). El CO2 estimado usa 0,18 kg por kilómetro, factor definido por Híbridos. No se usa un enrutador de terceros ni una base de datos en ejecución: el modelo de datos está documentado y el incremento de demostración guarda los registros en memoria.

## Qué queda demostrado

Una persona con el usuario operador entra, registra un vehículo, un punto dentro de los tres distritos y un pedido general. Si elige un explosivo o un residuo peligroso, el sistema responde con RN-016 y no guarda el pedido. Al pedir la ruta ve kilómetros, kilogramos de CO2 y los pedidos que superan la capacidad.

## Qué no debe decirse en la defensa

No hay mapa de calles, no hay reoptimización, no hay informe de SonarQube ejecutado, no hay puntaje SUS y no hay URL pública. El video de cinco minutos lo graba el equipo; en el repositorio está el guion.

## Cierre de gestión

BAC USD 10.175,20. Valor ganado USD 3.391,73. Costo imputado USD 3.825,00. SPI 0,3333. CPI 0,8867. La recomendación es aceptar el núcleo como el alcance real del curso y tratar el resto como trabajo no entregado, no como funcionalidad oculta.
