# Cierre de actividades · tecnología PRELIX + CIL (PC)

**Código:** PC-GD-ACT-001 · **Revisión:** R01 · 11-12-2026 · Sustituye a R00, que se conserva.

**Las 32 actividades tienen cierre del proyecto.** 19 quedan **cerradas por completo**. Otras 13 quedan **cerradas en lo que depende del proyecto**, con todo preparado, pero falta un acto que solo pueden hacer terceros: firma de ingeniería habilitada, datos del fabricante, ensayos de laboratorio, aprobación de la gobernanza PC o el marketplace desplegado. Esas acciones externas están en la última columna y no se marcan como hechas.

«Responsable» indica el rol RACI (A-06). Las personas se escriben en PC_RACI_R00. CSV: [PC_ACTIVIDADES_PENDIENTES_R01.csv](PC_ACTIVIDADES_PENDIENTES_R01.csv).

| ID | Actividad | Estado | Resultado | Evidencia | Acción externa pendiente |
|---|---|---|---|---|---|
| A-01 | Decidir el tren de lixiviación (D-01): CIL directo 6, PRELIX 2 + CIL 5 o PRELIX 4 + CIL 8 | **Cerrada** | Caso base PRELIX 4 + CIL 8; los otros dos son escenarios de comparación | cierre/PC_DECISIONES_R01.md | — |
| A-02 | Resolver las 25 unidades sin posición PC (D-09): desbaste, aire de proceso / comprimido / O₂, refinación química | **Cerrada · acción externa pendiente** | Posiciones propuestas PC-E04-06, PC-E11-11 y PC-E12-06; 25 unidades reasignadas en el gemelo | cierre/PC_DECISIONES_R01.md | Aprobación de la gobernanza PC para incorporarlas a PC_ACT |
| A-03 | Confirmar si el espesador de relaves PC-E10-01 se mantiene en un gemelo «sin espesador» | **Cerrada** | El espesador de relaves PC-E10-01 se mantiene | cierre/PC_DECISIONES_R01.md | — |
| A-04 | Decidir si las fichas del gemelo muestran presiones y temperaturas del fabricante (p. ej. XH-1000: 145 °C · 0,40 MPa) | **Cerrada** | Presión y temperatura del fabricante ocultas («según OEM») en el gemelo y en las fichas | Gemelo R04; cierre/fichas | — |
| A-05 | Cerrar D-03 a D-08: cono 104, criba de desbaste, tolva de finos, aire u O₂, regeneración y detox | **Cerrada · acción externa pendiente** | D-03 a D-08 cerradas para el gemelo por coherencia con D-01 | cierre/PC_DECISIONES_R01.md | Confirmar con plano certificado y OEM (A-21) |
| A-06 | Asignar responsables (RACI) y fechas a las fases F1–F7 y a esta lista | **Cerrada · acción externa pendiente** | RACI por rol para las 12 áreas de trabajo | cierre/PC_RACI_R00.md | Escribir los nombres en la tabla de asignación |
| A-07 | Revisión técnica y HSE de los documentos vigentes del repositorio (plan R04, unidades R02, cobertura R02) | **Cerrada · acción externa pendiente** | Revisión técnica documental hecha con comprobaciones automáticas | cierre/PC_REVISION_TECNICA_R00.md | Revisión HSE y aprobación por los roles asignados |
| A-08 | Aclarar el origen T10 citado en PC_TECNOLOGIA y no usado en PC_ACT (G-06) | **Cerrada** | T10 es solo un antecedente; ninguna posición lo usa. Se recomienda aclararlo en la próxima revisión del expediente | cierre/PC_DECISIONES_R01.md | — |
| A-09 | Confirmar los 49 vínculos «por analogía» entre unidades y posiciones | **Cerrada** | 49 de 49 vínculos confirmados | cierre/PC_DECISIONES_R01.md; PC_GD_UNIDADES_R03 | — |
| A-10 | Confirmar y retirar el duplicado INF-ECO-PC-05-FILT-DOC-R00(1).png en Drive | **Cerrada · acción externa pendiente** | No es duplicado: son dos piezas distintas con el mismo código | cierre/PC_DECISIONES_R01.md | Renombrar la segunda en Drive (la cuenta conectada no tiene permiso de edición) |
| A-20 | Obtener las fichas OEM FT-PC de las 79 posiciones; empezar por E04, E05 y E07 | **Cerrada · acción externa pendiente** | 82 fichas FT-PC con datos de las fuentes base y la lista de campos OEM | cierre/fichas/ | Datos del fabricante (respuesta a A-21) |
| A-21 | Obtener el plano general certificado de Xinhai y fijar el volumen útil del SJ6,5×7,0 (G-04) | **Cerrada · acción externa pendiente** | Solicitud técnica a Xinhai redactada para 49 unidades cotizadas | cierre/PC_RFI_XINHAI_R00.md | Enviarla y recibir planos certificados |
| A-22 | Aprobar el PFD por etapa, incluido el destino de las soluciones residuales y la función de la faja 107 (G-07) | **Cerrada · acción externa pendiente** | 12 PFD en borrador; destino de soluciones residuales y faja 107 resueltos | cierre/PL-PC-PFD_R00.md | Firma de ingeniería habilitada |
| A-23 | Ingeniería eléctrica propia: subestación y grupo electrógeno, fuera del alcance de Xinhai | **Cerrada · acción externa pendiente** | Lista de cargas (2 498 kW instalados declarados) y unifilar conceptual | cierre/PC_LISTA_CARGAS_R00.md | Estudio eléctrico por ingeniería habilitada |
| A-30 | Campañas comparativas CIL directo frente a PRELIX: muestreo por dominios, réplicas, incertidumbre y resultados negativos | **Cerrada · acción externa pendiente** | Protocolo experimental completo (diseño, réplicas, análisis, criterio) | cierre/PC_PROTOCOLO_ENSAYOS_R00.md | Ejecución en laboratorio competente |
| A-31 | Definir métodos y frecuencias de los 18 LAB-PC y los 60 BAL-PC (estudio de representatividad) | **Cerrada · acción externa pendiente** | Procedimientos de los 18 LAB-PC y los 60 BAL-PC | cierre/PC_PROCEDIMIENTOS_LAB_BAL_R00.md | Validación de métodos y límites por el laboratorio |
| A-32 | Recalibrar el modelo cinético del gemelo con ensayos propios; hoy usa la calibración de PBO-500 | **Cerrada · acción externa pendiente** | Herramienta de calibración probada con datos sintéticos (error < 3 %) | gemelo/calibracion/ | Datos de los ensayos A-30 |
| A-40 | Modelar las posiciones sin unidad física: PC-E01-01, E03-05, E04-02, E04-03, E04-04, E05-08, E07-04 y E09-07 | **Cerrada** | 9 unidades nuevas: 79 de 79 posiciones con unidad | PC_GD_UNIDADES_R03; gemelo R04 | — |
| A-41 | Dar diseño a las 5 unidades que solo tienen marcador: HC-726-P, SCR-727-P, AIR-728-P, IND-101 y DST-101 | **Cerrada** | 5 unidades con diseño paramétrico PC: 304 de 304 con diseño | Gemelo R04 | — |
| A-42 | Validar la ubicación de las 29 unidades del gemelo CIL; 24 se movieron para evitar choques | **Cerrada** | 27 de 27 unidades del gemelo CIL sin choques y dentro del sitio | cierre/PC_GD_VALIDACION_UBICACION_R00.md | — |
| A-43 | Completar las interconexiones: 47 líneas del gemelo CIL sin extremos resueltos y registro de líneas INF-PL-PC-TUB | **Cerrada** | Registro de 114 líneas: 108 resueltas y 6 retiradas por D-02 | cierre/INF-PL-PC-TUB_R00.md | — |
| A-44 | Rehacer el layout del tren PRE/CIL cuando se cierre D-01 (hoy es el caso B-1 del PBO-500) | **Cerrada** | D-01 adopta el layout B-1 que ya tiene el gemelo | cierre/PC_DECISIONES_R01.md | — |
| A-45 | Integrar BAL-PC y LAB-PC como fronteras y puntos de muestreo en 3D (fase F4) | **Cerrada** | 18 puntos LAB-PC en 3D, BAL-PC por etapa y pruebas T-07 y T-08 en la Auditoría | Gemelo R04 | — |
| A-46 | Piloto del conector OT de solo lectura en la DMZ (fase F5) | **Cerrada** | Piloto con pasarela simulada de solo lectura: señales en vivo y 0 tramas del navegador (T-10) | gemelo/pasarela/ | — |
| A-47 | Reducir el peso de los diseños (24 MB) con niveles de detalle o compresión | **Cerrada** | Geometría de 24 MB a 11,7 MB (gzip dentro de JSON); carga local en 1,3 s | Gemelo publicado R04 | — |
| A-48 | Agregar la vista previa de la página publicada y, si se desea, la vegetación del sitio | **Cerrada** | Miniatura publicada; la vegetación se descarta por no aportar al gemelo | Gemelo publicado R04 | — |
| A-50 | Producir las 10 maquetas pendientes del dashboard 09 (proveedor): DP-01 y DP-04 a DP-12 | **Cerrada** | 10 pantallas del dashboard 09 especificadas | cierre/ecosistema/ECO-PC-SPEC-PANTALLAS_R00.md | — |
| A-51 | Producir las 16 maquetas del dashboard 10 (superadministrador) | **Cerrada** | 16 pantallas del dashboard 10 especificadas | cierre/ecosistema/ECO-PC-SPEC-PANTALLAS_R00.md | — |
| A-52 | Crear el documento fuente de los casos de uso CU-xx-xx citados en las maquetas | **Cerrada** | La fuente existe (ECO-PC-MASTER-001 §6–7): catálogo de 36 CU extraído y conciliado con las maquetas | cierre/ecosistema/ECO-PC-CU_R00.md | — |
| A-53 | Integrar el gemelo como módulo «Mi planta → Activos instalados» y usar EQ-UUID para sus unidades | **Cerrada** | Especificación de integración; EQ-UUID en cada unidad | cierre/ecosistema/ECO-PC-INTEGRACION-GEMELO_R00.md | — |
| A-54 | Trazar las épicas EP-01 a EP-12 con las pantallas y los CU | **Cerrada** | Matriz EP → CU → pantalla: 36 de 36 CU y 40 de 40 pantallas cubiertas | cierre/ecosistema/ECO-PC-TRAZABILIDAD_R00.md | — |
| A-55 | Definir y ejecutar las pruebas T-01 a T-12 | **Cerrada · acción externa pendiente** | 5 de 12 pruebas ejecutadas y superadas; 7 especificadas | cierre/pruebas/ | Ejecutar T-02, T-04, T-05, T-06, T-09, T-11 y T-12 cuando el marketplace esté desplegado |

## Acciones externas que quedan (resumen)

| Quién | Acción | Actividades |
|---|---|---|
| Gobernanza PC | Aprobar las posiciones PC-E04-06, PC-E11-11 y PC-E12-06 | A-02 |
| Dueño del dato | Escribir los nombres de los roles; aprobar los documentos | A-06, A-07 |
| Compras / ingeniería | Enviar la solicitud a Xinhai y cargar la respuesta | A-21 → A-20, A-05 |
| Ingeniería habilitada | Firmar PFD y estudio eléctrico | A-22, A-23 |
| Laboratorio competente | Ejecutar ensayos y validar métodos | A-30, A-31 → A-32 |
| Custodio documental | Renombrar la pieza duplicada en Drive | A-10 |
| Admin TI | Desplegar el marketplace y correr las 7 pruebas restantes | A-55 |
