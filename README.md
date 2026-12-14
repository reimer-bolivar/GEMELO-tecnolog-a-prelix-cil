# GEMELO — Tecnología prelix / CIL

Repositorio de documentación técnica compartida.

## Contenido

### [`gemelo/`](gemelo/) — Gemelo digital PC · PRELIX + CIL (PC-GD-001 R07)

Gemelo 3D autónomo ([gemelo/index.html](gemelo/index.html)) con las 12 etapas, 79 posiciones, 312 unidades y 501 interconexiones, cada una con el diseño 3D real, la ubicación y las tuberías de los gemelos base, sobre el sitio del PBO-500 y sin espesador, escenarios D-01, auditoría y conexión OT de solo lectura. Se regenera desde los registros con `python3 gemelo/fuente/build.py`.

### [`tecnologia-prelix-cil/`](tecnologia-prelix-cil/) — Tecnología PRELIX + CIL (PC) y su gemelo digital

Expediente oficial PC-MASTER-001 R00 (12 etapas, 79 posiciones de activo) y plan maestro del gemelo digital. Los gemelos PBO-500 R05 y CIL 500 t/d se usan solo como base técnica.

| Archivo | Estado | Contenido |
|---|---|---|
| [expediente-PC/](tecnologia-prelix-cil/expediente-PC/PC_TECNOLOGIA_R00.md) | Vigente (manda) | Expediente PC R00 sin modificar: tecnología, maestro, ebooks E01–E12 y registros ACT, BAL, LAB, PL e INF |
| [ecosistema/ECO-PC-MASTER-001_R00](tecnologia-prelix-cil/ecosistema/ECO-PC-MASTER-001_R00.md) | Vigente | Ecosistema de software: modelo de datos, API, seguridad y pruebas |
| [PLAN_MAESTRO_GEMELO_PC_R07](tecnologia-prelix-cil/PLAN_MAESTRO_GEMELO_PC_R07.md) | **Vigente** | Plan maestro del gemelo: gobernanza, decisiones D-01 a D-10, arquitectura, reutilización y fases |
| [PC_ACTIVIDADES_PENDIENTES_R01](tecnologia-prelix-cil/PC_ACTIVIDADES_PENDIENTES_R01.md) · [CSV](tecnologia-prelix-cil/PC_ACTIVIDADES_PENDIENTES_R01.csv) | **Vigente** | Cierre de las 32 actividades: 19 cerradas y 13 con acción externa identificada |
| [`cierre/`](tecnologia-prelix-cil/cierre/) | **Vigente** | Decisiones D-01…D-11, RACI, revisión técnica, 82 fichas FT, RFI a Xinhai, PFD, lista de cargas, registro de líneas, protocolo de ensayos, procedimientos LAB/BAL, ecosistema y pruebas |
| [ECO_PC_REGISTRO_DOCUMENTOS_R00](tecnologia-prelix-cil/ecosistema/ECO_PC_REGISTRO_DOCUMENTOS_R00.md) | **Vigente** | Inventario de las 58 piezas del ecosistema en Drive y cobertura de pantallas |
| [PC_INTERCONEXIONES_R00](tecnologia-prelix-cil/PC_INTERCONEXIONES_R00.md) · [CSV](tecnologia-prelix-cil/PC_INTERCONEXIONES_R00.csv) | **Vigente** | 501 interconexiones entre equipos (medio, vía, corriente o línea, fuente) y hoja de entradas y salidas de cada equipo |
| [PC_GD_UNIDADES_R04](tecnologia-prelix-cil/PC_GD_UNIDADES_R04.md) · [CSV](tecnologia-prelix-cil/PC_GD_UNIDADES_R04.csv) | **Vigente** | 312 unidades con EQ-UUID; las 79 posiciones PC tienen unidad |
| [PC_ACT_COBERTURA_GEMELOS_R04](tecnologia-prelix-cil/PC_ACT_COBERTURA_GEMELOS_R04.md) · [CSV](tecnologia-prelix-cil/PC_ACT_COBERTURA_GEMELOS_R04.csv) | **Vigente** | Las 79 posiciones PC y en qué gemelo existente ya están desarrolladas |
| PLAN_MAESTRO_GEMELO_PC_R01 a R06 · PC_GD_UNIDADES_R00 a R03 · PC_ACT_COBERTURA_GEMELOS_R00 a R03 · PC_ACTIVIDADES_PENDIENTES_R00 · cierre/PC_DECISIONES_R01 · cierre/INF-PL-PC-TUB_R00 · cierre/PC_REVISION_TECNICA_R00 | Sustituidos | Se conservan sin cambios |
| [PLAN_MAESTRO_GEMELO_PCIL_R00](tecnologia-prelix-cil/PLAN_MAESTRO_GEMELO_PCIL_R00.md) | Sustituido por R01 | Se conserva sin cambios |
| [03_ACTIVOS_PCIL_R00](tecnologia-prelix-cil/03_ACTIVOS_PCIL_R00.md) · [CSV](tecnologia-prelix-cil/03_ACTIVOS_PCIL_R00.csv) | Sustituido por PC_GD_UNIDADES_R00 | Se conserva sin cambios |

Las infografías PNG del expediente se quedan en Google Drive (carpeta «tecnología prelix+cil»). Son ilustrativas y no prevalecen sobre el texto.

### [`tecnologia-patio/`](tecnologia-patio/) — T22 Lixiviación moderna en patio (R00)

Expediente conceptual de la tecnología de lixiviación en patio. **Revisión R00 · 10-12-2026 · Prediseño conceptual, no apto para construcción.**

Punto de entrada: [Documento maestro](tecnologia-patio/DOCUMENTO_MAESTRO_PATIO_R00.md)

**Capítulos del ebook**

| Código | Capítulo |
|---|---|
| [T22-E01](tecnologia-patio/EBOOK_T22-E01_R00.md) | Recepción y alimentación |
| [T22-E02](tecnologia-patio/EBOOK_T22-E02_R00.md) | Trituración y cribado |
| [T22-E03](tecnologia-patio/EBOOK_T22-E03_R00.md) | Lixiviación moderna en patio |
| [T22-E04](tecnologia-patio/EBOOK_T22-E04_R00.md) | Gestión de soluciones |
| [T22-E05](tecnologia-patio/EBOOK_T22-E05_R00.md) | Relaves y agua |
| [T22-E06](tecnologia-patio/EBOOK_T22-E06_R00.md) | Servicios transversales |

**Registros maestros**

| Archivo | Contenido |
|---|---|
| [01_INFOGRAFIAS_R00](tecnologia-patio/01_INFOGRAFIAS_R00.md) | 48 títulos de infografías (INF) |
| [02_PLANOS_R00](tecnologia-patio/02_PLANOS_R00.md) | 112 registros de planos conceptuales (INF-PL) |
| [03_ACTIVOS_R00](tecnologia-patio/03_ACTIVOS_R00.md) | 29 activos físicos con TAG y ficha (FT) |
| [04_BALANCES_R00](tecnologia-patio/04_BALANCES_R00.md) | Balances de masa, Au, agua y energía (BAL) |
| [05_MUESTREO_LAB_R00](tecnologia-patio/05_MUESTREO_LAB_R00.md) | Puntos de muestreo, ensayos y QA/QC (SMP) |

## Control de revisiones

- **R00**: conceptual (estado actual).
- **R01**: tras revisión documental.
- **R02**: tras pruebas y conciliación.

Conservar los códigos TAG T22, FT, INF e INF-PL. ND = no determinado.

Origen: `tecnologia_Patio_R00.zip` (Google Drive, 11-12-2026).
