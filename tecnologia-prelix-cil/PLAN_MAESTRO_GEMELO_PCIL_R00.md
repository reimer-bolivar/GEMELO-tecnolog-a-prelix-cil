# Plan maestro — Gemelo digital de la planta prelix + CIL (PCIL)

**Código:** PCIL-GD-PM-001 · **Revisión:** R00 · 11-12-2026 · Prediseño conceptual, no apto para construcción.

## 1. Objeto y alcance

Este plan define cómo construir el gemelo digital de una planta de beneficio de oro con prelixiviación (PRE) y lixiviación-adsorción con carbón en pulpa (CIL). La referencia nominal es de **500 t secas/d** (20,833 t/h a 24 h/d) y se usa como base de cálculo, no como capacidad garantizada de cada activo.

El gemelo abarca nueve etapas, desde la recepción del mineral ROM hasta el doré, los relaves filtrados y los servicios. Se apoya en dos gemelos existentes, que sirven **solo como base técnica**: aportan equipos, código y modelos ya desarrollados. La información que gobierna el nuevo gemelo es la de este repositorio.

Esta revisión no contiene resultados experimentales ni datos de campo. Las cifras de los gemelos base son valores de diseño o de prediseño. ND = no determinado; PV = por validar.

**Entregables de esta revisión:**
- Este plan maestro.
- [03_ACTIVOS_PCIL_R00.md](03_ACTIVOS_PCIL_R00.md): listado maestro de activos (297 físicos, 36 registros funcionales y 16 de contraste).
- [03_ACTIVOS_PCIL_R00.csv](03_ACTIVOS_PCIL_R00.csv): el mismo listado, listo para importar al gemelo.

## 2. Gobernanza (del repositorio)

El repositorio `GEMELO-tecnolog-a-prelix-cil` es la **fuente única de verdad**. La gobernanza replica la del expediente [`tecnologia-patio/`](../tecnologia-patio/DOCUMENTO_MAESTRO_PATIO_R00.md), con estas reglas.

### 2.1 Jerarquía de información

| Nivel | Fuente | Uso |
|---|---|---|
| 1 | Repositorio: documento maestro, registros únicos y este plan | Manda. Un dato del gemelo que no esté aquí no es oficial. |
| 2 | Documentos del Google Drive (PBO-MODSIM-DM-001, PBO-SIM-DM-001 y expedientes TES-AU) | Soporte técnico. Se cita y se incorpora al repositorio cuando se adopta. |
| 3 | Gemelos base: PBO-500 R05 y CIL 500 t/d | Base de código, modelos 3D y datos de partida. No gobiernan. |

Si dos fuentes no coinciden, el conflicto se registra como decisión (§4) o brecha (§4.2). No se corrige un dato de forma arbitraria.

### 2.2 Estructura documental (igual que T22)

| Registro | Código | Estado en R00 |
|---|---|---|
| Documento maestro de la tecnología | `DOCUMENTO_MAESTRO_PCIL_R0x.md` | Pendiente (R01) |
| Capítulos por etapa (ebook E01–E09) | `EBOOK_PCIL-E0x_R0x.md` | Pendiente (R01) |
| 01 · Infografías | `INF-PCIL-…` | Pendiente |
| 02 · Planos | `INF-PL-PCIL-…` | Pendiente |
| 03 · Activos | `PCIL-E0x-nnn` y fichas `FT-PCIL-E0x-nnn` | **Emitido en R00** |
| 04 · Balances | `BAL-PCIL-E0x-nn` | Pendiente |
| 05 · Muestreo y laboratorio | `SMP-PCIL-E0x-nn` | Pendiente |
| Plan maestro del gemelo | `PCIL-GD-PM-001` | **Emitido en R00** |

### 2.3 Revisiones y cambios

- **R00:** conceptual (estado actual). **R01:** después de la revisión documental y de cerrar las decisiones D-01 a D-08. **R02:** después de las pruebas y de conciliar con datos reales o de ensayo.
- Cada cambio entra por *pull request* con revisión de otra persona. Si toca proceso, la revisión es multidisciplinaria.
- Los códigos se conservan. Un TAG retirado no se reutiliza.
- Cada activo mantiene la trazabilidad a su origen: TAG y UID `AU500-ACT-nnn` del gemelo PBO-500, y TAG del gemelo CIL.
- No se crean listas paralelas. El gemelo lee el CSV del registro 03 y no mantiene su propia lista de equipos.
- El código `PCIL` es provisional hasta que se asigne el capítulo de TES-AU-MASTER-001 (ND).

### 2.4 Seguridad, normativa y economía

Igual que en T22: aplicabilidad normativa por validar (ISO 9001, 14001 y 45001, ISO/IEC 17025, IEC 61511 e IEC 62443 según alcance, Código Internacional del Cianuro, guías IFC y permisos venezolanos). No se certifica cumplimiento. Los precios de la cotización Xinhai XHHW20210304 que aparecen en el registro 03 son referencias EXW y no un presupuesto verificado.

El gemelo **no escribe consignas en el PLC** mientras sus modelos no estén validados. El modo de supervisión con escritura requiere autorización formal y una capa de seguridad independiente.

## 3. Fuentes base y qué aporta cada una

| Fuente | Contenido relevante | Qué se toma |
|---|---|---|
| **GEMELO_DIGITAL_3D_PBO500_R05** («Planta PRE + CIL 500 t/d · El Callao, Bolívar») | 321 activos en 9 etapas con esquema de ficha (TAG, UID, etapa, zona, condición, modelo, kW, OEM, función, variables, impacto). Caso base B-1: 4 reactores PRE y 8 CIL. Cuatro modos del gemelo, enlace TwinCAT, modelo cinético, auditoría y capas. | Estructura de 9 etapas, esquema de datos del activo, taxonomía de condiciones, modos de operación, modelo de proceso y auditoría. |
| **Gemelo digital 3D · Planta CIL 500 t/d** (plano AU500-000-GEN-DG-001, cotización Xinhai XHHW20210304) | 128 equipos en 9 áreas (000–800), con estado cotizado, incluido o no cotizado y precio EXW. 6 tanques CIL y la alternativa R-018 de 2 tanques de prelixiviación (PL-1, PL-2). 14 tipos de fluido animados y tabla de líneas (DN, especificación, DTI). Estudios de detalle de HOP-001, 102, 104 y 105, mapa de variables del PLC, telemetría simulada y recorridos. | Modelos, precios y estado de cotización; geometría 3D por equipo; líneas de proceso; estudios de detalle; conexión con el PLC. |
| **DOCUMENTO_MAESTRO_MODSIM_PBO_R00** y **SOFTWARE_SIMULACION_PBO_R00** (Drive) | Arquitectura del gemelo con software libre (MODSIM, DWSIM, PHREEQC, EPANET, OpenModelica e IDAES), contrato de modelos unitarios, conciliación e hitos H1–H7. | Capa de modelos y conciliación (§5.3) y regla de que el gemelo funciona solo en lectura. |
| **Expediente T22 (`tecnologia-patio/`)** de este repositorio | Gobernanza: estructura documental, códigos, revisiones y tratamiento de ND. | Toda la gobernanza (§2). |

## 4. Configuración de proceso y registro de decisiones

### 4.1 Flujo base de referencia

```mermaid
flowchart LR
 E1[E01 ROM, trituración y cribado] --> E2[E02 Molienda y clasificación]
 E2 --> E3[E03 Desbaste, espesamiento y PRE]
 E3 --> E4[E04 CIL]
 E4 -->|carbón cargado| E5[E05 Lavado ácido, elución, EW y regeneración]
 E5 -->|carbón regenerado| E4
 E5 -->|cátodos y lodo| E6[E06 Sala de oro y fundición]
 E4 -->|colas| E7[E07 Detox, filtración y relaves]
 E7 -->|agua recuperada| E8[E08 Agua y reactivos]
 E8 --> E2
 E8 --> E3
 E8 --> E4
 E9[E09 Electricidad, control y servicios] -. energía y datos .-> E1 & E4 & E5
```

### 4.2 Decisiones abiertas (se cierran en R01)

| ID | Tema | Fuente PBO-500 | Fuente gemelo CIL | Propuesta R00 |
|---|---|---|---|---|
| D-01 | Tren de lixiviación | 4 PRE + 8 CIL (B-1); 6 CIL como contraste | 6 CIL cotizados + 2 PL como alternativa R-018 | El registro 03 lleva 4 PRE + 8 CIL como base y marca CIL-07/08 y PRE-03/04 como sujetos a D-01. Decidir con ensayos de cinética y tiempo de residencia. |
| D-02 | Espesador antes de PRE | THK-301 como opción (ALT) | 217 NZSG-15 cotizado | Mantenerlo como alternativa hasta tener el balance de agua y la densidad objetivo de PRE. |
| D-03 | Cono 104 | PYY100 cámara C | Hidráulico o de resortes por decidir (D-08 del gemelo CIL) | Confirmarlo con el plano certificado. |
| D-04 | Criba de desbaste | DZS1225 | DZS0918 cotizada | Conciliar la capacidad con el caudal de pulpa. |
| D-05 | Alimentación de molienda | Belt Feeder 500×1000 | GZ3 ×2, faja 202 y tolva de finos TF-001 | Definir si existe tolva de finos (pulmón de 24 h/d). |
| D-06 | Aire u O₂ en PRE y CIL | Sistema aire/O₂ por demanda | Sopladores ZG-125 y lazo de O₂ R-119 | Decidir con ensayos. El gemelo modela ambos casos. |
| D-07 | Regeneración de carbón | KL-05-508 como paquete | Horno K-501 no cotizado | Pedir oferta y ficha del OEM. |
| D-08 | Detox | Tratamiento DT-07-701 según prueba | Skid RS-601 (SMBS, CuSO₄ y cal) no cotizado | Tecnología pendiente de pruebas y del permiso. |

### 4.3 Brechas detectadas en las fuentes base

| ID | Brecha | Acción |
|---|---|---|
| G-01 | 107 cumple funciones distintas en cada gemelo (cono→criba frente a retorno) | Fijar el PFD de E01 antes de asignar el TAG definitivo. |
| G-02 | Muchos activos PBO de las etapas 05–09 tienen el modelo como «PV · modelo de suministro» | Pedir fichas OEM (FT) por paquete. |
| G-03 | En PBO hay 8 reactores CIL pero solo 6 agitadores registrados (AGT-CIL-01 a 06) | Completar AGT-CIL-07/08 o reducir a 6 según D-01. |
| G-04 | 28 equipos del gemelo CIL (lavado ácido, regeneración, sumideros, casetas de analizadores…) no tienen registro en PBO | Ya figuran en el registro 03 como «Incorporado del gemelo CIL». Validarlos. |
| G-05 | Los volúmenes del tanque SJ6,5×7,0 no coinciden: 215 m³ en PBO; 232 m³ geométricos y 209 m³ útiles en el gemelo CIL | Usar el volumen útil del plano certificado. |
| G-06 | Subestación y generador fuera del alcance Xinhai | Ingeniería eléctrica propia (E09). |

## 5. Arquitectura del gemelo

### 5.1 Capas

```mermaid
flowchart TD
 R[Repositorio: registros 01-05 y CSV de activos] --> A[Registro de activos del gemelo]
 A --> V[Modelo 3D por etapa]
 A --> P[Modelo de proceso: balances y cinética PRE/CIL]
 F[PLC TwinCAT / SCADA / historiador] -->|OPC UA o ADS a WebSocket, solo lectura| Q[Calidad de datos y normalización de tags]
 L[Laboratorio / LIMS] --> Q
 Q --> P
 P --> C[Conciliación de masa, Au, agua y energía]
 C --> K[KPI, alarmas analíticas y escenarios]
 V --> K
 K --> H[Revisión humana de ingeniería y operación]
```

### 5.2 Modos de operación (del gemelo PBO-500)

| Modo | Qué hace | Condición de uso |
|---|---|---|
| Sombra (solo lectura) | Refleja el estado de la planta con señales reales y simuladas | Modo por defecto |
| Comisionamiento virtual | Prueba lógica de control y secuencias contra la planta simulada | Antes de la puesta en marcha |
| Asesor (what-if) | Compara escenarios: P80, NaCN, O₂, tiempo de residencia, número de tanques | Los resultados se marcan como predicción |
| Supervisión autorizada | Propone consignas | Requiere modelos validados (R02), autorización formal y seguridad independiente (IEC 62443/61511) |

### 5.3 Modelos

- **Cinética PRE/CIL:** tanques en serie con cinética de Michaelis–Menten para NaCN y O₂, y extracción máxima E∞ = 0,975 − 0,0012·(P80 − 75). Se reutiliza del gemelo PBO-500, que lo calibró a PRE 62 %, CIL 96 % y 2,375 kg Au/d de doré como valores de prediseño. Hay que recalibrarlo con ensayos propios antes de usarlo para decidir.
- **Mineral (E01–E02):** balance poblacional con MODSIM y DPSIM (PBO-MODSIM-DM-001).
- **Química, agua y energía:** DWSIM y PHREEQC para soluciones, EPANET para la red de agua y OpenModelica o Xcos para la dinámica (PBO-SIM-DM-001).
- **Conciliación:** ajuste ponderado por incertidumbre, con las mismas reglas que T22: base temporal común, sin correcciones arbitrarias y sin contar dos veces las recirculaciones internas.

## 6. Reutilización de los desarrollos existentes

| Componente | Origen | Acción | Notas |
|---|---|---|---|
| Esquema del activo (tag, uid, stage, zone, cls, pos, rot, cond, model, kw, oem, func, var, imp) | PBO-500 | Reutilizar | Se le añade `tag_pcil` y `ft` y se carga desde el CSV del registro 03 |
| Taxonomía de condiciones (B-1, PKG, AMP, ALT, HIS, ESP, FC, C6) | PBO-500 | Reutilizar | Más la condición «Incorporado del gemelo CIL» |
| Modos del gemelo y modelo cinético PRE/CIL | PBO-500 | Reutilizar y recalibrar | Ver §5.2 y §5.3 |
| Auditoría (choques, diagnósticos, huérfanos por etapa), tabla de motores, capas de instrumentación (E+H) y cableado | PBO-500 | Reutilizar | La auditoría también verifica el CSV contra el modelo 3D |
| Pasarela TwinCAT (OPC UA TF6100 / ADS → WebSocket, mensajes JSON por señal) | PBO-500 y gemelo CIL | Unificar en un solo conector | Solo lectura en R00–R01 |
| Mapa de variables PLC por equipo (`PRG_Axxx.fbMnn…`) | Gemelo CIL | Adaptar a los TAG PCIL | Tabla de correspondencia en el registro de instrumentación (R01) |
| Escena three.js por áreas, registro `begin`/`end` y colores por estado de cotización | Gemelo CIL | Reutilizar | Áreas renombradas a E01–E09 |
| Geometrías paramétricas (tanque agitado, molino, ciclones, filtro prensa, bomba, faja, tanque PL, muestreador, caseta de analizadores, duchas de seguridad) | Gemelo CIL | Reutilizar | Posiciones sujetas al layout de D-01 |
| Líneas de proceso (14 fluidos animados, tabla con DN, especificación, caudal, velocidad y DTI) | Gemelo CIL | Reutilizar | Se convierte en el registro de líneas `INF-PL-PCIL-…-TUB` |
| Estudios de detalle (HOP-001, chancadora 102, cono 104, criba 105 con 201 variables) | Gemelo CIL | Reutilizar | Primeros modelos de ficha FT de E01 |
| Capa de alternativas (PL-1/PL-2) y contraste CIL-6 | Ambos | Unificar | Escenarios de D-01 |
| Reloj de simulación, telemetría simulada, eventos, recorridos, cámaras, búsqueda y exportación CSV | Gemelo CIL | Reutilizar | Toda telemetría simulada lleva la marca «No es dato de campo» |
| Planos de referencia citados (AU500-300-MEC-DG-002, AU500-400-PRO-DTI-001/002, AU500-600-PRO-DTI-001, AU500-800-ELE-PL-002 y otros) | Gemelo CIL | Registrar | Se incorporan a 02_PLANOS como referencias externas no verificadas |

**Lo que no se reutiliza sin revisar:** layouts y cotas (dependen de D-01 y D-02), precios (son de 2021) y cualquier valor que la fuente marque como «propuesto» o «PV».

## 7. Lista de activos

El registro completo está en [03_ACTIVOS_PCIL_R00.md](03_ACTIVOS_PCIL_R00.md). Resumen por etapa:

| Etapa | Nombre | Activos |
|---|---|---|
| E01 | Recepción ROM, trituración y cribado | 14 |
| E02 | Molienda húmeda y clasificación | 19 |
| E03 | Desbaste, espesamiento y prelixiviación (PRE) | 14 |
| E04 | Lixiviación y adsorción CIL | 33 |
| E05 | Lavado ácido, elución, electroobtención y regeneración | 60 |
| E06 | Sala de oro y fundición | 37 |
| E07 | Detoxificación, filtración y relaves | 34 |
| E08 | Agua de proceso y reactivos | 41 |
| E09 | Electricidad, control y servicios | 45 |
| | **Total de activos físicos** | **297** |

Hay además 36 registros funcionales (tomas, colectores, protecciones) y 16 posiciones de contraste CIL-6, en anexos aparte para no duplicar cantidades. De los 297 activos, 120 tienen equivalente en el gemelo CIL y heredan su modelo, su estado de cotización y, si existe, su precio.

**Equipos principales del caso base:** trituradoras PE400×600, PEX200×1000 y PYY100; criba 2YA1542; molinos MQGg2430 y MQYg2430 (280 kW cada uno); ciclones XCII Φ450; criba de desbaste; tanque de acondicionamiento GBJ-3500; tanques PRE y CIL SJ6,5×7,0 con agitadores de 22 kW; mallas interetapa SY500; airlifts KT-100; sopladores ZG-125 (1+1); paquete Zadra XH-1000 con celda EW y rectificador; sala de oro con mufla SX2-25-13S; filtros prensa XMZ-500/2000 (×2); preparación de NaCN, cal y floculante; bombas de agua IS65-40-200 e ISG50-250A.

## 8. Plan de trabajo

| Fase | Contenido | Entregable | Criterio para pasar de fase |
|---|---|---|---|
| F0 · Gobernanza | Este plan, el registro 03 y las reglas del repositorio | R00 (este commit) | Revisión del colaborador |
| F1 · Expediente documental | Documento maestro, ebook E01–E09 y registros 01, 02, 04 y 05 con códigos PCIL | R01 documental | D-01 a D-08 cerradas o con fecha de cierre |
| F2 · Núcleo del gemelo | Proyecto único con el esquema de activos de PBO y la escena del gemelo CIL; el gemelo carga el CSV del registro 03 | Gemelo v0.1 (estructura) | La auditoría no da huérfanos ni duplicados |
| F3 · Modelo 3D por etapa | Reubicar las geometrías según el layout de D-01; líneas y casetas | Gemelo v0.2 (3D) | Recorrido completo E01–E09 sin choques |
| F4 · Proceso y balances | Cinética PRE/CIL, balances BAL-PCIL y conciliación | Gemelo v0.3 (modo asesor) | Cierre de masa y de Au dentro de la tolerancia del laboratorio |
| F5 · Datos | Conector TwinCAT en solo lectura, LIMS y tags normalizados | Gemelo v0.4 (modo sombra) | Señales trazables a TAG PCIL con calidad marcada |
| F6 · Validación | Comparación con ensayos y datos de planta; revisión independiente | R02 | Aceptación de ingeniería |
| F7 · Supervisión autorizada | Solo si F6 lo aprueba | — | Autorización formal y análisis de riesgo |

Las fechas y las personas responsables de cada fase son ND en esta revisión. Se asignan en el repositorio cuando se acuerden con el equipo.

## 9. Estructura propuesta del repositorio

```
tecnologia-patio/            Expediente T22 (referencia de gobernanza)
tecnologia-prelix-cil/
  PLAN_MAESTRO_GEMELO_PCIL_R00.md
  03_ACTIVOS_PCIL_R00.md / .csv
  DOCUMENTO_MAESTRO_PCIL_R01.md        (F1)
  EBOOK_PCIL-E01…E09_R01.md            (F1)
  01_INFOGRAFIAS · 02_PLANOS · 04_BALANCES · 05_MUESTREO_LAB  (F1)
gemelo/                                (F2 en adelante: código del gemelo)
  data/   ← se genera desde los registros; no se edita a mano
```

## 10. Riesgos principales

- Configuración del tren PRE/CIL sin decidir (D-01): afecta al layout, la potencia, el aire y el inventario de carbón.
- Datos de prediseño tratados como datos de planta: toda telemetría simulada debe llevar marca visible.
- Dos bases de código con estilos distintos: se mitiga con un esquema único de activos y un solo conector PLC.
- Fichas OEM incompletas (G-02): el gemelo mostrará PV hasta que lleguen.
- Seguridad OT: separar redes OT e IT y no escribir en el PLC desde el gemelo hasta F7.

## 11. Pendientes de validación

Ensayos metalúrgicos (cinética PRE/CIL, isotermas de carbón, Bond Wi, PSD), plano general certificado de Xinhai, número de tanques, layout, balance de agua, fichas OEM, ingeniería eléctrica (subestación y generador), permisos y tecnología de detox, y asignación del capítulo TES-AU-MASTER-001 para la tecnología prelix + CIL.

Fuentes documentales consultadas: GEMELO_DIGITAL_3D_PBO500_R05.html; Gemelo digital 3D · Planta CIL 500 t/d (HTML); DOCUMENTO_MAESTRO_MODSIM_PBO_R00.md y DOCUMENTO_MAESTRO_SOFTWARE_SIMULACION_PBO_R00.md (Google Drive, carpeta PROGRAMAS_APP_SIMULADOR); expediente `tecnologia-patio/` R00 de este repositorio. Los desarrollos adicionales son propuestas conceptuales, no resultados experimentales.
