# Lista de actividades pendientes · tecnología PRELIX + CIL (PC)

**Código:** PC-GD-ACT-001 · **Revisión:** R00 · 11-12-2026 · Se deriva del plan PC-GD-PM-001 R05, del registro de unidades R02, de la cobertura R02, del gemelo PC-GD-001 R03 y del registro del ecosistema ECO_PC_REGISTRO_DOCUMENTOS_R00.

32 actividades: 5 de decisiones, 5 de gobernanza, 4 de ingeniería, 3 de investigación, 9 de gemelo, 6 de ecosistema. Por prioridad: 10 alta, 17 media, 5 baja. Responsable y fecha son ND hasta que se asignen (A-06).

Versión para hoja de cálculo: [PC_ACTIVIDADES_PENDIENTES_R00.csv](PC_ACTIVIDADES_PENDIENTES_R00.csv).

## Ruta crítica

A-30 Campañas comparativas → **A-01 Decisión D-01** → A-22 PFD aprobado → A-44 Layout del escenario y A-43 Interconexiones → A-45 / A-46 Fases F4 y F5 del gemelo. En paralelo, A-06 (RACI) desbloquea A-07, A-46 y la aprobación de todos los documentos.

## Decisiones

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-01 | Decidir el tren de lixiviación (D-01): CIL directo 6, PRELIX 2 + CIL 5 o PRELIX 4 + CIL 8 | Acta de decisión y PC_GD_UNIDADES con cantidades | Decisión aprobada con ensayos de cinética y tiempo de residencia | Alta | A-30 | Plan R04 §4.2 |
| A-02 | Resolver las 25 unidades sin posición PC (D-09): desbaste, aire de proceso / comprimido / O₂, refinación química | Propuesta a la gobernanza PC: posiciones nuevas o exclusión | PC_ACT actualizado o exclusión registrada | Alta | — | PC_GD_UNIDADES_R02 |
| A-03 | Confirmar si el espesador de relaves PC-E10-01 se mantiene en un gemelo «sin espesador» | Respuesta del dueño del dato | Decisión registrada en D-02 | Alta | — | Instrucción del 11-12-2026 |
| A-04 | Decidir si las fichas del gemelo muestran presiones y temperaturas del fabricante (p. ej. XH-1000: 145 °C · 0,40 MPa) | Criterio de visualización | Regla documentada y aplicada en el gemelo | Media | — | PC-MASTER-001 (no fijar presión ni temperatura) |
| A-05 | Cerrar D-03 a D-08: cono 104, criba de desbaste, tolva de finos, aire u O₂, regeneración y detox | Actas por decisión | Cada D con estado «cerrada» y evidencia | Media | A-20 | Plan R04 §4.2 |

## Gobernanza

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-06 | Asignar responsables (RACI) y fechas a las fases F1–F7 y a esta lista | Tabla RACI en el repositorio | Cada actividad con responsable y fecha | Alta | — | ECO-PC-MASTER-001 §2 |
| A-07 | Revisión técnica y HSE de los documentos vigentes del repositorio (plan R04, unidades R02, cobertura R02) | Comentarios y aprobación en pull request | Estado «aprobado» según el flujo ECO | Alta | A-06 | ECO-PC-MASTER-001 §2 |
| A-08 | Aclarar el origen T10 citado en PC_TECNOLOGIA y no usado en PC_ACT (G-06) | Nota de la gobernanza PC | Origen confirmado o retirado | Baja | — | Plan R04 §4.3 |
| A-09 | Confirmar los 49 vínculos «por analogía» entre unidades y posiciones | PC_GD_UNIDADES R03 | Ninguna analogía sin revisar | Media | A-07 | PC_GD_UNIDADES_R02 |
| A-10 | Confirmar y retirar el duplicado INF-ECO-PC-05-FILT-DOC-R00(1).png en Drive | Carpeta depurada | Un solo archivo por código | Baja | — | ECO_PC_REGISTRO_DOCUMENTOS_R00 |

## Ingeniería

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-20 | Obtener las fichas OEM FT-PC de las 79 posiciones; empezar por E04, E05 y E07 | Fichas FT-PC-E##-## | 79 fichas con GA, IOM y FAT/SAT | Alta | — | PC_ACT_R00; G-05 |
| A-21 | Obtener el plano general certificado de Xinhai y fijar el volumen útil del SJ6,5×7,0 (G-04) | Plano certificado | Volumen útil único en el registro | Alta | — | Plan R04 §4.3 |
| A-22 | Aprobar el PFD por etapa, incluido el destino de las soluciones residuales y la función de la faja 107 (G-07) | PL-PC-E##-PFD | PFD firmado para E01–E12 | Alta | A-01 | PC_TECNOLOGIA_R00 |
| A-23 | Ingeniería eléctrica propia: subestación y grupo electrógeno, fuera del alcance de Xinhai | Unifilar y lista de cargas | Unifilar aprobado | Media | A-22 | Plan R04 G-06 |

## Investigación

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-30 | Campañas comparativas CIL directo frente a PRELIX: muestreo por dominios, réplicas, incertidumbre y resultados negativos | Informe de ensayos | Datos que permitan cerrar A-01 | Alta | — | PC-MASTER-001, marco doctoral |
| A-31 | Definir métodos y frecuencias de los 18 LAB-PC y los 60 BAL-PC (estudio de representatividad) | Procedimientos LAB y BAL | LAB-PC y BAL-PC con método y frecuencia | Media | — | PC_LAB_R00, PC_BAL_R00 |
| A-32 | Recalibrar el modelo cinético del gemelo con ensayos propios; hoy usa la calibración de PBO-500 | Parámetros calibrados con incertidumbre | Gemelo sin valores heredados de otro proyecto | Media | A-30 | Plan R04 §5.3 |

## Gemelo

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-40 | Modelar las posiciones sin unidad física: PC-E01-01, E03-05, E04-02, E04-03, E04-04, E05-08, E07-04 y E09-07 | Unidades nuevas en el gemelo | Auditoría sin posiciones sin unidad | Media | A-20 | PC_ACT_COBERTURA_GEMELOS_R02 |
| A-41 | Dar diseño a las 5 unidades que solo tienen marcador: HC-726-P, SCR-727-P, AIR-728-P, IND-101 y DST-101 | Geometría desde fichas FT | 290 → 295 unidades con diseño | Baja | A-02 | PC_GD_UNIDADES_R02 |
| A-42 | Validar la ubicación de las 29 unidades del gemelo CIL; 24 se movieron para evitar choques | Layout revisado por ingeniería | Ubicaciones aprobadas o corregidas | Media | A-01 | Gemelo R03 |
| A-43 | Completar las interconexiones: 47 líneas del gemelo CIL sin extremos resueltos y registro de líneas INF-PL-PC-TUB | Registro de líneas con DN, servicio y extremos | Cada unidad de proceso con entrada y salida trazadas | Media | A-22 | Gemelo R03 |
| A-44 | Rehacer el layout del tren PRE/CIL cuando se cierre D-01 (hoy es el caso B-1 del PBO-500) | Gemelo con el layout del escenario aprobado | Escenario aprobado sin tanques atenuados | Media | A-01 | — |
| A-45 | Integrar BAL-PC y LAB-PC como fronteras y puntos de muestreo en 3D (fase F4) | Gemelo v0.3 (modo asesor) | Pruebas T-07 y T-08 superadas | Media | A-31 | Plan R04 §8 |
| A-46 | Piloto del conector OT de solo lectura en la DMZ (fase F5) | Gemelo v0.4 (modo sombra) | Pruebas T-10 y T-02 superadas | Media | A-06 | Plan R04 §8 |
| A-47 | Reducir el peso de los diseños (24 MB) con niveles de detalle o compresión | Paquete de geometría optimizado | Carga en menos de 10 s con una red corporativa típica | Baja | — | — |
| A-48 | Agregar la vista previa de la página publicada y, si se desea, la vegetación del sitio | Miniatura y capa decorativa | Opcional | Baja | — | — |

## Ecosistema

| ID | Actividad | Entregable | Criterio de cierre | Prioridad | Depende de | Fuente |
|---|---|---|---|---|---|---|
| A-50 | Producir las 10 maquetas pendientes del dashboard 09 (proveedor): DP-01 y DP-04 a DP-12 | ECO-PC-DP-##-001 | 12 de 12 pantallas | Media | — | ECO-PC-SITEMAP-001 |
| A-51 | Producir las 16 maquetas del dashboard 10 (superadministrador) | ECO-PC-SA-##-001 | 16 de 16 pantallas | Media | — | ECO-PC-SITEMAP-001 |
| A-52 | Crear el documento fuente de los casos de uso CU-xx-xx citados en las maquetas | ECO-PC-CU-001 | Cada CU con actor, precondición, flujo y prueba | Alta | — | Maquetas ECO-PC-DP/DU |
| A-53 | Integrar el gemelo como módulo «Mi planta → Activos instalados» y usar EQ-UUID para sus unidades | Especificación de integración y API GET /v1/stages/{id}/assets | Unidad del gemelo navegable desde el ecosistema | Media | A-52 | ECO-PC-SITEMAP-001; ECO §11 |
| A-54 | Trazar las épicas EP-01 a EP-12 con las pantallas y los CU | Matriz de trazabilidad | Toda pantalla con épica y CU | Media | A-52 | ECO-PC-MASTER-001 §6-7 |
| A-55 | Definir y ejecutar las pruebas T-01 a T-12 | Plan y registro de pruebas | 12 pruebas con resultado | Media | A-53 | ECO-PC-MASTER-001 §12 |

Estado inicial de todas las actividades: **Pendiente**. Cuando una cambie de estado, se actualiza el CSV en una revisión nueva de este documento; R00 no se sobrescribe.
