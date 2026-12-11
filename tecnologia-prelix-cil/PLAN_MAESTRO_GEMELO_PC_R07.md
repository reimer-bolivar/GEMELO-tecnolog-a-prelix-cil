# Plan maestro — Gemelo digital de la tecnología PRELIX + CIL (PC)

**Código:** PC-GD-PM-001 · **Revisión:** R07 · 11-12-2026 · Prediseño académico, no apto para construcción.

| Revisión | Fecha | Cambio |
|---|---|---|
| R00 | 11-12-2026 | Primera emisión como PCIL-GD-PM-001, con 9 etapas tomadas del gemelo PBO-500 y el código provisional PCIL. |
| R01 | 11-12-2026 | Se adopta el expediente oficial **PC-MASTER-001 R00** (código PC, 12 etapas, 79 posiciones de activo) y el modelo de datos de **ECO-PC-MASTER-001 R00**. Los 297 equipos de los gemelos base pasan a ser *unidades* bajo las posiciones PC. Se reescriben la gobernanza, las decisiones y el plan de trabajo. R00 queda sustituida y se conserva sin cambios. |
| R02 | 11-12-2026 | El gemelo PC-GD-001 pasa a R01: cada unidad usa el **diseño 3D real de los gemelos base**, extraído de su escena. Se usa el diseño del PBO-500 cuando existe y, si no, el del gemelo CIL; 292 de 297 unidades tienen diseño. La extracción corrigió el registro de unidades (R01): el gemelo CIL tiene **5** tanques CIL, no 6; la faja 405 y el tanque 501 son dobles; las casetas de analizadores son AP-301/303/305; y se agregan DTX-1 y DTX-2. Se ajustan D-01 y §6. R01 queda sustituida y se conserva. |
| R03 | 11-12-2026 | El gemelo PC-GD-001 pasa a R02: los equipos se **ubican como en los gemelos base**. El plano de referencia es el del PBO-500 (planta PRE + CIL): 263 unidades toman su posición y cota exactas. Las 29 unidades que solo existen en el gemelo CIL se refieren a su vecino común más cercano, porque los dos planos son distintos (un ajuste global deja unos 50 m de error medio). Se incorpora el sitio del PBO-500 (terreno, plataformas, racks y tuberías) como capa. Las etapas PC se muestran como zonas sobre ese plano. R02 queda sustituida y se conserva. |
| R04 | 11-12-2026 | Segunda pasada del gemelo (PC-GD-001 R03). (1) **Sin espesador:** D-02 se aplica en el gemelo y se retiran THK-301 / 217 y las bombas 220 (PC_GD_UNIDADES_R02). (2) **Tuberías e interconexiones:** se incorpora toda la tubería de proceso del PBO-500 (39 tramos `flow`, racks, soportes y flechas de flujo). Se generan 9 conexiones para las líneas del gemelo CIL que llegan a equipos que solo existen en ese gemelo, con su TAG, DN y fluido. Los arcos esquemáticos entre etapas quedan como capa opcional. (3) **Fidelidad:** la simplificación respeta el grosor de cada pieza (tubos, barandas, perfiles); los colores usan la media de las texturas y de los colores de vértice; se agregan los 36 registros funcionales del PBO-500 (pilas ROM, tolva con parrilla, sumideros, colectores…) como capa que no se suma; 24 equipos del gemelo CIL se reubican para evitar choques. Validado por comparación visual con el PBO-500 desde cámaras idénticas. R03 queda sustituida y se conserva. |
| R05 | 11-12-2026 | Revisión de los documentos nuevos del Drive: 5 maquetas del ecosistema (ECO-PC-DP-02, DP-03, DU-03, DU-04 y DU-12). Se registran con el resto de la subcarpeta en [ECO_PC_REGISTRO_DOCUMENTOS_R00](ecosistema/ECO_PC_REGISTRO_DOCUMENTOS_R00.md); el expediente PC no cambió. Según el mapa de sitio, el gemelo se integra como módulo «Mi planta → Activos instalados» (§5.1). Se emite la [lista de actividades pendientes PC-GD-ACT-001](PC_ACTIVIDADES_PENDIENTES_R00.md). R04 queda sustituida y se conserva. |
| R06 | 11-12-2026 | **Cierre de las 32 actividades** ([PC_ACTIVIDADES_PENDIENTES_R01](PC_ACTIVIDADES_PENDIENTES_R01.md)): 19 cerradas y 13 cerradas en lo que depende del proyecto, con la acción externa identificada. Decisiones D-01 a D-11 ([PC_DECISIONES_R01](cierre/PC_DECISIONES_R01.md)): caso base PRELIX 4 + CIL 8, posiciones propuestas D-09, espesador de relaves mantenido, presión y temperatura ocultas. Registro de unidades R03 (304 unidades, 79/79 posiciones, EQ-UUID). Gemelo R04. Entregables en [`cierre/`](cierre/). R05 queda sustituida y se conserva. |
| **R07** | 11-12-2026 | **Revisión completa e interconexiones.** Lista de interconexiones [PC-IC-001 R00](PC_INTERCONEXIONES_R00.md): 501 corrientes entre equipos (medio, vía, TAG de corriente o línea, fuente), con hoja por equipo. La revisión corrige la tolva PC-E01-02 (ahora la tolva de recepción ROM FC-E01-001; TF-001 es la tolva de finos de FDR-201), deja de dibujar tres duplicados del gemelo CIL, completa el lazo de 8 tanques CIL (7 unidades) y corrige 22 extremos del registro de líneas. Registro de unidades R04 (312), cobertura R04, decisiones R02 (D-05 precisada), registro de líneas R01, gemelo R05 con entradas y salidas en cada ficha. R06 queda sustituida y se conserva. |

## 1. Objeto y alcance

Este plan define cómo construir el gemelo digital de la tecnología **PRELIX + CIL + elución Zadra a presión controlada + electroobtención + regeneración de carbón + servicios + relaves**. Esa tecnología la define el expediente PC-MASTER-001 ([expediente-PC/](expediente-PC/PC_TECNOLOGIA_R00.md)).

- **Referencia:** 500 t/d, heredada del proyecto anterior y no validada como capacidad. Es base de cálculo, no capacidad garantizada de cada activo.
- **Base heredada:** catálogo T27, T10 y T18, inventario R01 y fichas R02.
- **Marco de uso:** el gemelo debe ayudar a responder la pregunta doctoral del expediente: *¿qué aporte incremental tiene PRELIX frente a CIL directo en recuperación, costo y desempeño ambiental, teniendo en cuenta la recuperación final y los recirculados?* El gemelo debe permitir **comparar** las dos rutas con incertidumbre explícita, sin dar por supuesta la ventaja de ninguna.
- **Límites que impone el expediente:** el gemelo **no establece ni muestra como recomendación** consignas, recetas químicas, secuencias de maniobra ni valores de presión o temperatura. Todo eso requiere ingeniería habilitada y documentación OEM. No se presupone espesador de cabeza. La sala de oro (PC-E12) es una interfaz opcional. Los servicios y el retorno de carbón son ramales, no etapas en serie.

Esta revisión no contiene resultados experimentales ni datos de campo. ND = no determinado; PV = por validar.

**Entregables vigentes:**
- Este plan maestro.
- [PC_GD_UNIDADES_R04.md](PC_GD_UNIDADES_R04.md) y su [CSV](PC_GD_UNIDADES_R04.csv): 312 unidades con EQ-UUID; las 79 posiciones tienen unidad.
- [PC_INTERCONEXIONES_R00](PC_INTERCONEXIONES_R00.md) y su [CSV](PC_INTERCONEXIONES_R00.csv): 501 interconexiones entre equipos, con hoja por equipo.
- [PC_ACT_COBERTURA_GEMELOS_R04](PC_ACT_COBERTURA_GEMELOS_R04.md): las 79 posiciones, su desarrollo en el gemelo y sus interconexiones.
- [PC_ACTIVIDADES_PENDIENTES_R01](PC_ACTIVIDADES_PENDIENTES_R01.md): cierre de las 32 actividades.
- [`cierre/`](cierre/): decisiones, RACI, revisión técnica, 82 fichas FT, RFI a Xinhai, PFD, lista de cargas, registro de líneas, protocolo de ensayos, procedimientos LAB/BAL, validación de ubicación, ecosistema y pruebas.
- [Gemelo PC-GD-001 R05](../gemelo/README.md): gemelo 3D con el caso base D-01 y las interconexiones en cada ficha.
- [expediente-PC/](expediente-PC/): los 19 Markdown del expediente PC R00, copiados sin modificar desde el Drive.
- [ecosistema/ECO-PC-MASTER-001_R00.md](ecosistema/ECO-PC-MASTER-001_R00.md): ecosistema de software, sin modificar.

## 2. Gobernanza

### 2.1 Autoridad de las fuentes

Este orden sigue ECO-PC-MASTER-001 §2 y se aplica al gemelo.

| Prioridad | Fuente | Manda sobre |
|---|---|---|
| 1 | [PC_TECNOLOGIA_R00](expediente-PC/PC_TECNOLOGIA_R00.md) | Etapas y arquitectura funcional |
| 1 | [PC_ACT_R00](expediente-PC/PC_ACT_R00.md) | TAG de posición y origen (79 posiciones) |
| 1 | [PC_BAL_R00](expediente-PC/PC_BAL_R00.md) · [PC_LAB_R00](expediente-PC/PC_LAB_R00.md) | Balances (60) y laboratorio (18) |
| 1 | [PC_PL_R00](expediente-PC/PC_PL_R00.md) · [PC_INF_R00](expediente-PC/PC_INF_R00.md) | Títulos de planos (266) e infografías (139) |
| 2 | [PC_MASTER_001_R00](expediente-PC/PC_MASTER_001_R00.md) y los capítulos `ebook_PC-E01…E12` | Consolidación y explicación |
| 2 | [ECO-PC-MASTER-001_R00](ecosistema/ECO-PC-MASTER-001_R00.md) | Modelo de datos, flujo documental y arquitectura de software (son propuestas, no gobernanza de proceso) |
| 2 | Maquetas y mapa de sitio ECO-PC (PNG en Drive; [registro](ecosistema/ECO_PC_REGISTRO_DOCUMENTOS_R00.md)) | Pantallas, casos de uso CU-xx y módulos del ecosistema. Son ilustrativas: si chocan con el texto, manda el texto |
| 3 | Este plan y PC_GD_UNIDADES | Lo propio del gemelo: unidades, modelos y fases |
| 4 | PBO-MODSIM-DM-001 y PBO-SIM-DM-001 (Drive) | Soporte para modelos y conciliación |
| 5 | Gemelos base PBO-500 R05 y CIL 500 t/d | Solo base técnica: código, geometría y datos de partida. No gobiernan. |

Las imágenes PNG del Drive son ilustrativas y no prevalecen sobre el texto. El ZIP `PRELIX_CIL_R00.zip` es una copia de distribución, no una segunda fuente maestra. Si dos fuentes chocan, manda la de mayor prioridad y el conflicto se anota como decisión o brecha. Nunca se corrige un dato en silencio.

### 2.2 Códigos (expediente PC y ECO)

| Entidad | Código | Regla |
|---|---|---|
| Tecnología | PC (origen T27/T10/T18) | Mantener la correspondencia histórica |
| Etapa | PC-E## (E01–E12) | No renumerar |
| Posición de activo | PC-E##-## | Es una posición documental, no una unidad instalada |
| Ficha | FT-PC-E##-## | Pendiente de OEM |
| Infografía | INF-PC / INF-A-PC | Título o imagen con estado explícito |
| Plano | PL-PC | El registro no equivale a un archivo real |
| Balance | BAL-PC | El registro no equivale a un resultado |
| Laboratorio | LAB-PC | Método y frecuencia pendientes |
| Unidad instalada | EQ-UUID (ECO) · alias del gemelo `PC-E##-##-Unn` | Muchas unidades por posición; el alias es provisional |
| Unidad sin posición | `PC-E##-ND-Unn` | Propuesta a la gobernanza PC; no es una posición nueva |

Los TAG históricos (AU500-ACT, TAG del gemelo CIL, T27/T18) se conservan como atributos de trazabilidad.

### 2.3 Flujo documental y cambios

- Estados (ECO): borrador → revisión técnica → revisión HSE si aplica → aprobación → publicación → sustituido o archivado.
- Las versiones no se modifican: **no se sobrescribe R00**. Cada cambio crea una revisión nueva. El repositorio guarda historial y hash (git SHA; ECO propone además SHA-256 por documento).
- Cada cambio entra por *pull request* con revisión de otra persona. Si toca proceso, la revisión es multidisciplinaria; si toca seguridad, también HSE.
- El gemelo **lee** los registros del repositorio: no se editan datos a mano dentro del gemelo ni se mantienen listas paralelas. Las importaciones pasan por un área de staging con deduplicación por código y revisión, y con aprobación humana.
- RACI (ECO): dueño del dato A; custodio documental R; ingeniería, metalurgia y HSE C; usuarios autorizados I.

### 2.4 Seguridad y normativa

Normas candidatas del expediente, todas por validar: ISO 9001, 14001, 45001 y 55001; ISO/IEC 17025; ASME BPVC; IEC 61511; IEC 62443; Código Internacional del Cianuro; GISTM; IFC EHS Mining; permisos de la jurisdicción. No se certifica cumplimiento.

Para el gemelo: pasarela OT **de solo lectura en una DMZ**, sin conexión directa a PLC ni SIS, y sin ninguna ruta de comando desde la web (prueba T-10 de ECO). Mientras no se cumpla F7 (§8), el gemelo no escribe en el PLC.

## 3. Fuentes base y qué aporta cada una

| Fuente | Qué aporta al gemelo PC |
|---|---|
| Expediente PC (Drive «tecnología prelix+cil») | Etapas, posiciones, fichas requeridas y registros BAL, LAB, PL e INF. Es la columna vertebral del gemelo. |
| ECO-PC-MASTER-001 | Modelo lógico (Technology, Stage, AssetPosition, InstalledAsset, BalanceDefinition/Run, LabDefinition/Sample, Evidence, AuditEvent), API, seguridad y pruebas T-01 a T-12 |
| Gemelo PBO-500 R05 (PRE + CIL 500 t/d, El Callao) | 321 activos con ficha detallada, modos del gemelo, modelo cinético, auditoría, capas y enlace TwinCAT |
| Gemelo CIL 500 t/d (cotización Xinhai XHHW20210304) | 131 equipos (5 tanques CIL) con estado de cotización y precio EXW, geometría 3D, 14 fluidos animados, tabla de líneas, estudios de detalle, mapa PLC y alternativa PL-1/PL-2 |
| PBO-MODSIM-DM-001 y PBO-SIM-DM-001 | Capa de modelos con software libre y conciliación |
| `tecnologia-patio/` (T22) | Antecedente de gobernanza en este repositorio |

## 4. Arquitectura funcional y decisiones

### 4.1 Flujo (PC_TECNOLOGIA)

```mermaid
flowchart LR
 E01[PC-E01 Recepción] --> E02[PC-E02 Trituración y cribado] --> E03[PC-E03 Molienda y clasificación]
 E03 --> E04[PC-E04 PRELIX] --> E05[PC-E05 CIL]
 E05 -->|carbón cargado| E06[PC-E06 Preparación de carbón] --> E07[PC-E07 Elución Zadra] -->|eluato| E08[PC-E08 Electroobtención]
 E08 -->|producto| E12[PC-E12 Acondicionamiento final · opcional]
 E07 -->|carbón descargado| E09[PC-E09 Regeneración] -->|carbón regenerado| E05
 E05 -->|pulpa residual| E10[PC-E10 Relaves y agua]
 E10 -.->|agua según calidad y permisos| E03
 E11[PC-E11 Servicios transversales] -.-> E01 & E05 & E07 & E10
```

El destino de las soluciones residuales requiere un PFD aprobado. El gemelo lo muestra como «ND» hasta entonces.

### 4.2 Decisiones

Todas cerradas el 11-12-2026. Detalle y justificación en [PC_DECISIONES_R02](cierre/PC_DECISIONES_R02.md).

| ID | Tema | Decisión |
|---|---|---|
| D-01 | Tren de lixiviación | **PRELIX 4 + CIL 8 (PBO B-1)** como caso base; PRELIX 2 + CIL 5 y CIL directo 6 como escenarios de comparación |
| D-02 | Espesador | Sin espesador de cabeza; el espesador de relaves PC-E10-01 se mantiene |
| D-03 | Cono 104 | PYY100 cámara C (PBO-500) |
| D-04 | Criba de desbaste | DZS1225 (PBO-500), en la posición propuesta PC-E04-06 |
| D-05 | Alimentación a molienda | Belt Feeder FDR-201 bajo su tolva de finos Ø7 m (≡ TF-001 del gemelo CIL; precisado en R02) |
| D-06 | Aire u O₂ | Aire de proceso ZG-125 (1+1); O₂ como opción de ensayo |
| D-07 | Elución | Zadra a presión controlada (XH-1000) |
| D-08 | Efluentes | Referencia INCO SO₂/aire, sujeta a pruebas y permiso |
| D-09 | Unidades sin posición | Posiciones propuestas PC-E04-06, PC-E11-11 y PC-E12-06 (pendientes de la gobernanza PC) |
| D-10 | Sala de oro | Interfaz opcional |
| D-11 | Presión y temperatura | Se ocultan los valores del fabricante («según OEM») |

### 4.3 Brechas

| ID | Brecha | Acción |
|---|---|---|
| G-01 | 8 posiciones PC sin unidad física en los gemelos base. PC-E04-03 y PC-E04-04 no aparecen en ninguna fuente. | Modelarlas desde las fichas FT cuando existan. |
| G-02 | 49 unidades vinculadas por analogía | Confirmar el vínculo en la revisión técnica. |
| G-03 | En PBO hay 8 reactores CIL pero solo 6 agitadores registrados | Se resuelve con D-01. |
| G-04 | El volumen del SJ6,5×7,0 no coincide: 215 m³ (PBO) frente a 232 m³ geométricos y 209 m³ útiles (gemelo CIL) | Usar el volumen útil del plano certificado. |
| G-05 | Muchos modelos de E06–E11 en PBO son «PV · modelo de suministro» | Pedir fichas OEM (FT-PC) por paquete. |
| G-06 | El expediente cita el origen T10, pero ninguna posición de PC_ACT lo usa | Aclararlo con la gobernanza PC. |
| G-07 | La faja 107 tiene funciones distintas en cada gemelo | Fijar el PFD (PL-PC-E02-PFD) antes de asignar el EQ-UUID. |

## 5. Arquitectura del gemelo

### 5.1 Encaje en el ecosistema ECO

El gemelo es un **módulo de lectura** del ecosistema ECO-PC. En el mapa de sitio (ECO-PC-SITEMAP-001) corresponde a **«Mi planta → Activos instalados»**, y se habilita por planta en la pantalla «Mis empresas / plantas» (ECO-PC-DU-03), que ya lista el módulo «Activos». Hereda la seguridad de ECO-PC-DU-12: RBAC + ABAC, MFA, ACL documental y auditoría. Usa el mismo modelo lógico y no crea uno propio:

- **Technology → Stage → AssetPosition → InstalledAsset:** PC → PC-E## → PC-E##-## → unidades (EQ-UUID; alias `PC-E##-##-Unn`).
- **BalanceDefinition → BalanceRun → StreamMeasurement:** los 60 BAL-PC se convierten en las fronteras de balance del gemelo.
- **LabDefinition → Sample → Result → Evidence:** los 18 LAB-PC definen los puntos de muestreo que se ven en 3D.
- **Document → Revision:** PL-PC e INF-PC se enlazan desde cada posición; un registro sin archivo aparece como «registro sin archivo».

```mermaid
flowchart TD
 R[Repositorio: expediente PC + PC_GD_UNIDADES] -->|staging, deduplicación y aprobación| DB[(Modelo de datos ECO)]
 DB --> V[Escena 3D por etapa PC-E01…E12]
 DB --> P[Modelos: balances BAL-PC, cinética PRELIX/CIL]
 OT[Historiador OT: pasarela de lectura en DMZ] --> Q[Calidad de datos y normalización de tags]
 LIMS[LIMS / LAB-PC] --> Q
 Q --> P
 P --> C[Conciliación con incertidumbre]
 C --> K[Indicadores y escenarios: CIL directo vs PRELIX]
 V --> K
 K --> H[Revisión humana de ingeniería, metalurgia y HSE]
```

### 5.2 Modos (del gemelo PBO-500, ajustados a las restricciones PC)

| Modo | Uso en el proyecto PC |
|---|---|
| Sombra (solo lectura) | Modo por defecto. Las señales reales y las simuladas se distinguen siempre. |
| Comisionamiento virtual | Prueba de lógica y de secuencias de control contra la planta simulada. No publica secuencias de maniobra. |
| Asesor (what-if) | Comparación entre escenarios D-01, con intervalos de incertidumbre. No emite consignas. |
| Supervisión autorizada | Fuera del alcance mientras rijan las restricciones del expediente. Solo con ingeniería habilitada, autorización formal y seguridad independiente. |

### 5.3 Modelos

- **Cinética PRELIX/CIL:** tanques en serie con Michaelis–Menten para NaCN y O₂ y E∞ = 0,975 − 0,0012·(P80 − 75), tomados de PBO-500. Sus valores de calibración (PRE 62 %, CIL 96 %, 2,375 kg Au/d) son de prediseño de otro proyecto. En el gemelo PC se presentan como **hipótesis por contrastar**, con campañas comparables, replicación y resultados negativos reportados, como pide el marco doctoral.
- **Mineral (PC-E01–E03):** MODSIM y DPSIM. **Química, agua y energía:** DWSIM, PHREEQC, EPANET y OpenModelica (PBO-MODSIM / PBO-SIM).
- **Conciliación:** según los criterios de PC_BAL (masa seca y húmeda, Au/Ag, agua, carbón y energía por frontera), con acumulación y retornos, y sin sustituir valores no medidos.

## 6. Reutilización de los desarrollos existentes

| Componente | Origen | Acción en el gemelo PC |
|---|---|---|
| Esquema de ficha del activo (tag, uid, stage, zone, pos, rot, cond, model, kw, oem, func, var, imp) | PBO-500 | Pasa a ser el esquema de **InstalledAsset**, con `position = PC-E##-##` y `eq_uuid` |
| Taxonomía de condiciones (B-1, PKG, AMP, ALT, HIS, ESP, FC, C6) | PBO-500 | Se conserva como atributo de la unidad; FC y C6 quedan como capas no aditivas |
| Modos y modelo cinético | PBO-500 | Se reutilizan con las restricciones de §5.2 y §5.3 |
| Auditoría (choques, diagnósticos, huérfanos) | PBO-500 | Se amplía: posición PC sin unidad, unidad sin posición, vínculo por analogía sin confirmar |
| Pasarela TwinCAT (OPC UA TF6100 / ADS → WebSocket) | Ambos gemelos | Un solo conector de lectura en DMZ (ECO §11) |
| Mapa de variables PLC por equipo | Gemelo CIL | Se reasigna a las unidades `PC-E##-##-Unn` |
| **Diseño 3D de cada equipo** | PBO-500 (263 diseños) y gemelo CIL (129 diseños) | **Implementado en el gemelo R01.** La geometría se extrae de la escena de cada gemelo base por su TAG (`gemelo/fuente/extraccion/`), se simplifica conservando caras planas y colores, y se asigna a la unidad: primero PBO-500 y, si no hay, gemelo CIL. 292 de 297 unidades; las 5 restantes son variantes que ningún gemelo modela. |
| **Ubicación de equipos y sitio** | PBO-500 (plano de planta y cotas) y gemelo CIL (posiciones relativas) | **Implementado en el gemelo R02.** Posición de mundo de cada equipo extraída de la escena; capa «Sitio PBO-500» con terreno, plataformas, racks y tuberías. El orden por etapas PC se conserva como zonas, etiquetas y flujos sobre el plano real. Mientras D-01 esté abierta, el plano corresponde al caso B-1 del PBO-500 (4 PRE + 8 CIL). |
| Escena three.js por áreas y registro `begin`/`end` | Gemelo CIL | Las áreas 000–800 pasan a ser las etapas PC-E01…E12 |
| Geometrías paramétricas (tanque agitado, molino, ciclones, filtro prensa, bombas, fajas, muestreador, casetas, duchas) | Gemelo CIL | Sustituidas por los diseños extraídos (fila anterior); quedan solo como marcador de posiciones sin diseño; las posiciones de la escena dependen de D-01 |
| Líneas de proceso (14 fluidos, tabla DN, especificación y DTI) | Gemelo CIL | Se enlazan con PL-PC-E##-PFD y PL-PC-E##-PID |
| Estudios de detalle (tolva, chancadora 102, cono 104, criba 105) | Gemelo CIL | Plantillas de ficha FT-PC para PC-E01 y PC-E02 |
| Capa de alternativas y contraste | Ambos | Escenarios de D-01 y capa «sin posición» de D-09 |
| Simulación, telemetría simulada, eventos, recorridos, búsqueda y CSV | Gemelo CIL | Se reutilizan. La telemetría simulada lleva la marca «No es dato de campo». |
| Capa de infografías | Nuevo, desde INF-PC | Los 139 títulos INF-PC se enlazan por posición; las imágenes PNG son ilustrativas |

**No se reutiliza sin revisión:** el layout del PBO-500 se usa como plano de referencia, pero está sujeto a D-01 y al plano certificado; precios de 2021, valores «propuestos» o «PV», ni ninguna consigna, receta, presión o temperatura de los gemelos base. El expediente prohíbe fijarlas.

## 7. Lista de activos

Las 79 posiciones oficiales están en [PC_ACT_R00](expediente-PC/PC_ACT_R00.md). Las unidades del gemelo están en [PC_GD_UNIDADES_R04](PC_GD_UNIDADES_R04.md) y sus conexiones en [PC_INTERCONEXIONES_R00](PC_INTERCONEXIONES_R00.md).

| Etapa | Nombre | Posiciones PC | Unidades del gemelo |
|---|---|---|---|
| PC-E01 | Recepción y alimentación | 5 | 8 |
| PC-E02 | Trituración y cribado | 6 | 14 |
| PC-E03 | Molienda y clasificación | 6 | 14 |
| PC-E04 | Prelixiviación PRELIX | 5 (+1 propuesta) | 14 |
| PC-E05 | Lixiviación y adsorción CIL | 8 | 41 |
| PC-E06 | Separación y preparación de carbón cargado | 5 | 17 |
| PC-E07 | Elución Zadra a presión controlada | 8 | 20 |
| PC-E08 | Electroobtención | 6 | 9 |
| PC-E09 | Regeneración y retorno de carbón | 7 | 14 |
| PC-E10 | Acondicionamiento de relaves y recuperación de agua | 8 | 35 |
| PC-E11 | Servicios transversales | 10 | 91 |
| PC-E12 | Acondicionamiento final y despacho (interfaz opcional) | 5 | 35 |
| | **Total** | **79** (+3 propuestas) | **312** |

De las 312 unidades, 25 están en las posiciones propuestas por D-09, 9 se agregaron en A-40, 7 completan el lazo de 8 tanques CIL (R07) y 2 se corrigieron en la revisión de interconexiones (tolva PC-E01-02); el resto tiene vínculo directo. Las 79 posiciones tienen al menos una unidad y al menos una interconexión.

## 8. Plan de trabajo

| Fase | Contenido | Entregable | Criterio para pasar (pruebas ECO cuando aplican) |
|---|---|---|---|
| F0 · Gobernanza | Expediente PC en el repositorio, plan R01 y unidades | Este commit | Revisión del colaborador |
| F1 · Conciliación documental | Confirmar las 49 analogías; decidir D-09 con la gobernanza PC; cerrar D-01 como conjunto de escenarios | PC_GD_UNIDADES R01 | Sin unidades «sin posición» por resolver |
| F2 · Núcleo de datos | Importar las posiciones PC y las unidades al modelo ECO (staging) | Gemelo v0.1 | T-01 (conteos y códigos exactos), T-03 (R00 no se modifica) |
| F3 · Escena 3D por etapa | Reubicar las geometrías en E01–E12; capas de escenarios, alternativas y E12 opcional | Gemelo v0.2 | Auditoría sin huérfanos ni choques; las 79 posiciones visibles |
| F4 · Balances y LAB | BAL-PC (60) y LAB-PC (18) como fronteras y puntos de muestreo; cinética como hipótesis | Gemelo v0.3 (asesor) | T-07 (balance sintético y error de unidades detectado), T-08 (QA/QC retiene el resultado) |
| F5 · Datos OT y LIMS | Pasarela de solo lectura en DMZ | Gemelo v0.4 (sombra) | T-10 (no existe ruta de comando), T-02 (permisos) |
| F6 · Campañas comparativas | CIL directo frente a PRELIX con muestreo por dominios, replicación e incertidumbre | Evidencia para la tesis | Revisión independiente; resultados negativos incluidos |
| F7 · Supervisión | Solo si F6 lo justifica y la gobernanza PC lo autoriza | — | Ingeniería habilitada, análisis de riesgo, IEC 61511/62443 |

Estado de las actividades de cada fase: [PC_ACTIVIDADES_PENDIENTES_R01](PC_ACTIVIDADES_PENDIENTES_R01.md). F0 y F1 están cerradas; F2 a F5 están implementadas en el gemelo R05 hasta donde no hace falta la planta ni el marketplace desplegado; F6 depende de los ensayos A-30. Las fechas y responsables son ND. ECO no fija calendario «sin equipo, presupuesto y restricciones», y este plan sigue el mismo criterio.

## 9. Estructura del repositorio

```
tecnologia-prelix-cil/
  expediente-PC/                      Expediente PC R00 sin modificar (manda)
  ecosistema/ECO-PC-MASTER-001_R00.md Ecosistema de software (modelo de datos y API)
  ecosistema/ECO_PC_REGISTRO_DOCUMENTOS_R00.md  Inventario de las 58 piezas del ecosistema en Drive
  PLAN_MAESTRO_GEMELO_PC_R07.md       Este plan (vigente)
  PC_INTERCONEXIONES_R00.*            Lista de interconexiones entre equipos (vigente)
  PLAN_MAESTRO_GEMELO_PC_R06.md       Sustituido por R07; se conserva
  PC_ACTIVIDADES_PENDIENTES_R01.*     Cierre de las 32 actividades (vigente)
  cierre/                             Entregables del cierre
  PLAN_MAESTRO_GEMELO_PC_R05.md       Sustituido por R06; se conserva
  PC_ACTIVIDADES_PENDIENTES_R00.*     Sustituida por R01; se conserva
  PLAN_MAESTRO_GEMELO_PC_R04.md       Sustituido por R05; se conserva
  PLAN_MAESTRO_GEMELO_PC_R03.md       Sustituido por R04; se conserva
  PLAN_MAESTRO_GEMELO_PC_R02.md       Sustituido por R03; se conserva
  PLAN_MAESTRO_GEMELO_PC_R01.md       Sustituido por R02; se conserva
  PC_GD_UNIDADES_R04.md / .csv        Unidades del gemelo por posición PC, con EQ-UUID (vigente)
  PC_ACT_COBERTURA_GEMELOS_R04.*      Cobertura de las 79 posiciones (vigente)
  PC_GD_UNIDADES_R03.*, PC_ACT_COBERTURA_GEMELOS_R03.*   Sustituidos por R04; se conservan
  PC_GD_UNIDADES_R02.*, PC_ACT_COBERTURA_GEMELOS_R02.*   Sustituidos por R03; se conservan
  PC_GD_UNIDADES_R01.*, PC_ACT_COBERTURA_GEMELOS_R01.*   Sustituidos por R02; se conservan
  PC_GD_UNIDADES_R00.*, PC_ACT_COBERTURA_GEMELOS_R00.*   Sustituidos por R01; se conservan
  PLAN_MAESTRO_GEMELO_PCIL_R00.md     Sustituido por R01; se conserva
  03_ACTIVOS_PCIL_R00.md / .csv       Sustituido por PC_GD_UNIDADES_R00; se conserva
gemelo/                               Desde F2: código del gemelo; los datos se generan desde los registros
```

## 10. Riesgos

- Confundir posición con unidad (ECO lo advierte). Se mitiga separando PC-E##-## de los alias `-Unn` y del EQ-UUID.
- Que el gemelo se use como fuente de consignas, lo que contradice el expediente. Se mitiga con el modo asesor sin consignas y con la prueba T-10.
- Que la calibración de PBO-500 se presente como resultado del proyecto PC. Se mitiga marcándola como hipótesis y con las campañas de F6.
- Brechas de posiciones (D-09) y fichas OEM incompletas (G-05).
- Dos bases de código distintas. Se mitiga con un esquema único (ECO) y un solo conector.

## 11. Pendientes de validación

Ensayos comparativos CIL frente a PRELIX, mineralogía por dominios, fichas OEM, plano certificado, PFD aprobado (incluido el destino de las soluciones residuales), decisión D-09, permisos y tecnología de tratamiento de efluentes, aclaración del origen T10 y responsables RACI.

Fuentes documentales consultadas: Drive, carpeta «tecnología prelix+cil»: PC_MASTER_001_R00, PC_TECNOLOGIA_R00, PC_ACT_R00, PC_BAL_R00, PC_LAB_R00, PC_PL_R00, PC_INF_R00, ebook_PC-E01…E12, PRELIX_CIL_R00.zip, infografías INF-PC-MASTER-R00 e INF-PC-ACT-MASTER-R00-V02, y subcarpeta «software ecosistema marketplace» (ECO-PC-MASTER-001_R00). También: GEMELO_DIGITAL_3D_PBO500_R05.html; Gemelo digital 3D · Planta CIL 500 t/d; PBO-MODSIM-DM-001 R00 y PBO-SIM-DM-001 R00; plan R00 de este repositorio. Los desarrollos del gemelo son propuestas conceptuales, no resultados experimentales.
