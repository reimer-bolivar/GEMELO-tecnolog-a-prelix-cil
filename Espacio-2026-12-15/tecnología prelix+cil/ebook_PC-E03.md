# Ebook técnico — PC-E03: Molienda y clasificación

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Liberar oro y clasificar pulpa. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Mineral triturado; agua. Salida: Pulpa clasificada; retorno interno. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E03-01 | Molino | T27-E03-01 | FT-PC-E03-01 |
| PC-E03-02 | hidrociclones | T27-E03-02 | FT-PC-E03-02 |
| PC-E03-03 | bomba de pulpa | T27-E03-03 | FT-PC-E03-03 |
| PC-E03-04 | sumidero | T27-E03-04 | FT-PC-E03-04 |
| PC-E03-05 | instrumentación de densidad | T27-E03-05 | FT-PC-E03-05 |
| PC-E03-06 | Muestreador de rebose | Nuevo conceptual | FT-PC-E03-06 |

## Investigación y criterios de aceptación
Liberación, energía y distribución de tamaños. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Rebose y descarga: granulometría, densidad, Au. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E03-01 — Layout funcional de Molienda y clasificación
- INF-PC-E03-02 — Diagrama de interfaces de Molienda y clasificación
- INF-PC-E03-03 — Inventario de activos de Molienda y clasificación
- INF-PC-E03-04 — Control y seguridad de Molienda y clasificación
- INF-PC-E03-05 — Balance y puntos de muestreo de Molienda y clasificación
- INF-A-PC-E03-01 — Infografía técnica de Molino
- INF-A-PC-E03-02 — Infografía técnica de hidrociclones
- INF-A-PC-E03-03 — Infografía técnica de bomba de pulpa
- INF-A-PC-E03-04 — Infografía técnica de sumidero
- INF-A-PC-E03-05 — Infografía técnica de instrumentación de densidad
- INF-A-PC-E03-06 — Infografía técnica de Muestreador de rebose

### PL
- PL-PC-E03-BFD — Diagrama de bloques: Molienda y clasificación
- PL-PC-E03-PFD — Flujo y corrientes: Molienda y clasificación
- PL-PC-E03-LAY — Arreglo general: Molienda y clasificación
- PL-PC-E03-PID — Tuberías e instrumentación, si aplica: Molienda y clasificación
- PL-PC-E03-MEC — Montaje mecánico: Molienda y clasificación
- PL-PC-E03-CIV — Implantación civil: Molienda y clasificación
- PL-PC-E03-ELE — Distribución eléctrica: Molienda y clasificación
- PL-PC-E03-ICA — Arquitectura de control: Molienda y clasificación
- PL-PC-E03-HSE — Seguridad y evacuación: Molienda y clasificación
- PL-PC-E03-01-GA — Molino: arreglo general
- PL-PC-E03-01-INT — Molino: interfaces y envolvente
- PL-PC-E03-02-GA — hidrociclones: arreglo general
- PL-PC-E03-02-INT — hidrociclones: interfaces y envolvente
- PL-PC-E03-03-GA — bomba de pulpa: arreglo general
- PL-PC-E03-03-INT — bomba de pulpa: interfaces y envolvente
- PL-PC-E03-04-GA — sumidero: arreglo general
- PL-PC-E03-04-INT — sumidero: interfaces y envolvente
- PL-PC-E03-05-GA — instrumentación de densidad: arreglo general
- PL-PC-E03-05-INT — instrumentación de densidad: interfaces y envolvente
- PL-PC-E03-06-GA — Muestreador de rebose: arreglo general
- PL-PC-E03-06-INT — Muestreador de rebose: interfaces y envolvente

### BAL
- BAL-PC-E03-01 — Masa seca y húmeda; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-02 — Inventario y flujo de Au/Ag; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-03 — Agua y recirculaciones; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.

### LAB
- LAB-PC-E03-01 — Rebose y descarga: granulometría, densidad, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.
