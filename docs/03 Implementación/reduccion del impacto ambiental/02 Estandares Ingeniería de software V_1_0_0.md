# Estándares de ingeniería de software y guía de desarrollo verde

[← Informe de reducción](<01 Informe de reduccion del impacto ambiental V_1_0_0.md>) · [README principal](../../../README.md) · [Evidencias](../../../evidencias/)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos: Zevallos Melendres, Yimer Edyson; Pomachagua Yapias, Bryan Antony; Cajamalqui Dávila, Josemaria Piero |
| Versión | 1.0.0 |
| Fecha | 30/11/2026 |
| Complementa | [01 Informe de reduccion del impacto ambiental V_1_0_0.md](<01 Informe de reduccion del impacto ambiental V_1_0_0.md>) |

Este documento fija las normas con las que el equipo justifica las ocho intervenciones del informe. El stack es React en el navegador y Python en la API. No se aplican aquí las normas de Express, MongoDB ni de una interfaz de componentes de terceros.

## 2.1 Relación de estándares internacionales aplicados

### ISO/IEC 25010 (calidad del producto de software)

| Subcaracterística | Cómo se aplica en EcoLogística |
|---|---|
| Eficiencia de desempeño, comportamiento temporal | El mapa no viaja con el ingreso. Leaflet queda en un fragmento que se pide al abrir Puntos o Ruta. El JSON de la API se comprime con gzip si pasa de 180 bytes. |
| Eficiencia, utilización de recursos | Los listados devuelven como máximo 12 registros. La respuesta no incluye la clave. El icono es un SVG de 376 bytes. |
| Eficiencia, capacidad | La página de pedidos no crece con todo el historial. En la demostración hay 14 pedidos y la primera página muestra 12. |
| Mantenibilidad, modularidad | Cada vista del panel es un módulo cargado con `React.lazy`. Las reglas de negocio viven en `reglas.py`, separadas del servidor HTTP. |
| Mantenibilidad, analizabilidad | El panel depende de React, React DOM y Leaflet. Las reglas se vuelven a ejecutar con `python -m unittest tests.test_reglas`. |

La evidencia de esta versión son las capturas del panel, no un puntaje de Lighthouse que el equipo no ejecutó.

![Ingreso del panel](../../../evidencias/02-login.png)

### Principios Green Software Foundation

1. Eficiencia de carbono: menos bytes en el ingreso, porque el mapa de 43,40 kB gzip no se descarga hasta que hace falta.
2. Eficiencia energética: el navegador pinta 12 filas, no las 14 de una sola vez, y el servidor comprime el JSON.
3. Eficiencia de hardware: la ruta se calcula en el proceso de Python, sin llamar a un enrutador externo.
4. Medición: el peso de la construcción quedó en el informe del 30/11/2026 y las capturas están en `evidencias/`.

### W3C Web Sustainability Guidelines

| Pauta | Cumplimiento en Híbridos |
|---|---|
| Medios | Un solo SVG. No hay banners PNG ni JPEG. |
| Arquitectura y caché | Vistas diferidas. Los estáticos llevan `Cache-Control: public, max-age=3600`. La API lleva `no-store`. |
| Transferencia de red | Gzip en el JSON grande y páginas de 12. Las teselas del mapa solo se piden en Puntos y en Ruta. |

## 2.2 Buenas prácticas y guía de desarrollo verde

### Normas de la API en Python

1. Ningún listado sale completo: `paginar` usa 12 como tope.
2. La respuesta de un pedido lleva identificador, punto, distrito, peso, descripción, tipo y estado. No lleva la clave.
3. Si el cliente acepta gzip y el JSON supera 180 bytes, la respuesta sale comprimida.
4. La regla de los tres distritos y la de la carga prohibida se ejecutan antes de guardar.
5. La distancia y el CO2 se calculan en el mismo proceso. El factor del equipo es 0,18 kg por kilómetro.

### Normas del panel en React

1. Resumen, Vehículos, Puntos, Pedidos y Ruta se abren con `React.lazy`.
2. No se agregan librerías de componentes ni un segundo cliente de mapas.
3. El icono es SVG. Una imagen raster mayor de 200 kB no entra al panel.
4. La tabla de pedidos consume `GET /api/pedidos?pagina=`.
5. El mapa usa teselas solo dentro de las vistas que lo muestran.

![Pedidos, 12 por página](../../../evidencias/04-pedidos.png)

![Ruta medida: 11,41 km y 2,054 kg CO2](../../../evidencias/06-ruta.png)

### Integración en GitHub Actions

El flujo `.github/workflows/green-audit.yml` no publica un Lighthouse. Comprueba que el código del panel, sin `node_modules` ni `dist`, se mantenga bajo 1,1 MB. Si alguien mete un paquete pesado en `frontend/`, el flujo falla.

```yaml
name: green-audit
on:
  workflow_dispatch:
  push:
    branches: [main]
jobs:
  peso-interfaz:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: La interfaz sigue siendo liviana
        run: python -c "from pathlib import Path; raiz=Path('frontend'); skip={'node_modules','dist'}; total=sum(p.stat().st_size for p in raiz.rglob('*') if p.is_file() and not (set(p.parts)&skip)); print(total); raise SystemExit(0 if total < 1100000 else 1)"
```

## 2.3 Matriz de mapeo directo: estándares vs. optimizaciones

| # | Optimización en EcoLogística | ISO/IEC 25010 | Principio GSF | Pauta W3C |
|---|---|---|---|---|
| 1 | La respuesta no incluye la clave | Utilización de recursos | Eficiencia de hardware | Transferencia de red |
| 2 | Páginas de 12 | Capacidad | Eficiencia energética | Eficiencia de la interfaz |
| 3 | Icono SVG de 376 bytes | Comportamiento temporal | Eficiencia de carbono | Medios |
| 4 | `React.lazy` para el mapa | Modularidad | Eficiencia de hardware | Arquitectura |
| 5 | Solo React, React DOM y Leaflet | Analizabilidad | Eficiencia energética | Librerías |
| 6 | Sin fuentes ni imágenes de stock | Comportamiento temporal | Eficiencia de carbono | Menos solicitudes |
| 7 | Caché de estáticos y `no-store` en la API | Comportamiento temporal | Eficiencia energética | Caché |
| 8 | Gzip en el JSON | Capacidad | Eficiencia de carbono | Transferencia de red |

## 2.4 Secuencia de entrega

| Pieza | Ruta |
|---|---|
| Informe de las ocho intervenciones | `docs/03 Implementación/reduccion del impacto ambiental/01 Informe de reduccion del impacto ambiental V_1_0_0.md` |
| Este estándar | `docs/03 Implementación/reduccion del impacto ambiental/02 Estandares Ingeniería de software V_1_0_0.md` |
| Capturas | `evidencias/` |
| Control de peso | `.github/workflows/green-audit.yml` |
| Panel | `frontend/` |
| API | `src/backend/ecologistica/` |
