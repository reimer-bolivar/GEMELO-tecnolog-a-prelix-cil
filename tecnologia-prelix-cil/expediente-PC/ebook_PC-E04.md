# Ebook técnico — PC-E04: Prelixiviación PRELIX

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Evaluar extracción previa sin carbón y compatibilidad con CIL. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Pulpa clasificada. Salida: Pulpa acondicionada hacia CIL. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E04-01 | Reactores de acondicionamiento | T27-E04-01 | FT-PC-E04-01 |
| PC-E04-02 | instrumentación | T27-E04-02 | FT-PC-E04-02 |
| PC-E04-03 | contención | T27-E04-03 | FT-PC-E04-03 |
| PC-E04-04 | Sistema de monitoreo ambiental | Nuevo conceptual | FT-PC-E04-04 |
| PC-E04-05 | muestreador de pulpa | Nuevo conceptual | FT-PC-E04-05 |

## Investigación y criterios de aceptación
Ensayos comparativos con y sin PRELIX; confirmar mineralogía. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Entrada y salida: Au sólido y disuelto; indicadores químicos en laboratorio. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E04-01 — Layout funcional de Prelixiviación PRELIX
- INF-PC-E04-02 — Diagrama de interfaces de Prelixiviación PRELIX
- INF-PC-E04-03 — Inventario de activos de Prelixiviación PRELIX
- INF-PC-E04-04 — Control y seguridad de Prelixiviación PRELIX
- INF-PC-E04-05 — Balance y puntos de muestreo de Prelixiviación PRELIX
- INF-A-PC-E04-01 — Infografía técnica de Reactores de acondicionamiento
- INF-A-PC-E04-02 — Infografía técnica de instrumentación
- INF-A-PC-E04-03 — Infografía técnica de contención
- INF-A-PC-E04-04 — Infografía técnica de Sistema de monitoreo ambiental
- INF-A-PC-E04-05 — Infografía técnica de muestreador de pulpa

### PL
- PL-PC-E04-BFD — Diagrama de bloques: Prelixiviación PRELIX
- PL-PC-E04-PFD — Flujo y corrientes: Prelixiviación PRELIX
- PL-PC-E04-LAY — Arreglo general: Prelixiviación PRELIX
- PL-PC-E04-PID — Tuberías e instrumentación, si aplica: Prelixiviación PRELIX
- PL-PC-E04-MEC — Montaje mecánico: Prelixiviación PRELIX
- PL-PC-E04-CIV — Implantación civil: Prelixiviación PRELIX
- PL-PC-E04-ELE — Distribución eléctrica: Prelixiviación PRELIX
- PL-PC-E04-ICA — Arquitectura de control: Prelixiviación PRELIX
- PL-PC-E04-HSE — Seguridad y evacuación: Prelixiviación PRELIX
- PL-PC-E04-01-GA — Reactores de acondicionamiento: arreglo general
- PL-PC-E04-01-INT — Reactores de acondicionamiento: interfaces y envolvente
- PL-PC-E04-02-GA — instrumentación: arreglo general
- PL-PC-E04-02-INT — instrumentación: interfaces y envolvente
- PL-PC-E04-03-GA — contención: arreglo general
- PL-PC-E04-03-INT — contención: interfaces y envolvente
- PL-PC-E04-04-GA — Sistema de monitoreo ambiental: arreglo general
- PL-PC-E04-04-INT — Sistema de monitoreo ambiental: interfaces y envolvente
- PL-PC-E04-05-GA — muestreador de pulpa: arreglo general
- PL-PC-E04-05-INT — muestreador de pulpa: interfaces y envolvente

### BAL
- BAL-PC-E04-01 — Masa seca y húmeda; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-02 — Inventario y flujo de Au/Ag; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-03 — Agua y recirculaciones; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.

### LAB
- LAB-PC-E04-01 — Entrada y salida: Au sólido y disuelto. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E04-02 — indicadores químicos en laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
