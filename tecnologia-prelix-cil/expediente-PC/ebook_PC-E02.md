# Ebook técnico — PC-E02: Trituración y cribado

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Reducir tamaño y controlar el producto. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Mineral dosificado. Salida: Mineral triturado; retorno de sobretamaño. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E02-01 | Trituradora primaria | T27-E02-01 | FT-PC-E02-01 |
| PC-E02-02 | trituradora secundaria | T27-E02-02 | FT-PC-E02-02 |
| PC-E02-03 | criba | T27-E02-03 | FT-PC-E02-03 |
| PC-E02-04 | transportador | T27-E02-04 | FT-PC-E02-04 |
| PC-E02-05 | detector de metales | T27-E02-05 | FT-PC-E02-05 |
| PC-E02-06 | Colector de polvo | Nuevo conceptual | FT-PC-E02-06 |

## Investigación y criterios de aceptación
Distribución granulométrica y desgaste. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Producto y retorno: granulometría, Au. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E02-01 — Layout funcional de Trituración y cribado
- INF-PC-E02-02 — Diagrama de interfaces de Trituración y cribado
- INF-PC-E02-03 — Inventario de activos de Trituración y cribado
- INF-PC-E02-04 — Control y seguridad de Trituración y cribado
- INF-PC-E02-05 — Balance y puntos de muestreo de Trituración y cribado
- INF-A-PC-E02-01 — Infografía técnica de Trituradora primaria
- INF-A-PC-E02-02 — Infografía técnica de trituradora secundaria
- INF-A-PC-E02-03 — Infografía técnica de criba
- INF-A-PC-E02-04 — Infografía técnica de transportador
- INF-A-PC-E02-05 — Infografía técnica de detector de metales
- INF-A-PC-E02-06 — Infografía técnica de Colector de polvo

### PL
- PL-PC-E02-BFD — Diagrama de bloques: Trituración y cribado
- PL-PC-E02-PFD — Flujo y corrientes: Trituración y cribado
- PL-PC-E02-LAY — Arreglo general: Trituración y cribado
- PL-PC-E02-PID — Tuberías e instrumentación, si aplica: Trituración y cribado
- PL-PC-E02-MEC — Montaje mecánico: Trituración y cribado
- PL-PC-E02-CIV — Implantación civil: Trituración y cribado
- PL-PC-E02-ELE — Distribución eléctrica: Trituración y cribado
- PL-PC-E02-ICA — Arquitectura de control: Trituración y cribado
- PL-PC-E02-HSE — Seguridad y evacuación: Trituración y cribado
- PL-PC-E02-01-GA — Trituradora primaria: arreglo general
- PL-PC-E02-01-INT — Trituradora primaria: interfaces y envolvente
- PL-PC-E02-02-GA — trituradora secundaria: arreglo general
- PL-PC-E02-02-INT — trituradora secundaria: interfaces y envolvente
- PL-PC-E02-03-GA — criba: arreglo general
- PL-PC-E02-03-INT — criba: interfaces y envolvente
- PL-PC-E02-04-GA — transportador: arreglo general
- PL-PC-E02-04-INT — transportador: interfaces y envolvente
- PL-PC-E02-05-GA — detector de metales: arreglo general
- PL-PC-E02-05-INT — detector de metales: interfaces y envolvente
- PL-PC-E02-06-GA — Colector de polvo: arreglo general
- PL-PC-E02-06-INT — Colector de polvo: interfaces y envolvente

### BAL
- BAL-PC-E02-01 — Masa seca y húmeda; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-02 — Inventario y flujo de Au/Ag; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-03 — Agua y recirculaciones; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.

### LAB
- LAB-PC-E02-01 — Producto y retorno: granulometría, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
