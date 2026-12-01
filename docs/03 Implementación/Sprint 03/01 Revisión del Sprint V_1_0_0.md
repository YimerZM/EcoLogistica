# Revisión del sprint

[← Volver al README Principal](../../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Integrantes | Zevallos Melendres, Yimer Edyson; Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Sprint | 3 |
| Periodo | 09/10/2026 al 22/10/2026 |
| Versión | 1.0.0 |

## Objetivo del sprint

Pasar del formulario de registro a un panel donde el operador ve la flota, los puntos sobre el mapa de Huancayo y una propuesta de ruta con kilómetros y CO2.

## Historias y habilitadores completados

| ID | Resultado | Dónde se ve |
|---|---|---|
| US-006 | La ruta ordena paradas por vecino más cercano, vuelve al depósito y estima 0,18 kg CO2/km | `proponer_paradas` y la vista Ruta |
| US-003, US-004, US-005 | Vehículos, puntos WGS84 y pedidos de carga general siguen operativos dentro del panel | vistas Vehículos, Puntos y Pedidos |
| Habilitador de interfaz | El ingreso, la barra y el mapa reemplazan el formulario único | `frontend/src` |

### Definición de terminado aplicada

La historia se considera hecha si el operador entra, registra o consulta, y la regla vive en el servidor. Un pedido explosivo no se guarda aunque el formulario lo ofrezca. Un punto fuera de El Tambo, Huancayo o Chilca tampoco.

## Demostración del incremento

1. Abrir el panel e ingresar con la cuenta de demostración.
2. En Pedidos, ver 14 cargas de ejemplo y el corte de 12 por página.
3. En Puntos, ver Mercado Modelo, Plaza Constitución, Colegio El Tambo y Parque Industrial sobre el mapa.
4. En Ruta, elegir HYB-101 y leer 11,41 km, 2,054 kg CO2 y 245 kg de carga.

![Resumen del panel](../../../evidencias/03-resumen.png)

![Ruta sobre el valle del Mantaro](../../../evidencias/06-ruta.png)

## Pendientes y seguimiento

El trazado sigue siendo en línea recta. No hay reoptimización, ni conductor con ruta asignada, ni exportación de reportes. Esas historias quedan fuera de este sprint a propósito: el equipo no las va a narrar como hechas.

## Control de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0.0 | 30/11/2026 | Revisión con el panel y las capturas de la demostración |
