# Ebook técnico — PC-E07: Elución Zadra a presión controlada

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Desorber oro del carbón en circuito industrial cerrado. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Carbón preparado; servicios. Salida: Eluato aurífero; carbón descargado. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E07-01 | Módulo de elución | T18-E01-01 | FT-PC-E07-01 |
| PC-E07-02 | columnas | T18-E01-02 | FT-PC-E07-02 |
| PC-E07-03 | intercambiador | T18-E01-03 | FT-PC-E07-03 |
| PC-E07-04 | instrumentación | T18-E01-04 | FT-PC-E07-04 |
| PC-E07-05 | Sistema de protección de presión | Nuevo conceptual | FT-PC-E07-05 |
| PC-E07-06 | sistema de control independiente | Nuevo conceptual | FT-PC-E07-06 |
| PC-E07-07 | recipiente de solución | Nuevo conceptual | FT-PC-E07-07 |
| PC-E07-08 | contención | Nuevo conceptual | FT-PC-E07-08 |

## Investigación y criterios de aceptación
Revisión especializada de integridad mecánica, protección y desempeño por lote. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Carbón antes/después y eluato: Au/Ag; registros de lote. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E07-01 — Layout funcional de Elución Zadra a presión controlada
- INF-PC-E07-02 — Diagrama de interfaces de Elución Zadra a presión controlada
- INF-PC-E07-03 — Inventario de activos de Elución Zadra a presión controlada
- INF-PC-E07-04 — Control y seguridad de Elución Zadra a presión controlada
- INF-PC-E07-05 — Balance y puntos de muestreo de Elución Zadra a presión controlada
- INF-A-PC-E07-01 — Infografía técnica de Módulo de elución
- INF-A-PC-E07-02 — Infografía técnica de columnas
- INF-A-PC-E07-03 — Infografía técnica de intercambiador
- INF-A-PC-E07-04 — Infografía técnica de instrumentación
- INF-A-PC-E07-05 — Infografía técnica de Sistema de protección de presión
- INF-A-PC-E07-06 — Infografía técnica de sistema de control independiente
- INF-A-PC-E07-07 — Infografía técnica de recipiente de solución
- INF-A-PC-E07-08 — Infografía técnica de contención

### PL
- PL-PC-E07-BFD — Diagrama de bloques: Elución Zadra a presión controlada
- PL-PC-E07-PFD — Flujo y corrientes: Elución Zadra a presión controlada
- PL-PC-E07-LAY — Arreglo general: Elución Zadra a presión controlada
- PL-PC-E07-PID — Tuberías e instrumentación, si aplica: Elución Zadra a presión controlada
- PL-PC-E07-MEC — Montaje mecánico: Elución Zadra a presión controlada
- PL-PC-E07-CIV — Implantación civil: Elución Zadra a presión controlada
- PL-PC-E07-ELE — Distribución eléctrica: Elución Zadra a presión controlada
- PL-PC-E07-ICA — Arquitectura de control: Elución Zadra a presión controlada
- PL-PC-E07-HSE — Seguridad y evacuación: Elución Zadra a presión controlada
- PL-PC-E07-01-GA — Módulo de elución: arreglo general
- PL-PC-E07-01-INT — Módulo de elución: interfaces y envolvente
- PL-PC-E07-02-GA — columnas: arreglo general
- PL-PC-E07-02-INT — columnas: interfaces y envolvente
- PL-PC-E07-03-GA — intercambiador: arreglo general
- PL-PC-E07-03-INT — intercambiador: interfaces y envolvente
- PL-PC-E07-04-GA — instrumentación: arreglo general
- PL-PC-E07-04-INT — instrumentación: interfaces y envolvente
- PL-PC-E07-05-GA — Sistema de protección de presión: arreglo general
- PL-PC-E07-05-INT — Sistema de protección de presión: interfaces y envolvente
- PL-PC-E07-06-GA — sistema de control independiente: arreglo general
- PL-PC-E07-06-INT — sistema de control independiente: interfaces y envolvente
- PL-PC-E07-07-GA — recipiente de solución: arreglo general
- PL-PC-E07-07-INT — recipiente de solución: interfaces y envolvente
- PL-PC-E07-08-GA — contención: arreglo general
- PL-PC-E07-08-INT — contención: interfaces y envolvente

### BAL
- BAL-PC-E07-01 — Masa seca y húmeda; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-02 — Inventario y flujo de Au/Ag; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-03 — Agua y recirculaciones; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.

### LAB
- LAB-PC-E07-01 — Carbón antes/después y eluato: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E07-02 — registros de lote. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
