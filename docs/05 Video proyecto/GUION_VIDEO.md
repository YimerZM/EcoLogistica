# Guion del video

[← Volver al README Principal](../../README.md)

Duración objetivo: 5 minutos. Lo graba el equipo Híbridos. Este archivo no reemplaza el video.

## Segmento A — Elevator Pitch (~1:00)

EcoLogística ayuda a planificar el reparto en El Tambo, Huancayo y Chilca. El equipo es Híbridos: Yimer Edyson Zevallos Melendres, Bryan Antony Pomachagua Yapias y Josemaria Piero Cajamalqui Dávila. El incremento registra la operación y propone una ruta. No muestra el mapa de calles.

## Segmento B — Demostración funcional (~4:00)

1. Abrir http://127.0.0.1:8765 con el servidor ya iniciado.
2. Entrar con operador@ecologistica.test y la clave operador123. Decir que, al empezar, el sistema revisa si el bloqueo de 15 minutos ya venció.
3. Registrar un vehículo con placa y capacidad.
4. Registrar un punto en Huancayo, El Tambo o Chilca. Decir que la coordenada es WGS84.
5. Intentar un pedido explosivo y mostrar el mensaje RN-016.
6. Registrar un pedido general.
7. Pulsar «Proponer ruta» y leer kilómetros, kg de CO2 y los pedidos que no cupieron.
8. Cerrar diciendo qué no está: mapa de calles, reoptimización e indicadores.

## Checklist de grabación

Desde `src/backend`:

```text
python -m ecologistica
```

Escribir la clave en el formulario. No depender de que el navegador recuerde el valor.
