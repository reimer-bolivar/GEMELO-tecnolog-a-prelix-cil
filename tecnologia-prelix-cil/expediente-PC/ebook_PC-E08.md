# Ebook técnico — PC-E08: Electroobtención

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Recuperar metal del eluato por vía electroquímica. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Eluato aurífero. Salida: Producto metálico húmedo; solución residual. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E08-01 | Celdas | T18-E02-01 | FT-PC-E08-01 |
| PC-E08-02 | rectificador | T18-E02-02 | FT-PC-E08-02 |
| PC-E08-03 | tanque | T18-E02-03 | FT-PC-E08-03 |
| PC-E08-04 | ventilación | T18-E02-04 | FT-PC-E08-04 |
| PC-E08-05 | filtros | T18-E02-05 | FT-PC-E08-05 |
| PC-E08-06 | Sistema de recolección de producto | Nuevo conceptual | FT-PC-E08-06 |

## Investigación y criterios de aceptación
Balance de metales, integridad eléctrica y ventilación. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Solución entrada/salida y producto: Au/Ag; impurezas. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E08-01 — Layout funcional de Electroobtención
- INF-PC-E08-02 — Diagrama de interfaces de Electroobtención
- INF-PC-E08-03 — Inventario de activos de Electroobtención
- INF-PC-E08-04 — Control y seguridad de Electroobtención
- INF-PC-E08-05 — Balance y puntos de muestreo de Electroobtención
- INF-A-PC-E08-01 — Infografía técnica de Celdas
- INF-A-PC-E08-02 — Infografía técnica de rectificador
- INF-A-PC-E08-03 — Infografía técnica de tanque
- INF-A-PC-E08-04 — Infografía técnica de ventilación
- INF-A-PC-E08-05 — Infografía técnica de filtros
- INF-A-PC-E08-06 — Infografía técnica de Sistema de recolección de producto

### PL
- PL-PC-E08-BFD — Diagrama de bloques: Electroobtención
- PL-PC-E08-PFD — Flujo y corrientes: Electroobtención
- PL-PC-E08-LAY — Arreglo general: Electroobtención
- PL-PC-E08-PID — Tuberías e instrumentación, si aplica: Electroobtención
- PL-PC-E08-MEC — Montaje mecánico: Electroobtención
- PL-PC-E08-CIV — Implantación civil: Electroobtención
- PL-PC-E08-ELE — Distribución eléctrica: Electroobtención
- PL-PC-E08-ICA — Arquitectura de control: Electroobtención
- PL-PC-E08-HSE — Seguridad y evacuación: Electroobtención
- PL-PC-E08-01-GA — Celdas: arreglo general
- PL-PC-E08-01-INT — Celdas: interfaces y envolvente
- PL-PC-E08-02-GA — rectificador: arreglo general
- PL-PC-E08-02-INT — rectificador: interfaces y envolvente
- PL-PC-E08-03-GA — tanque: arreglo general
- PL-PC-E08-03-INT — tanque: interfaces y envolvente
- PL-PC-E08-04-GA — ventilación: arreglo general
- PL-PC-E08-04-INT — ventilación: interfaces y envolvente
- PL-PC-E08-05-GA — filtros: arreglo general
- PL-PC-E08-05-INT — filtros: interfaces y envolvente
- PL-PC-E08-06-GA — Sistema de recolección de producto: arreglo general
- PL-PC-E08-06-INT — Sistema de recolección de producto: interfaces y envolvente

### BAL
- BAL-PC-E08-01 — Masa seca y húmeda; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-02 — Inventario y flujo de Au/Ag; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-03 — Agua y recirculaciones; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-04 — Inventario y pérdidas de carbón (si aplica); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.

### LAB
- LAB-PC-E08-01 — Solución entrada/salida y producto: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E08-02 — impurezas. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
