# EcoLogística

Panel web del equipo Híbridos para planificar el reparto en El Tambo, Huancayo y Chilca.

Integrantes: Zevallos Melendres, Yimer Edyson (director), Pomachagua Yapias, Bryan Antony y Cajamalqui Dávila, Josemaria Piero. Taller de Proyectos 2, NRC 30142.

La API está en Python. El panel está en React. La ruta es propia del equipo: vecino más cercano desde el depósito de Huancayo (−12,0689; −75,2103) y 0,18 kg de CO2 por kilómetro de línea recta. El mapa puede dibujar además la calle; esa línea no cambia los kilómetros ni el CO2. No usa el enrutador ni los datos de otro grupo del mismo caso.

Para recorrer toda la documentación en orden, el índice está en [docs/00 Índice de documentación.md](docs/00%20Índice%20de%20documentación.md).

## Cómo abrirlo

Desde `frontend`:

```text
npm install
npm run build
```

Desde `src/backend`:

```text
python -m unittest tests.test_reglas
python -m ecologistica
```

El panel queda en http://127.0.0.1:8765. Cuenta de demostración: `yimer.zevallos@gmail.com` / `operador123`. El botón «Ver una operación de muestra» llena esa cuenta y entra.

`npm run dev` dentro de `frontend` abre el mismo panel en http://localhost:5173 y habla con la API del puerto 8765.

## Qué hace el panel

La barra tiene seis secciones. Cada registro guarda fecha y hora.

- Inicio. Pedidos, pendientes, flota, conductores, rutas y entregas. Debajo están las operaciones rápidas y la actividad con su fecha.
- Pedidos. Cola de 12 en 12, destino en el mapa y ventana horaria. Solo se guarda carga general. Un explosivo se rechaza (RN-016). Un clic fuera de El Tambo, Huancayo o Chilca no se guarda.
- Vehículos. Placa, kilos y litros por kilómetro. La muestra trae HYB-101 (800 kg, 0,11 L/km) y HYB-220 (1500 kg, 0,16 L/km).
- Conductores. Nombre y correo. No tienen clave: no entran al panel. En la muestra están Josemaria Piero Cajamalqui Dávila y Bryan Antony Pomachagua Yapias.
- Rutas. Vecino más cercano desde el depósito, con la carga que cabe. La línea verde es la ruta planificada. El CO2 sale de la línea recta a 0,18 kg por km. Los litros salen del consumo del vehículo.
- Indicadores. Kilómetros, CO2, litros, ahorro, ventana y rutas, sin texto de relleno. Abajo: altas por día, pedidos por distrito, comparación de kilómetros y la tabla de rutas con su fecha.

![Ingreso](evidencias/panel/01-ingreso.png)

![Inicio](evidencias/panel/02-inicio.png)

![Pedidos](evidencias/panel/03-pedidos.png)

![Vehículos](evidencias/panel/04-vehiculos.png)

![Conductores](evidencias/panel/05-conductores.png)

![Rutas](evidencias/panel/06-rutas.png)

![Indicadores](evidencias/panel/07-indicadores.png)

## Fase 01: Inicio

1. [01. Selección del enfoque del proyecto V_1_0_0](docs/01%20Inicio/01.%20Selección%20del%20enfoque%20del%20proyecto%20V_1_0_0.md)
2. [02. Acta de constitución V_1_0_0](docs/01%20Inicio/02.%20Acta%20de%20constitución%20V_1_0_0.md)
3. [03. Declaración de la visión V_1_0_0](docs/01%20Inicio/03.%20Declaración%20de%20la%20visión%20V_1_0_0.md)
4. [04. Registro de supuestos y restricciones V_1_0_0](docs/01%20Inicio/04.%20Registro%20de%20supuestos%20y%20restricciones%20V_1_0_0.md)
5. [05. Registro de interesados V_1_0_0](docs/01%20Inicio/05.%20Registro%20de%20interesados%20V_1_0_0.md)
6. [06. Requisitos funcionales V_1_0_0](docs/01%20Inicio/06.%20Requisitos%20funcionales%20V_1_0_0.md)
7. [07. Requisitos no funcionales V_1_0_0](docs/01%20Inicio/07.%20Requisitos%20no%20funcionales%20V_1_0_0.md)
8. [08. Usuarios V_1_0_0](docs/01%20Inicio/08.%20Usuarios%20V_1_0_0.md)
9. [09. Reglas de negocio V_1_0_0](docs/01%20Inicio/09.%20Reglas%20de%20negocio%20V_1_0_0.md)
10. [10. Stack tecnológico V_1_0_0](docs/01%20Inicio/10.%20Stack%20tecnológico%20V_1_0_0.md)
11. [11. Base de datos V_1_0_0](docs/01%20Inicio/11.%20Base%20de%20datos%20V_1_0_0.md)
12. [12. Modelo C4 V_1_0_0](docs/01%20Inicio/12.%20Modelo%20C4%20V_1_0_0.md)
13. [13. Restricciones V_1_0_0](docs/01%20Inicio/13.%20Restricciones%20V_1_0_0.md)

## Fase 02: Planificación del Proyecto

1. [01 Transformando a ágil V_1_0_0](docs/02%20Planificación/01%20Transformando%20a%20ágil%20V_1_0_0.md)
2. [02 Artefactos Jira V_1_0_0](docs/02%20Planificación/02%20Artefactos%20Jira%20V_1_0_0.md)
3. [03 Registro de riesgos V_1_0_0](docs/02%20Planificación/03%20Registro%20de%20riesgos%20V_1_0_0.md)
4. [04 Presupuesto del proyecto V_1_0_0](docs/02%20Planificación/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md)

## Fase 03: Implementación

### Sprint 1 — Núcleo operativo de registros

1. [01 Informe de estado del proyecto V_1_0_0](docs/03%20Implementación/Sprint%2001/01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md)
2. [02 Registro de Impedimentos V_1_0_0](docs/03%20Implementación/Sprint%2001/02%20Registro%20de%20Impedimentos%20V_1_0_0.md)
3. [03 Revisión del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2001/03%20Revisión%20del%20Sprint%20V_1_0_0.md)
4. [04 Retrospectiva del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2001/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)

### Sprint 2 — Incremento ejecutable del núcleo operativo

1. [01 Informe de estado del proyecto V_1_0_0](docs/03%20Implementación/Sprint%2002/01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md)
2. [02 Registro de Impedimentos V_1_0_0](docs/03%20Implementación/Sprint%2002/02%20Registro%20de%20Impedimentos%20V_1_0_0.md)
3. [03 Revisión del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2002/03%20Revisión%20del%20Sprint%20V_1_0_0.md)
4. [04 Retrospectiva del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2002/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)

### Sprint 3 — Propuesta de ruta, calidad, OWASP y WCAG

1. [01 Revisión del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2003/01%20Revisión%20del%20Sprint%20V_1_0_0.md)
2. [02 Retrospectiva del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2003/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
3. [03 Calidad de código V_1_0_0](docs/03%20Implementación/Sprint%2003/03%20Calidad%20de%20código%20V_1_0_0.md)
4. [04 OWASP V_1_0_0](docs/03%20Implementación/Sprint%2003/04%20OWASP%20V_1_0_0.md)
5. [05 WCAG V_1_0_0](docs/03%20Implementación/Sprint%2003/05%20WCAG%20V_1_0_0.md)
6. [08 Evidencia cobertura Sonar V_1_0_0](docs/03%20Implementación/Sprint%2003/08%20Evidencia%20cobertura%20Sonar%20V_1_0_0.md)

### Sprint 4 — Verificación

1. [01 Revisión del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2004/01%20Revisión%20del%20Sprint%20V_1_0_0.md)
2. [02 Retrospectiva del Sprint V_1_0_0](docs/03%20Implementación/Sprint%2004/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
3. [03 Analisis PlayWrigth V_1_0_0](docs/03%20Implementación/Sprint%2004/03%20Analisis%20PlayWrigth%20V_1_0_0.md)
4. [04 Usabilidad V_1_0_0](docs/03%20Implementación/Sprint%2004/04%20Usabilidad%20V_1_0_0.md)

### Impacto ambiental

1. [01 Informe de reduccion del impacto ambiental V_1_0_0](docs/03%20Implementación/reduccion%20del%20impacto%20ambiental/01%20Informe%20de%20reduccion%20del%20impacto%20ambiental%20V_1_0_0.md)
2. [02 Estandares Ingeniería de software V_1_0_0](docs/03%20Implementación/reduccion%20del%20impacto%20ambiental/02%20Estandares%20Ingeniería%20de%20software%20V_1_0_0.md)

## Fase 04: Cierre

1. [01 Reporte de Estado V_1_0_0](docs/04%20Cierre/01%20Reporte%20de%20Estado%20V_1_0_0.md)
2. [02 Reporte de Variación V_1_0_0](docs/04%20Cierre/02%20Reporte%20de%20Variación%20V_1_0_0.md)
3. [03 Reporte de Análisis de Valor Ganado - EVM V_1_0_0](docs/04%20Cierre/03%20Reporte%20de%20Análisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md)
4. [04 Tableros de Control - Híbridos V_1_0_0](docs/04%20Cierre/04%20Tableros%20de%20Control%20-%20Híbridos%20V_1_0_0.md)
5. [05 Radiadores de Información V_1_0_0](docs/04%20Cierre/05%20Radiadores%20de%20Información%20V_1_0_0.md)
6. [06 Reporte Final del Proyecto V_1_0_0](docs/04%20Cierre/06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md)
7. [07 Reporte Final de Lecciones Aprendidas V_1_0_0](docs/04%20Cierre/07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md)

## Video

La evidencia audiovisual está en [docs/05 Video proyecto](docs/05%20Video%20proyecto/README.md). Ahí están el enlace de Drive, la ficha del entregable y el recorrido que muestra la grabación: presentación y demostración del panel en http://127.0.0.1:8765.

- [Ver / descargar el video](https://drive.google.com/file/d/16bA_fljJuVYLMsI3eg-c28OFXYJmETWn/view?usp=sharing)

## Código

- `frontend`: panel React del equipo.
- `src/backend`: reglas, casos de uso y API.
- `pruebas`: flujo de Playwright que ya pasó en Chromium el 30/11/2026 (1 prueba, 1,6 s).
- `evidencias`: capturas del 30/11/2026, usadas por el informe ambiental.
- `evidencias/panel`: capturas del panel actual, las mismas de este README.

## Código heredado del formulario

`src/frontend` conserva el formulario anterior. El panel vigente es `frontend`.
