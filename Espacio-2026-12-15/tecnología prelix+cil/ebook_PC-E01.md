# Ebook técnico — PC-E01: Recepción y alimentación

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Estabilizar y caracterizar el suministro. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: ROM. Salida: Mineral dosificado. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E01-01 | Patio ROM | T27-E01-01 | FT-PC-E01-01 |
| PC-E01-02 | tolva | T27-E01-02 | FT-PC-E01-02 |
| PC-E01-03 | alimentador | T27-E01-03 | FT-PC-E01-03 |
| PC-E01-04 | báscula | T27-E01-04 | FT-PC-E01-04 |
| PC-E01-05 | Muestreador de alimentación | Nuevo conceptual | FT-PC-E01-05 |

## Investigación y criterios de aceptación
Representatividad y variabilidad de ley. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
ROM: Au/Ag, humedad, granulometría. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E01-01 — Layout funcional de Recepción y alimentación
- INF-PC-E01-02 — Diagrama de interfaces de Recepción y alimentación
- INF-PC-E01-03 — Inventario de activos de Recepción y alimentación
- INF-PC-E01-04 — Control y seguridad de Recepción y alimentación
- INF-PC-E01-05 — Balance y puntos de muestreo de Recepción y alimentación
- INF-A-PC-E01-01 — Infografía técnica de Patio ROM
- INF-A-PC-E01-02 — Infografía técnica de tolva
- INF-A-PC-E01-03 — Infografía técnica de alimentador
- INF-A-PC-E01-04 — Infografía técnica de báscula
- INF-A-PC-E01-05 — Infografía técnica de Muestreador de alimentación

### PL
- PL-PC-E01-BFD — Diagrama de bloques: Recepción y alimentación
- PL-PC-E01-PFD — Flujo y corrientes: Recepción y alimentación
- PL-PC-E01-LAY — Arreglo general: Recepción y alimentación
- PL-PC-E01-PID — Tuberías e instrumentación, si aplica: Recepción y alimentación
- PL-PC-E01-MEC — Montaje mecánico: Recepción y alimentación
- PL-PC-E01-CIV — Implantación civil: Recepción y alimentación
- PL-PC-E01-ELE — Distribución eléctrica: Recepción y alimentación
- PL-PC-E01-ICA — Arquitectura de control: Recepción y alimentación
- PL-PC-E01-HSE — Seguridad y evacuación: Recepción y alimentación
- PL-PC-E01-01-GA — Patio ROM: arreglo general
- PL-PC-E01-01-INT — Patio ROM: interfaces y envolvente
- PL-PC-E01-02-GA — tolva: arreglo general
- PL-PC-E01-02-INT — tolva: interfaces y envolvente
- PL-PC-E01-03-GA — alimentador: arreglo general
- PL-PC-E01-03-INT — alimentador: interfaces y envolvente
- PL-PC-E01-04-GA — báscula: arreglo general
- PL-PC-E01-04-INT — báscula: interfaces y envolvente
- PL-PC-E01-05-GA — Muestreador de alimentación: arreglo general
- PL-PC-E01-05-INT — Muestreador de alimentación: interfaces y envolvente

### BAL
- BAL-PC-E01-01 — Masa seca y húmeda; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-02 — Inventario y flujo de Au/Ag; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-03 — Agua y recirculaciones; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-04 — Inventario y pérdidas de carbón (si aplica); frontera: ROM → Mineral dosificado.
- BAL-PC-E01-05 — Energía y disponibilidad (indicadores auxiliares); frontera: ROM → Mineral dosificado.

### LAB
- LAB-PC-E01-01 — ROM: Au/Ag, humedad, granulometría. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
