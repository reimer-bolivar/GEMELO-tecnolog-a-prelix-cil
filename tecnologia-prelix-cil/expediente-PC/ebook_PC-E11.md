# Ebook técnico — PC-E11: Servicios transversales

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Asegurar disponibilidad, seguridad y trazabilidad. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Energía, agua, insumos, personal. Salida: Servicios a todas las etapas; datos. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E11-01 | Subestación | T27-E07-01 | FT-PC-E11-01 |
| PC-E11-02 | MCC | T27-E07-02 | FT-PC-E11-02 |
| PC-E11-03 | PLC/SCADA | T27-E07-03 | FT-PC-E11-03 |
| PC-E11-04 | laboratorio | T27-E07-04 | FT-PC-E11-04 |
| PC-E11-05 | taller | T27-E07-05 | FT-PC-E11-05 |
| PC-E11-06 | sistemas de emergencia | T27-E07-06 | FT-PC-E11-06 |
| PC-E11-07 | Red de agua industrial | Nuevo conceptual | FT-PC-E11-07 |
| PC-E11-08 | ventilación | Nuevo conceptual | FT-PC-E11-08 |
| PC-E11-09 | gestión de reactivos segregada | Nuevo conceptual | FT-PC-E11-09 |
| PC-E11-10 | sistema de comunicaciones | Nuevo conceptual | FT-PC-E11-10 |

## Investigación y criterios de aceptación
Disponibilidad, calibración, gestión de riesgos y permisos. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Agua de servicio; controles ambientales y blancos de laboratorio. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E11-01 — Layout funcional de Servicios transversales
- INF-PC-E11-02 — Diagrama de interfaces de Servicios transversales
- INF-PC-E11-03 — Inventario de activos de Servicios transversales
- INF-PC-E11-04 — Control y seguridad de Servicios transversales
- INF-PC-E11-05 — Balance y puntos de muestreo de Servicios transversales
- INF-A-PC-E11-01 — Infografía técnica de Subestación
- INF-A-PC-E11-02 — Infografía técnica de MCC
- INF-A-PC-E11-03 — Infografía técnica de PLC/SCADA
- INF-A-PC-E11-04 — Infografía técnica de laboratorio
- INF-A-PC-E11-05 — Infografía técnica de taller
- INF-A-PC-E11-06 — Infografía técnica de sistemas de emergencia
- INF-A-PC-E11-07 — Infografía técnica de Red de agua industrial
- INF-A-PC-E11-08 — Infografía técnica de ventilación
- INF-A-PC-E11-09 — Infografía técnica de gestión de reactivos segregada
- INF-A-PC-E11-10 — Infografía técnica de sistema de comunicaciones

### PL
- PL-PC-E11-BFD — Diagrama de bloques: Servicios transversales
- PL-PC-E11-PFD — Flujo y corrientes: Servicios transversales
- PL-PC-E11-LAY — Arreglo general: Servicios transversales
- PL-PC-E11-PID — Tuberías e instrumentación, si aplica: Servicios transversales
- PL-PC-E11-MEC — Montaje mecánico: Servicios transversales
- PL-PC-E11-CIV — Implantación civil: Servicios transversales
- PL-PC-E11-ELE — Distribución eléctrica: Servicios transversales
- PL-PC-E11-ICA — Arquitectura de control: Servicios transversales
- PL-PC-E11-HSE — Seguridad y evacuación: Servicios transversales
- PL-PC-E11-01-GA — Subestación: arreglo general
- PL-PC-E11-01-INT — Subestación: interfaces y envolvente
- PL-PC-E11-02-GA — MCC: arreglo general
- PL-PC-E11-02-INT — MCC: interfaces y envolvente
- PL-PC-E11-03-GA — PLC/SCADA: arreglo general
- PL-PC-E11-03-INT — PLC/SCADA: interfaces y envolvente
- PL-PC-E11-04-GA — laboratorio: arreglo general
- PL-PC-E11-04-INT — laboratorio: interfaces y envolvente
- PL-PC-E11-05-GA — taller: arreglo general
- PL-PC-E11-05-INT — taller: interfaces y envolvente
- PL-PC-E11-06-GA — sistemas de emergencia: arreglo general
- PL-PC-E11-06-INT — sistemas de emergencia: interfaces y envolvente
- PL-PC-E11-07-GA — Red de agua industrial: arreglo general
- PL-PC-E11-07-INT — Red de agua industrial: interfaces y envolvente
- PL-PC-E11-08-GA — ventilación: arreglo general
- PL-PC-E11-08-INT — ventilación: interfaces y envolvente
- PL-PC-E11-09-GA — gestión de reactivos segregada: arreglo general
- PL-PC-E11-09-INT — gestión de reactivos segregada: interfaces y envolvente
- PL-PC-E11-10-GA — sistema de comunicaciones: arreglo general
- PL-PC-E11-10-INT — sistema de comunicaciones: interfaces y envolvente

### BAL
- BAL-PC-E11-01 — Masa seca y húmeda; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-02 — Inventario y flujo de Au/Ag; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-03 — Agua y recirculaciones; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-04 — Inventario y pérdidas de carbón (si aplica); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.

### LAB
- LAB-PC-E11-01 — Agua de servicio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E11-02 — controles ambientales y blancos de laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
