# Informe de reducción del impacto ambiental y optimización del panel

[← Volver al README Principal](../../../README.md) · [Estándares →](<02 Estandares Ingeniería de software V_1_0_0.md>)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos: Zevallos Melendres, Yimer Edyson (director); Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Curso | Taller de Proyectos 2, NRC 30142 |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |
| Stack | React 18 + Vite 6 en el navegador. API en Python con la biblioteca estándar. Persistencia de la demostración en memoria. |
| Ámbito | El Tambo, Huancayo y Chilca |

Secuencia: Sprint 01 → Sprint 02 → Sprint 03 → Sprint 04 → este informe.

El panel no es la arquitectura PERN de otro equipo del mismo caso. Híbridos mantiene la API en Python y el cálculo de ruta propio. Las ocho intervenciones de abajo están en este repositorio.

## 1.1 Introducción y propósito del informe

La eficiencia del panel influye en el consumo del navegador y del servidor de demostración. Cada kilobyte que no viaja y cada lista que no se devuelve completa reducen trabajo en la máquina del operador.

Propósitos:

1. Identificar qué hacía pesado o repetitivo el formulario inicial.
2. Aplicar ocho intervenciones sobre el panel React y la API Python.
3. Medir peso de archivos, respuesta de la API y una ruta real de Huancayo.
4. Dejar capturas del antes y del después tomadas el 30/11/2026.

Pantalla de entrada auditada:

![Ingreso al panel de EcoLogística](../../../evidencias/02-login.png)

## 1.2 Diagnóstico inicial del proyecto (métricas previas)

El primer incremento era un solo HTML, un CSS y un JavaScript, servidos sin comprimir y sin separar el mapa. Servía para registrar, pero devolvía las colecciones enteras y no tenía política de caché.

| Archivo del formulario inicial | Bytes |
|---|---|
| `src/frontend/index.html` | 3820 |
| `src/frontend/css/estilos.css` | 1128 |
| `src/frontend/js/app.js` | 5369 |
| Total | 10317 |

Ese peso bajo no incluía mapa, paginación ni separación de vistas. La captura de ese estado:

![Formulario inicial, antes del panel](../../../evidencias/01-antes-formulario.png)

Problemas de ese estado:

- `GET /api/pedidos` devolvía todos los pedidos en un solo JSON.
- La respuesta no se comprimía.
- No había `Cache-Control` distinto para HTML y para la API.
- No había mapa, así que la persona no veía si el punto caía en el valle.

## 1.3 Detalle técnico de las 8 optimizaciones implementadas

### 1. Optimización de consultas (proyección de campos)

La API no guarda ni devuelve la clave. Cada pedido que sale en el listado lleva identificador, punto, distrito, peso, descripción, tipo y estado. El equivalente, en este diseño, a no hacer un `SELECT *` con columnas de seguridad.

### 2. Paginación de datos en backend y frontend

`paginar` en `src/backend/ecologistica/reglas.py` corta la lista en páginas de 12. El panel de pedidos muestra el total y los botones anterior y siguiente.

La demostración cargó 14 pedidos. La primera página muestra 12 y la segunda, 2.

![Pedidos: 14 registros, 12 por página](../../../evidencias/04-pedidos.png)

### 3. Compresión y optimización de imágenes / assets livianos

El formulario no tenía marca. El panel usa `frontend/public/marca.svg` (376 bytes) como icono. No hay un banner PNG ni JPEG.

### 4. Carga diferida (lazy loading) y code splitting

`Panel.jsx` abre Resumen, Vehículos, Puntos, Pedidos y Ruta con `React.lazy`. El paquete de Leaflet no entra en la primera descarga del ingreso.

Construcción del 30/11/2026 (`npm run build`):

| Fragmento | Tamaño | Gzip |
|---|---|---|
| `index.html` | 0,55 kB | 0,35 kB |
| CSS del panel | 3,61 kB | 1,32 kB |
| JS de arranque | 7,18 kB | 3,04 kB |
| React | 142,90 kB | 45,76 kB |
| Leaflet, solo al abrir mapa | 149,65 kB | 43,40 kB |
| CSS del mapa | 15,61 kB | 6,46 kB |

El ingreso no espera el mapa. Puntos y Ruta sí lo piden, porque ahí se usa.

### 5. Depuración de dependencias

El `package.json` del panel declara React, React DOM y Leaflet. No arrastra una librería de componentes ni un segundo cliente de mapas. Vite parte React y Leaflet en fragmentos distintos (`manualChunks` en `vite.config.js`).

### 6. Reducción de solicitudes HTTP / SVG

No hay fuentes descargadas ni imágenes de stock. La tipografía es la del sistema. La única imagen propia es el SVG de la marca. Las teselas del mapa salen de OpenStreetMap únicamente cuando la persona abre Puntos o Ruta.

### 7. Estrategia de caché (Cache-Control)

Los archivos estáticos que sirve la API llevan `Cache-Control: public, max-age=3600`. El JSON de sesión, pedidos y rutas lleva `Cache-Control: no-store`, para que un pedido nuevo no quede guardado como si fuera un archivo.

### 8. Compresión Gzip en la API

Si el cliente anuncia `Accept-Encoding: gzip` y el JSON supera 180 bytes, `servidor.py` lo comprime y responde `Content-Encoding: gzip`. El listado de 12 pedidos entra en ese caso.

## 1.4 Tabla comparativa de métricas ANTES vs. DESPUÉS

| Indicador | Formulario inicial | Panel del 30/11/2026 |
|---|---|---|
| Qué muestra | Un formulario de registro | Ingreso, flota, puntos, pedidos y ruta |
| Peso de la interfaz propia, sin mapa | 10,3 kB en tres archivos | HTML + CSS + arranque, el mapa queda aparte |
| Mapa | No | Leaflet, cargado al abrir Puntos o Ruta |
| Página de pedidos | Lista completa | 12 por página |
| Compresión JSON | No | Gzip por encima de 180 bytes |
| Caché | No | Estáticos 1 hora, API sin almacén |
| Icono | No | SVG de 376 bytes |

El panel pesa más que el formulario porque ahora incluye React y, bajo demanda, el mapa. La ganancia está en no mandar el mapa en el ingreso, no devolver más de 12 pedidos y comprimir el JSON.

## 1.5 Análisis de impacto ambiental y eficiencia energética

### Escenario del formulario inicial

El formulario pesaba 10,3 kB y no tenía mapa ni paginación.

### Escenario del panel

El ingreso no descarga Leaflet. El mapa, de 43,40 kB gzip, se pide al abrir Puntos o Ruta.

### Proyección del viaje de demostración

Con el vehículo HYB-101 (800 kg) y los 14 pedidos de demostración, la propuesta del 30/11/2026 fue:

| Dato | Valor |
|---|---|
| Distancia en línea recta, ida y vuelta al depósito | 11,41 km |
| Factor del equipo | 0,18 kg CO2 por km |
| Emisión estimada | 2,054 kg CO2 |
| Carga asignada | 245 kg |
| Pedidos fuera de capacidad | 0 |

![Ruta propuesta sobre Huancayo, El Tambo y Chilca](../../../evidencias/06-ruta.png)

El factor 0,18 kg/km es un supuesto de Híbridos para un furgón liviano. No es un inventario de la flota ni un cálculo SWDM del tráfico de red. El CO₂ no sigue la calle: usa la línea recta entre el depósito (−12,0689; −75,2103) y las paradas. El mapa puede dibujar además el trazo de calle; esa línea no cambia los 11,41 km ni los 2,054 kg.

Si esa ruta se repitiera 200 días al año, la emisión de este viaje sería 2,054 × 200 = 410,8 kg CO2 al año. Es una proyección del viaje de demostración, no de toda la operación de Huancayo.

## 1.6 Evidencias visuales de validación

### Índice de evidencias

| Archivo | Qué muestra |
|---|---|
| `evidencias/01-antes-formulario.png` | Formulario inicial |
| `evidencias/02-login.png` | Ingreso del panel |
| `evidencias/03-resumen.png` | Tablero |
| `evidencias/04-pedidos.png` | 14 pedidos, 12 por página |
| `evidencias/05-puntos.png` | Puntos en el mapa |
| `evidencias/06-ruta.png` | 11,41 km y 2,054 kg CO2 |

Cómo repetir la medición: desde `frontend`, `npm run build`. Desde `src/backend`, `python -m ecologistica`. El panel de desarrollo está en `npm run dev` dentro de `frontend`.
