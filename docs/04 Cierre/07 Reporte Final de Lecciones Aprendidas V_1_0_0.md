# Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

[← Volver al README Principal](../../README.md)

| Campo | Dato |
|---|---|
| Proyecto | EcoLogística |
| Equipo | Híbridos |
| Fecha de la reunión de cierre | 03/12/2026 |
| Versión | 1.0.0 |

La matriz sale de las retrospectivas de los sprints 3 y 4 y de la lectura del cierre. Cada fila dice qué conviene repetir, qué conviene no repetir y qué haría otro equipo del mismo curso con este caso.

## 1. Matriz Consolidada de Aprendizajes

| Categoría de Gestión | Prácticas efectivas (qué mantener) | Oportunidades de mejora (qué evitar o ajustar) | Recomendación para futuros equipos |
|---|---|---|---|
| Desempeño del equipo | Tres roles visibles: Yimer cuida que el discurso coincida con la pantalla, Bryan cuida distrito y carga, Josemaria cuida etiquetas y mensajes. La retrospectiva se escribió al cerrar el sprint, no al final del curso. | Yimer concentró la narración de la ruta. Bryan y Josemaria tienen que poder repetirla sin depender de una sola persona. | Repartir la demostración en la planificación del sprint, no la víspera de la sustentación. |
| Evolución y control del alcance | El acta fijó tres distritos, seis capacidades y la fecha 05/11/2026. El panel no agregó ciudades ni un factor de CO₂ distinto de 0,18. | Quince historias en el backlog y cinco aceptadas. El alcance predictivo no se recortó por escrito cuando el ritmo ya no daba. | Cuando el burndown se detiene, registrar el recorte o aceptar el SPI. No dejar las dos cifras en silencio. |
| Desempeño e integración del cronograma híbrido | Los cuatro sprints de 14 días se cumplieron como ritmo, del 11/09/2026 al 05/11/2026. | El calendario se cumplió y el alcance no. SPI 0,3333. El Sprint 1 no bajó el trabajo restante. | No contar un sprint como avance si el repositorio no puede demostrarse. |
| Gestión del presupuesto y costos | No se contrató nube ni licencia para parecer un despliegue. El AC de USD 3.825,00 sale de la línea de personal. | El cuarto sprint imputó USD 956,25 sin valor ganado nuevo. El CPI pasó de 1,1823 a 0,8867. | Parar el costo imputado cuando el equipo decide no abrir más historias, o abrirlas de verdad. |
| Técnicas de estimación | Las quince historias se trataron con el mismo peso. Eso hace reproducible el EV de USD 3.391,73. | El mismo peso esconde que una ruta cuesta más que un alta de vehículo. La velocidad del último sprint fue cero y la estimación inicial no lo previó. | Estimar por historia cuando el equipo ya vio una. No mantener el peso uniforme después del segundo sprint si los tamaños ya se conocen. |
| Procesos de aseguramiento de calidad | La regla vive en `reglas.py` y la prueba la toca. Ocho pruebas unitarias y un flujo Playwright en Chromium. OWASP y WCAG se revisaron sobre este código. | No hay SonarQube, ni Firefox, ni WebKit, ni cinco personas en usabilidad. | Escribir el informe con la corrida que existe. Una cifra sin corrida pesa menos que el hueco declarado, y además se nota. |
| Involucramiento de interesados | El docente revisa el repositorio. El operador de la muestra es un integrante con nombre y correo reales, no una cuenta genérica. | El contratante no operó la herramienta. No hay encuesta de satisfacción fuera del equipo. | Llevar a la revisión a quien representa al contratante, aunque sea un recorrido guiado, y anotarlo. |
| Gestión de riesgos, incidentes e impedimentos | Se nombró el riesgo de copiar al otro grupo y se respondió con depósito, factor, placas y capturas propios. El impedimento de Jira se respondió con radiadores en el propio Markdown. | El riesgo de la línea recta sigue abierto: el CO₂ no es la calle. El mapa ahora lo muestra, y hay que decirlo cada vez para que no parezca el cálculo. | La primera línea de la sustentación debe repetir qué cifra es oficial y qué línea del mapa es solo referencia. |

## 2. Conclusiones de la Retrospectiva de Cierre

Híbridos cierra un núcleo honesto para Huancayo, El Tambo y Chilca. El panel se ejecuta, las cinco historias de la línea de valor se pueden recorrer, y los documentos de cierre usan el mismo BAC, el mismo EV y el mismo AC. La calle del mapa no cambia los 0,18 kg por kilómetro. Lo que otro equipo resolvió con otra arquitectura no se copia: la carpeta puede parecerse y los datos no.

La reunión de cierre deja tres pendientes explícitos, ninguno presentado como hecho: la muestra de usabilidad fuera del equipo, la corrida de SonarQube y el archivo de video en `docs/05 Video proyecto`. El video lo graba el equipo. No se reemplaza con un texto dentro del repositorio.
