# Guion del video

[← Volver al README Principal](../../README.md)

Duración: unos 5 minutos. Lo lees tú mientras grabas la pantalla. Cada bloque dice qué se ve y qué decir. No agregues cifras que no estén en la pantalla.

Antes de grabar, desde `frontend` corre `npm run build` y desde `src/backend` corre `python -m ecologistica`. Abre http://127.0.0.1:8765 y recarga con Ctrl+F5. Deja la ventana en ancho de escritorio. Si la sesión vieja pide entrar de nuevo, usa el botón de muestra.

## 1. Ingreso (~40 s)

Pantalla: «Menos kilómetros. Menos combustible. La misma entrega.»

Di: EcoLogística planifica el reparto de El Tambo, Huancayo y Chilca. El operador entra con su correo. Si la cuenta se bloqueó y ya pasaron 15 minutos, al empezar el ingreso el contador vuelve a cero.

Haz clic en «Ver una operación de muestra».

Di: Esta es la operación de Yimer Edyson Zevallos Melendres, operador. La clave de la muestra es operador123.

## 2. Inicio (~40 s)

Pantalla: Centro de operaciones.

Di: El inicio resume la jornada. Pedidos, pendientes, flota disponible, conductores, rutas y entregas cerradas. Las operaciones rápidas abren el registro de pedido, de vehículo, de conductor o la planificación. La actividad reciente muestra qué se cargó y a qué hora. El estado operativo parte la cola en pendiente, planificado y entregado.

No leas los textos que ya no están: las tarjetas solo tienen el título.

## 3. Pedidos (~55 s)

Entra a Pedidos.

Di: La cola se muestra de 12 en 12. Cada fila trae producto, dirección, distrito, peso, prioridad, estado, ventana y la fecha en que se registró.

Haz clic en «Nuevo pedido» y señala el mapa.

Di: El destino se marca en el mapa. El rectángulo es la zona: El Tambo, Huancayo y Chilca. Un clic fuera no se guarda. El tipo de carga que sí entra es general. Si elijo explosivo, el sistema lo rechaza por la regla RN-016 y no crea el pedido.

Cierra el formulario sin guardar, o guarda uno general si quieres mostrarlo.

## 4. Vehículos (~30 s)

Entra a Vehículos.

Di: La flota de muestra tiene dos unidades. HYB-101 carga 800 kilos y consume 0,11 litros por kilómetro. HYB-220 carga 1500 kilos y consume 0,16. El CO2 no se escribe aquí: el equipo usa 0,18 kilos por kilómetro de línea recta. La columna Registrado es el día y la hora en que entró el vehículo.

## 5. Conductores (~25 s)

Entra a Conductores.

Di: Los conductores de la muestra son Josemaria Piero Cajamalqui Dávila y Bryan Antony Pomachagua Yapias, con correo gmail. No tienen clave y no entran al panel: se asignan a la ruta. También queda la fecha de registro.

## 6. Rutas (~70 s)

Entra a Rutas. Espera a que el mapa dibuje la línea.

Di: La ruta sale del depósito de Huancayo y visita el vecino más cercano, sin pasar la capacidad del vehículo. La línea verde es la ruta planificada. Los kilómetros y el CO2 salen de la línea recta, a 0,18 kilos por kilómetro. Los litros salen del consumo de la unidad. Si el mapa alcanza a seguir la calle, esa línea es solo referencia: no cambia la cifra oficial.

Señala la tabla.

Di: Aquí está la fecha en que se registró la ruta, la jornada, el conductor y el resultado. En la muestra son 11,41 kilómetros, 2,054 kilos de CO2 y 1,26 litros.

Si abres «Planificar ruta», di: el mapa se queda quieto. La rueda hace zoom y no deja salir de los tres distritos. Se eligen pedidos, conductor y el vehículo que cabe. «Guardar ruta» la deja planificada. «Marcar entregada» la cierra.

Cierra el cuadro si lo abriste.

## 7. Indicadores (~50 s)

Entra a Indicadores.

Di: Los indicadores son las cifras, sin explicación al lado. Kilómetros, CO2, litros, ahorro frente al orden de registro, porcentaje dentro de ventana y cantidad de rutas.

Baja un poco.

Di: Altas por día muestra cuántos pedidos se registraron cada fecha. Por distrito reparte El Tambo, Huancayo y Chilca, con la última alta. La comparación de kilómetros enfrenta el orden de registro con la ruta planificada. La tabla de abajo repite cada ruta con la hora en que se registró y, si ya se cerró, la hora de cierre.

## 8. Cierre (~20 s)

Di: El reparto queda dentro de El Tambo, Huancayo y Chilca. La ruta ahorra kilómetros respecto del orden en que llegaron los pedidos, y el CO2 se estima con el factor del equipo. Lo que se ve en pantalla es lo que calcula el sistema.
