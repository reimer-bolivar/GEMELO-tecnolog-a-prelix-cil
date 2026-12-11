# Proyecto doctoral PRELIX + CIL + elución Zadra a presión controlada + electroobtención + regeneración de carbón + servicios + relaves
**PC-MASTER-001 | R00 | 10-12-2026 | Prediseño académico**

Base heredada: catálogo T27, T10 y T18, inventario R01 y fichas R02. Se adopta 500 t/d como referencia del proyecto anterior, no como capacidad validada. PRELIX significa prelixiviación previa al CIL; no se presupone espesador de cabeza. Zadra a presión controlada es la variante de elución, no una operación posterior independiente. La sala de oro se conserva como interfaz opcional. Los servicios y el retorno de carbón son ramales, no etapas en serie. No se establecen consignas, recetas químicas, secuencias de maniobra ni especificaciones de presión o temperatura: requieren ingeniería habilitada y documentación OEM.

## Marco doctoral
Pregunta: ¿qué contribución incremental aporta PRELIX frente a CIL directo en recuperación, costo y desempeño ambiental, considerando la recuperación final y los recirculados? Hipótesis: la ventaja depende de mineralogía, cinética y pérdidas en el circuito completo; debe contrastarse, no asumirse. Diseño: muestreo por dominios, campañas comparables en laboratorio habilitado, replicación, balance reconciliado con incertidumbre, evaluación multicriterio y sensibilidad económica. Variables: ley, mineralogía, liberación, recuperación, consumo específico, agua, energía, pérdidas de carbón y disponibilidad. Reportar intervalos de incertidumbre y resultados negativos. No existen resultados experimentales en este documento.

## Arquitectura funcional
ROM → trituración → molienda → PRELIX → CIL. Desde CIL: carbón cargado → preparación → elución Zadra → eluato → electroobtención → producto; carbón descargado → regeneración → CIL. Pulpa residual → tratamiento de relaves y agua; retorno de agua según calidad y permisos. Servicios a todas las áreas. El destino de soluciones residuales requiere PFD aprobado.

## Gobernanza
PC-E## identifica etapa; PC-E##-## identifica activo; FT- precede el TAG; INF-PC, PL-PC, BAL-PC y LAB-PC identifican registros. Los códigos PC son nuevos y no sustituyen los TAG históricos; conservar correspondencia. Estado inicial: propuesto; después revisar aplicabilidad, fuente, responsable, revisión y aprobación. No duplicar activos compartidos al presupuestar. Cada registro es una posición documental, no una cantidad instalada. Los capítulos electrónicos se entregan en Markdown, no EPUB.

## Índice de capítulos
- [PC-E01 — Recepción y alimentación](ebook_PC-E01.md) — 5 activos
- [PC-E02 — Trituración y cribado](ebook_PC-E02.md) — 6 activos
- [PC-E03 — Molienda y clasificación](ebook_PC-E03.md) — 6 activos
- [PC-E04 — Prelixiviación PRELIX](ebook_PC-E04.md) — 5 activos
- [PC-E05 — Lixiviación y adsorción CIL](ebook_PC-E05.md) — 8 activos
- [PC-E06 — Separación y preparación de carbón cargado](ebook_PC-E06.md) — 5 activos
- [PC-E07 — Elución Zadra a presión controlada](ebook_PC-E07.md) — 8 activos
- [PC-E08 — Electroobtención](ebook_PC-E08.md) — 6 activos
- [PC-E09 — Regeneración y retorno de carbón](ebook_PC-E09.md) — 7 activos
- [PC-E10 — Acondicionamiento de relaves y recuperación de agua](ebook_PC-E10.md) — 8 activos
- [PC-E11 — Servicios transversales](ebook_PC-E11.md) — 10 activos
- [PC-E12 — Acondicionamiento final y despacho (interfaz opcional)](ebook_PC-E12.md) — 5 activos

## Registros maestros
- [INF](PC_INF_R00.md): 139 registros
- [PL](PC_PL_R00.md): 266 registros
- [ACT](PC_ACT_R00.md): 79 registros
- [BAL](PC_BAL_R00.md): 60 registros
- [LAB](PC_LAB_R00.md): 18 registros

## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

# Capítulos técnicos integrados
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

---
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

---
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

---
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

---
# Ebook técnico — PC-E05: Lixiviación y adsorción CIL

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Transferir oro de mineral a solución y carbón. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Pulpa PRELIX; carbón activo. Salida: Carbón cargado; pulpa residual. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E05-01 | Reactores CIL | T27-E05-01 | FT-PC-E05-01 |
| PC-E05-02 | agitadores | T27-E05-02 | FT-PC-E05-02 |
| PC-E05-03 | cribas interetapa | T27-E05-03 | FT-PC-E05-03 |
| PC-E05-04 | bombas | T27-E05-04 | FT-PC-E05-04 |
| PC-E05-05 | instrumentación | T27-E05-05 | FT-PC-E05-05 |
| PC-E05-06 | Criba de seguridad de carbón | Nuevo conceptual | FT-PC-E05-06 |
| PC-E05-07 | sistema de transferencia de carbón | Nuevo conceptual | FT-PC-E05-07 |
| PC-E05-08 | muestreador de pulpa | Nuevo conceptual | FT-PC-E05-08 |

## Investigación y criterios de aceptación
Cinética, pérdidas de Au y carbón, inventario. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Pulpa por reactor, carbón cargado y colas: Au, Ag, actividad de carbón. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E05-01 — Layout funcional de Lixiviación y adsorción CIL
- INF-PC-E05-02 — Diagrama de interfaces de Lixiviación y adsorción CIL
- INF-PC-E05-03 — Inventario de activos de Lixiviación y adsorción CIL
- INF-PC-E05-04 — Control y seguridad de Lixiviación y adsorción CIL
- INF-PC-E05-05 — Balance y puntos de muestreo de Lixiviación y adsorción CIL
- INF-A-PC-E05-01 — Infografía técnica de Reactores CIL
- INF-A-PC-E05-02 — Infografía técnica de agitadores
- INF-A-PC-E05-03 — Infografía técnica de cribas interetapa
- INF-A-PC-E05-04 — Infografía técnica de bombas
- INF-A-PC-E05-05 — Infografía técnica de instrumentación
- INF-A-PC-E05-06 — Infografía técnica de Criba de seguridad de carbón
- INF-A-PC-E05-07 — Infografía técnica de sistema de transferencia de carbón
- INF-A-PC-E05-08 — Infografía técnica de muestreador de pulpa

### PL
- PL-PC-E05-BFD — Diagrama de bloques: Lixiviación y adsorción CIL
- PL-PC-E05-PFD — Flujo y corrientes: Lixiviación y adsorción CIL
- PL-PC-E05-LAY — Arreglo general: Lixiviación y adsorción CIL
- PL-PC-E05-PID — Tuberías e instrumentación, si aplica: Lixiviación y adsorción CIL
- PL-PC-E05-MEC — Montaje mecánico: Lixiviación y adsorción CIL
- PL-PC-E05-CIV — Implantación civil: Lixiviación y adsorción CIL
- PL-PC-E05-ELE — Distribución eléctrica: Lixiviación y adsorción CIL
- PL-PC-E05-ICA — Arquitectura de control: Lixiviación y adsorción CIL
- PL-PC-E05-HSE — Seguridad y evacuación: Lixiviación y adsorción CIL
- PL-PC-E05-01-GA — Reactores CIL: arreglo general
- PL-PC-E05-01-INT — Reactores CIL: interfaces y envolvente
- PL-PC-E05-02-GA — agitadores: arreglo general
- PL-PC-E05-02-INT — agitadores: interfaces y envolvente
- PL-PC-E05-03-GA — cribas interetapa: arreglo general
- PL-PC-E05-03-INT — cribas interetapa: interfaces y envolvente
- PL-PC-E05-04-GA — bombas: arreglo general
- PL-PC-E05-04-INT — bombas: interfaces y envolvente
- PL-PC-E05-05-GA — instrumentación: arreglo general
- PL-PC-E05-05-INT — instrumentación: interfaces y envolvente
- PL-PC-E05-06-GA — Criba de seguridad de carbón: arreglo general
- PL-PC-E05-06-INT — Criba de seguridad de carbón: interfaces y envolvente
- PL-PC-E05-07-GA — sistema de transferencia de carbón: arreglo general
- PL-PC-E05-07-INT — sistema de transferencia de carbón: interfaces y envolvente
- PL-PC-E05-08-GA — muestreador de pulpa: arreglo general
- PL-PC-E05-08-INT — muestreador de pulpa: interfaces y envolvente

### BAL
- BAL-PC-E05-01 — Masa seca y húmeda; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-02 — Inventario y flujo de Au/Ag; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-03 — Agua y recirculaciones; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.

### LAB
- LAB-PC-E05-01 — Pulpa por reactor, carbón cargado y colas: Au, Ag, actividad de carbón. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

---
# Ebook técnico — PC-E06: Separación y preparación de carbón cargado

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Separar carbón cargado y evaluar acondicionamiento previo a elución. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Carbón cargado. Salida: Carbón preparado; corrientes de lavado segregadas. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E06-01 | Criba de recuperación | Nuevo conceptual | FT-PC-E06-01 |
| PC-E06-02 | recipiente de carbón cargado | Nuevo conceptual | FT-PC-E06-02 |
| PC-E06-03 | sistema de transferencia | Nuevo conceptual | FT-PC-E06-03 |
| PC-E06-04 | módulo de lavado de carbón segregado | Nuevo conceptual | FT-PC-E06-04 |
| PC-E06-05 | contención | Nuevo conceptual | FT-PC-E06-05 |

## Investigación y criterios de aceptación
Integridad de carbón y compatibilidad química; segregación de corrientes incompatibles. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Carbón de entrada y salida: Au, humedad, tamaño; efluente: caracterización autorizada. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E06-01 — Layout funcional de Separación y preparación de carbón cargado
- INF-PC-E06-02 — Diagrama de interfaces de Separación y preparación de carbón cargado
- INF-PC-E06-03 — Inventario de activos de Separación y preparación de carbón cargado
- INF-PC-E06-04 — Control y seguridad de Separación y preparación de carbón cargado
- INF-PC-E06-05 — Balance y puntos de muestreo de Separación y preparación de carbón cargado
- INF-A-PC-E06-01 — Infografía técnica de Criba de recuperación
- INF-A-PC-E06-02 — Infografía técnica de recipiente de carbón cargado
- INF-A-PC-E06-03 — Infografía técnica de sistema de transferencia
- INF-A-PC-E06-04 — Infografía técnica de módulo de lavado de carbón segregado
- INF-A-PC-E06-05 — Infografía técnica de contención

### PL
- PL-PC-E06-BFD — Diagrama de bloques: Separación y preparación de carbón cargado
- PL-PC-E06-PFD — Flujo y corrientes: Separación y preparación de carbón cargado
- PL-PC-E06-LAY — Arreglo general: Separación y preparación de carbón cargado
- PL-PC-E06-PID — Tuberías e instrumentación, si aplica: Separación y preparación de carbón cargado
- PL-PC-E06-MEC — Montaje mecánico: Separación y preparación de carbón cargado
- PL-PC-E06-CIV — Implantación civil: Separación y preparación de carbón cargado
- PL-PC-E06-ELE — Distribución eléctrica: Separación y preparación de carbón cargado
- PL-PC-E06-ICA — Arquitectura de control: Separación y preparación de carbón cargado
- PL-PC-E06-HSE — Seguridad y evacuación: Separación y preparación de carbón cargado
- PL-PC-E06-01-GA — Criba de recuperación: arreglo general
- PL-PC-E06-01-INT — Criba de recuperación: interfaces y envolvente
- PL-PC-E06-02-GA — recipiente de carbón cargado: arreglo general
- PL-PC-E06-02-INT — recipiente de carbón cargado: interfaces y envolvente
- PL-PC-E06-03-GA — sistema de transferencia: arreglo general
- PL-PC-E06-03-INT — sistema de transferencia: interfaces y envolvente
- PL-PC-E06-04-GA — módulo de lavado de carbón segregado: arreglo general
- PL-PC-E06-04-INT — módulo de lavado de carbón segregado: interfaces y envolvente
- PL-PC-E06-05-GA — contención: arreglo general
- PL-PC-E06-05-INT — contención: interfaces y envolvente

### BAL
- BAL-PC-E06-01 — Masa seca y húmeda; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-02 — Inventario y flujo de Au/Ag; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-03 — Agua y recirculaciones; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.

### LAB
- LAB-PC-E06-01 — Carbón de entrada y salida: Au, humedad, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E06-02 — efluente: caracterización autorizada. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

---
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

---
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

---
# Ebook técnico — PC-E09: Regeneración y retorno de carbón

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Restituir actividad del carbón y retornar al CIL. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Carbón descargado; carbón nuevo si procede. Salida: Carbón regenerado; finos y emisiones. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E09-01 | Horno de regeneración | T18-E03-01 | FT-PC-E09-01 |
| PC-E09-02 | enfriador | T18-E03-02 | FT-PC-E09-02 |
| PC-E09-03 | criba | T18-E03-03 | FT-PC-E09-03 |
| PC-E09-04 | transportador | T18-E03-04 | FT-PC-E09-04 |
| PC-E09-05 | Sistema de desaguado | Nuevo conceptual | FT-PC-E09-05 |
| PC-E09-06 | recipiente de carbón regenerado | Nuevo conceptual | FT-PC-E09-06 |
| PC-E09-07 | control de emisiones | Nuevo conceptual | FT-PC-E09-07 |

## Investigación y criterios de aceptación
Actividad, atrición, inventario y emisiones. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Carbón descargado, regenerado, nuevo y finos: actividad, Au, tamaño. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E09-01 — Layout funcional de Regeneración y retorno de carbón
- INF-PC-E09-02 — Diagrama de interfaces de Regeneración y retorno de carbón
- INF-PC-E09-03 — Inventario de activos de Regeneración y retorno de carbón
- INF-PC-E09-04 — Control y seguridad de Regeneración y retorno de carbón
- INF-PC-E09-05 — Balance y puntos de muestreo de Regeneración y retorno de carbón
- INF-A-PC-E09-01 — Infografía técnica de Horno de regeneración
- INF-A-PC-E09-02 — Infografía técnica de enfriador
- INF-A-PC-E09-03 — Infografía técnica de criba
- INF-A-PC-E09-04 — Infografía técnica de transportador
- INF-A-PC-E09-05 — Infografía técnica de Sistema de desaguado
- INF-A-PC-E09-06 — Infografía técnica de recipiente de carbón regenerado
- INF-A-PC-E09-07 — Infografía técnica de control de emisiones

### PL
- PL-PC-E09-BFD — Diagrama de bloques: Regeneración y retorno de carbón
- PL-PC-E09-PFD — Flujo y corrientes: Regeneración y retorno de carbón
- PL-PC-E09-LAY — Arreglo general: Regeneración y retorno de carbón
- PL-PC-E09-PID — Tuberías e instrumentación, si aplica: Regeneración y retorno de carbón
- PL-PC-E09-MEC — Montaje mecánico: Regeneración y retorno de carbón
- PL-PC-E09-CIV — Implantación civil: Regeneración y retorno de carbón
- PL-PC-E09-ELE — Distribución eléctrica: Regeneración y retorno de carbón
- PL-PC-E09-ICA — Arquitectura de control: Regeneración y retorno de carbón
- PL-PC-E09-HSE — Seguridad y evacuación: Regeneración y retorno de carbón
- PL-PC-E09-01-GA — Horno de regeneración: arreglo general
- PL-PC-E09-01-INT — Horno de regeneración: interfaces y envolvente
- PL-PC-E09-02-GA — enfriador: arreglo general
- PL-PC-E09-02-INT — enfriador: interfaces y envolvente
- PL-PC-E09-03-GA — criba: arreglo general
- PL-PC-E09-03-INT — criba: interfaces y envolvente
- PL-PC-E09-04-GA — transportador: arreglo general
- PL-PC-E09-04-INT — transportador: interfaces y envolvente
- PL-PC-E09-05-GA — Sistema de desaguado: arreglo general
- PL-PC-E09-05-INT — Sistema de desaguado: interfaces y envolvente
- PL-PC-E09-06-GA — recipiente de carbón regenerado: arreglo general
- PL-PC-E09-06-INT — recipiente de carbón regenerado: interfaces y envolvente
- PL-PC-E09-07-GA — control de emisiones: arreglo general
- PL-PC-E09-07-INT — control de emisiones: interfaces y envolvente

### BAL
- BAL-PC-E09-01 — Masa seca y húmeda; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-02 — Inventario y flujo de Au/Ag; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-03 — Agua y recirculaciones; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.

### LAB
- LAB-PC-E09-01 — Carbón descargado, regenerado, nuevo y finos: actividad, Au, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

---
# Ebook técnico — PC-E10: Acondicionamiento de relaves y recuperación de agua

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Gestionar residuos y agua conforme a permisos. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Pulpa residual; corrientes compatibles. Salida: Relaves acondicionados; agua recuperada. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E10-01 | Espesador | T27-E06-01 | FT-PC-E10-01 |
| PC-E10-02 | filtro | T27-E06-02 | FT-PC-E10-02 |
| PC-E10-03 | bombas | T27-E06-03 | FT-PC-E10-03 |
| PC-E10-04 | tanque de agua recuperada | T27-E06-04 | FT-PC-E10-04 |
| PC-E10-05 | instalación de relaves | T27-E06-05 | FT-PC-E10-05 |
| PC-E10-06 | Módulo de tratamiento de efluentes | Nuevo conceptual | FT-PC-E10-06 |
| PC-E10-07 | muestreador de descarga | Nuevo conceptual | FT-PC-E10-07 |
| PC-E10-08 | monitoreo ambiental | Nuevo conceptual | FT-PC-E10-08 |

## Investigación y criterios de aceptación
Caracterización geoquímica, calidad de agua y evaluación de disposición. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Colas, agua recuperada y descarga: Au, sólidos, especies reguladas según permiso. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E10-01 — Layout funcional de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-02 — Diagrama de interfaces de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-03 — Inventario de activos de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-04 — Control y seguridad de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-05 — Balance y puntos de muestreo de Acondicionamiento de relaves y recuperación de agua
- INF-A-PC-E10-01 — Infografía técnica de Espesador
- INF-A-PC-E10-02 — Infografía técnica de filtro
- INF-A-PC-E10-03 — Infografía técnica de bombas
- INF-A-PC-E10-04 — Infografía técnica de tanque de agua recuperada
- INF-A-PC-E10-05 — Infografía técnica de instalación de relaves
- INF-A-PC-E10-06 — Infografía técnica de Módulo de tratamiento de efluentes
- INF-A-PC-E10-07 — Infografía técnica de muestreador de descarga
- INF-A-PC-E10-08 — Infografía técnica de monitoreo ambiental

### PL
- PL-PC-E10-BFD — Diagrama de bloques: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PFD — Flujo y corrientes: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-LAY — Arreglo general: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PID — Tuberías e instrumentación, si aplica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-MEC — Montaje mecánico: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-CIV — Implantación civil: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ELE — Distribución eléctrica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ICA — Arquitectura de control: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-HSE — Seguridad y evacuación: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-01-GA — Espesador: arreglo general
- PL-PC-E10-01-INT — Espesador: interfaces y envolvente
- PL-PC-E10-02-GA — filtro: arreglo general
- PL-PC-E10-02-INT — filtro: interfaces y envolvente
- PL-PC-E10-03-GA — bombas: arreglo general
- PL-PC-E10-03-INT — bombas: interfaces y envolvente
- PL-PC-E10-04-GA — tanque de agua recuperada: arreglo general
- PL-PC-E10-04-INT — tanque de agua recuperada: interfaces y envolvente
- PL-PC-E10-05-GA — instalación de relaves: arreglo general
- PL-PC-E10-05-INT — instalación de relaves: interfaces y envolvente
- PL-PC-E10-06-GA — Módulo de tratamiento de efluentes: arreglo general
- PL-PC-E10-06-INT — Módulo de tratamiento de efluentes: interfaces y envolvente
- PL-PC-E10-07-GA — muestreador de descarga: arreglo general
- PL-PC-E10-07-INT — muestreador de descarga: interfaces y envolvente
- PL-PC-E10-08-GA — monitoreo ambiental: arreglo general
- PL-PC-E10-08-INT — monitoreo ambiental: interfaces y envolvente

### BAL
- BAL-PC-E10-01 — Masa seca y húmeda; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-02 — Inventario y flujo de Au/Ag; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-03 — Agua y recirculaciones; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.

### LAB
- LAB-PC-E10-01 — Colas, agua recuperada y descarga: Au, sólidos, especies reguladas según permiso. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

---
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

---
# Ebook técnico — PC-E12: Acondicionamiento final y despacho (interfaz opcional)

**R00 | Capítulo de investigación conceptual**

## Propósito y principio
Definir límite de producto comercial si se incluye sala de oro. El objetivo es evaluar el desempeño de esta frontera sin atribuir a la etapa recuperaciones no medidas.

## Interfaces
Entrada: Producto de electroobtención. Salida: Producto comercial y residuos. El PFD debe identificar retornos, inventarios y corrientes no medidas; no asumir que toda salida es producto.

## Activos y fichas
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E12-01 | Horno | T18-E04-01 | FT-PC-E12-01 |
| PC-E12-02 | extracción localizada | T18-E04-02 | FT-PC-E12-02 |
| PC-E12-03 | moldes | T18-E04-03 | FT-PC-E12-03 |
| PC-E12-04 | báscula | T18-E04-04 | FT-PC-E12-04 |
| PC-E12-05 | bóveda | T18-E04-05 | FT-PC-E12-05 |

## Investigación y criterios de aceptación
Custodia, ensaye y conciliación de metales. Diseñar campañas por dominio mineralógico, documentar incertidumbre y contrastar resultados con la ruta base. Solicitar fichas OEM, planos GA, manuales IOM, pruebas FAT/SAT y evaluación de riesgos antes de seleccionar equipos.

## Muestreo y laboratorio
Producto y residuos: Au/Ag; humedad y masa. Definir método validado, frecuencia por variabilidad, duplicados, blancos, materiales de referencia, conservación compatible y cadena de custodia. Analizar desviaciones sin sustituir valores no medidos.

## Balance y control
Cerrar masa y Au/Ag considerando acumulación y retornos. Identificar instrumentos de masa, caudal, nivel o variables de estado según P&ID; verificar calibración, alarmas y protecciones mediante revisión independiente.

## Mantenimiento y seguridad
Evaluar criticidad, accesibilidad, aislamiento de energía, contención, exposición y respuesta a emergencias. No utilizar esta descripción como procedimiento operativo.

## Documentación vinculada
### INF
- INF-PC-E12-01 — Layout funcional de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-02 — Diagrama de interfaces de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-03 — Inventario de activos de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-04 — Control y seguridad de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-05 — Balance y puntos de muestreo de Acondicionamiento final y despacho (interfaz opcional)
- INF-A-PC-E12-01 — Infografía técnica de Horno
- INF-A-PC-E12-02 — Infografía técnica de extracción localizada
- INF-A-PC-E12-03 — Infografía técnica de moldes
- INF-A-PC-E12-04 — Infografía técnica de báscula
- INF-A-PC-E12-05 — Infografía técnica de bóveda

### PL
- PL-PC-E12-BFD — Diagrama de bloques: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PFD — Flujo y corrientes: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-LAY — Arreglo general: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PID — Tuberías e instrumentación, si aplica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-MEC — Montaje mecánico: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-CIV — Implantación civil: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ELE — Distribución eléctrica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ICA — Arquitectura de control: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-HSE — Seguridad y evacuación: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-01-GA — Horno: arreglo general
- PL-PC-E12-01-INT — Horno: interfaces y envolvente
- PL-PC-E12-02-GA — extracción localizada: arreglo general
- PL-PC-E12-02-INT — extracción localizada: interfaces y envolvente
- PL-PC-E12-03-GA — moldes: arreglo general
- PL-PC-E12-03-INT — moldes: interfaces y envolvente
- PL-PC-E12-04-GA — báscula: arreglo general
- PL-PC-E12-04-INT — báscula: interfaces y envolvente
- PL-PC-E12-05-GA — bóveda: arreglo general
- PL-PC-E12-05-INT — bóveda: interfaces y envolvente

### BAL
- BAL-PC-E12-01 — Masa seca y húmeda; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-02 — Inventario y flujo de Au/Ag; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-03 — Agua y recirculaciones; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-04 — Inventario y pérdidas de carbón (si aplica); frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Producto de electroobtención → Producto comercial y residuos.

### LAB
- LAB-PC-E12-01 — Producto y residuos: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E12-02 — humedad y masa. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.


## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.

# Registros maestros integrados
# Listado maestro de infografías (solo títulos) | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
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

## PC-E02 — Trituración y cribado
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

## PC-E03 — Molienda y clasificación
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

## PC-E04 — Prelixiviación PRELIX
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

## PC-E05 — Lixiviación y adsorción CIL
- INF-PC-E05-01 — Layout funcional de Lixiviación y adsorción CIL
- INF-PC-E05-02 — Diagrama de interfaces de Lixiviación y adsorción CIL
- INF-PC-E05-03 — Inventario de activos de Lixiviación y adsorción CIL
- INF-PC-E05-04 — Control y seguridad de Lixiviación y adsorción CIL
- INF-PC-E05-05 — Balance y puntos de muestreo de Lixiviación y adsorción CIL
- INF-A-PC-E05-01 — Infografía técnica de Reactores CIL
- INF-A-PC-E05-02 — Infografía técnica de agitadores
- INF-A-PC-E05-03 — Infografía técnica de cribas interetapa
- INF-A-PC-E05-04 — Infografía técnica de bombas
- INF-A-PC-E05-05 — Infografía técnica de instrumentación
- INF-A-PC-E05-06 — Infografía técnica de Criba de seguridad de carbón
- INF-A-PC-E05-07 — Infografía técnica de sistema de transferencia de carbón
- INF-A-PC-E05-08 — Infografía técnica de muestreador de pulpa

## PC-E06 — Separación y preparación de carbón cargado
- INF-PC-E06-01 — Layout funcional de Separación y preparación de carbón cargado
- INF-PC-E06-02 — Diagrama de interfaces de Separación y preparación de carbón cargado
- INF-PC-E06-03 — Inventario de activos de Separación y preparación de carbón cargado
- INF-PC-E06-04 — Control y seguridad de Separación y preparación de carbón cargado
- INF-PC-E06-05 — Balance y puntos de muestreo de Separación y preparación de carbón cargado
- INF-A-PC-E06-01 — Infografía técnica de Criba de recuperación
- INF-A-PC-E06-02 — Infografía técnica de recipiente de carbón cargado
- INF-A-PC-E06-03 — Infografía técnica de sistema de transferencia
- INF-A-PC-E06-04 — Infografía técnica de módulo de lavado de carbón segregado
- INF-A-PC-E06-05 — Infografía técnica de contención

## PC-E07 — Elución Zadra a presión controlada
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

## PC-E08 — Electroobtención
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

## PC-E09 — Regeneración y retorno de carbón
- INF-PC-E09-01 — Layout funcional de Regeneración y retorno de carbón
- INF-PC-E09-02 — Diagrama de interfaces de Regeneración y retorno de carbón
- INF-PC-E09-03 — Inventario de activos de Regeneración y retorno de carbón
- INF-PC-E09-04 — Control y seguridad de Regeneración y retorno de carbón
- INF-PC-E09-05 — Balance y puntos de muestreo de Regeneración y retorno de carbón
- INF-A-PC-E09-01 — Infografía técnica de Horno de regeneración
- INF-A-PC-E09-02 — Infografía técnica de enfriador
- INF-A-PC-E09-03 — Infografía técnica de criba
- INF-A-PC-E09-04 — Infografía técnica de transportador
- INF-A-PC-E09-05 — Infografía técnica de Sistema de desaguado
- INF-A-PC-E09-06 — Infografía técnica de recipiente de carbón regenerado
- INF-A-PC-E09-07 — Infografía técnica de control de emisiones

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-01 — Layout funcional de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-02 — Diagrama de interfaces de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-03 — Inventario de activos de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-04 — Control y seguridad de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-05 — Balance y puntos de muestreo de Acondicionamiento de relaves y recuperación de agua
- INF-A-PC-E10-01 — Infografía técnica de Espesador
- INF-A-PC-E10-02 — Infografía técnica de filtro
- INF-A-PC-E10-03 — Infografía técnica de bombas
- INF-A-PC-E10-04 — Infografía técnica de tanque de agua recuperada
- INF-A-PC-E10-05 — Infografía técnica de instalación de relaves
- INF-A-PC-E10-06 — Infografía técnica de Módulo de tratamiento de efluentes
- INF-A-PC-E10-07 — Infografía técnica de muestreador de descarga
- INF-A-PC-E10-08 — Infografía técnica de monitoreo ambiental

## PC-E11 — Servicios transversales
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

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-01 — Layout funcional de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-02 — Diagrama de interfaces de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-03 — Inventario de activos de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-04 — Control y seguridad de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-05 — Balance y puntos de muestreo de Acondicionamiento final y despacho (interfaz opcional)
- INF-A-PC-E12-01 — Infografía técnica de Horno
- INF-A-PC-E12-02 — Infografía técnica de extracción localizada
- INF-A-PC-E12-03 — Infografía técnica de moldes
- INF-A-PC-E12-04 — Infografía técnica de báscula
- INF-A-PC-E12-05 — Infografía técnica de bóveda

---
# Listado maestro de planos de ingeniería | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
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

## PC-E02 — Trituración y cribado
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

## PC-E03 — Molienda y clasificación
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

## PC-E04 — Prelixiviación PRELIX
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

## PC-E05 — Lixiviación y adsorción CIL
- PL-PC-E05-BFD — Diagrama de bloques: Lixiviación y adsorción CIL
- PL-PC-E05-PFD — Flujo y corrientes: Lixiviación y adsorción CIL
- PL-PC-E05-LAY — Arreglo general: Lixiviación y adsorción CIL
- PL-PC-E05-PID — Tuberías e instrumentación, si aplica: Lixiviación y adsorción CIL
- PL-PC-E05-MEC — Montaje mecánico: Lixiviación y adsorción CIL
- PL-PC-E05-CIV — Implantación civil: Lixiviación y adsorción CIL
- PL-PC-E05-ELE — Distribución eléctrica: Lixiviación y adsorción CIL
- PL-PC-E05-ICA — Arquitectura de control: Lixiviación y adsorción CIL
- PL-PC-E05-HSE — Seguridad y evacuación: Lixiviación y adsorción CIL
- PL-PC-E05-01-GA — Reactores CIL: arreglo general
- PL-PC-E05-01-INT — Reactores CIL: interfaces y envolvente
- PL-PC-E05-02-GA — agitadores: arreglo general
- PL-PC-E05-02-INT — agitadores: interfaces y envolvente
- PL-PC-E05-03-GA — cribas interetapa: arreglo general
- PL-PC-E05-03-INT — cribas interetapa: interfaces y envolvente
- PL-PC-E05-04-GA — bombas: arreglo general
- PL-PC-E05-04-INT — bombas: interfaces y envolvente
- PL-PC-E05-05-GA — instrumentación: arreglo general
- PL-PC-E05-05-INT — instrumentación: interfaces y envolvente
- PL-PC-E05-06-GA — Criba de seguridad de carbón: arreglo general
- PL-PC-E05-06-INT — Criba de seguridad de carbón: interfaces y envolvente
- PL-PC-E05-07-GA — sistema de transferencia de carbón: arreglo general
- PL-PC-E05-07-INT — sistema de transferencia de carbón: interfaces y envolvente
- PL-PC-E05-08-GA — muestreador de pulpa: arreglo general
- PL-PC-E05-08-INT — muestreador de pulpa: interfaces y envolvente

## PC-E06 — Separación y preparación de carbón cargado
- PL-PC-E06-BFD — Diagrama de bloques: Separación y preparación de carbón cargado
- PL-PC-E06-PFD — Flujo y corrientes: Separación y preparación de carbón cargado
- PL-PC-E06-LAY — Arreglo general: Separación y preparación de carbón cargado
- PL-PC-E06-PID — Tuberías e instrumentación, si aplica: Separación y preparación de carbón cargado
- PL-PC-E06-MEC — Montaje mecánico: Separación y preparación de carbón cargado
- PL-PC-E06-CIV — Implantación civil: Separación y preparación de carbón cargado
- PL-PC-E06-ELE — Distribución eléctrica: Separación y preparación de carbón cargado
- PL-PC-E06-ICA — Arquitectura de control: Separación y preparación de carbón cargado
- PL-PC-E06-HSE — Seguridad y evacuación: Separación y preparación de carbón cargado
- PL-PC-E06-01-GA — Criba de recuperación: arreglo general
- PL-PC-E06-01-INT — Criba de recuperación: interfaces y envolvente
- PL-PC-E06-02-GA — recipiente de carbón cargado: arreglo general
- PL-PC-E06-02-INT — recipiente de carbón cargado: interfaces y envolvente
- PL-PC-E06-03-GA — sistema de transferencia: arreglo general
- PL-PC-E06-03-INT — sistema de transferencia: interfaces y envolvente
- PL-PC-E06-04-GA — módulo de lavado de carbón segregado: arreglo general
- PL-PC-E06-04-INT — módulo de lavado de carbón segregado: interfaces y envolvente
- PL-PC-E06-05-GA — contención: arreglo general
- PL-PC-E06-05-INT — contención: interfaces y envolvente

## PC-E07 — Elución Zadra a presión controlada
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

## PC-E08 — Electroobtención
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

## PC-E09 — Regeneración y retorno de carbón
- PL-PC-E09-BFD — Diagrama de bloques: Regeneración y retorno de carbón
- PL-PC-E09-PFD — Flujo y corrientes: Regeneración y retorno de carbón
- PL-PC-E09-LAY — Arreglo general: Regeneración y retorno de carbón
- PL-PC-E09-PID — Tuberías e instrumentación, si aplica: Regeneración y retorno de carbón
- PL-PC-E09-MEC — Montaje mecánico: Regeneración y retorno de carbón
- PL-PC-E09-CIV — Implantación civil: Regeneración y retorno de carbón
- PL-PC-E09-ELE — Distribución eléctrica: Regeneración y retorno de carbón
- PL-PC-E09-ICA — Arquitectura de control: Regeneración y retorno de carbón
- PL-PC-E09-HSE — Seguridad y evacuación: Regeneración y retorno de carbón
- PL-PC-E09-01-GA — Horno de regeneración: arreglo general
- PL-PC-E09-01-INT — Horno de regeneración: interfaces y envolvente
- PL-PC-E09-02-GA — enfriador: arreglo general
- PL-PC-E09-02-INT — enfriador: interfaces y envolvente
- PL-PC-E09-03-GA — criba: arreglo general
- PL-PC-E09-03-INT — criba: interfaces y envolvente
- PL-PC-E09-04-GA — transportador: arreglo general
- PL-PC-E09-04-INT — transportador: interfaces y envolvente
- PL-PC-E09-05-GA — Sistema de desaguado: arreglo general
- PL-PC-E09-05-INT — Sistema de desaguado: interfaces y envolvente
- PL-PC-E09-06-GA — recipiente de carbón regenerado: arreglo general
- PL-PC-E09-06-INT — recipiente de carbón regenerado: interfaces y envolvente
- PL-PC-E09-07-GA — control de emisiones: arreglo general
- PL-PC-E09-07-INT — control de emisiones: interfaces y envolvente

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-BFD — Diagrama de bloques: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PFD — Flujo y corrientes: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-LAY — Arreglo general: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PID — Tuberías e instrumentación, si aplica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-MEC — Montaje mecánico: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-CIV — Implantación civil: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ELE — Distribución eléctrica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ICA — Arquitectura de control: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-HSE — Seguridad y evacuación: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-01-GA — Espesador: arreglo general
- PL-PC-E10-01-INT — Espesador: interfaces y envolvente
- PL-PC-E10-02-GA — filtro: arreglo general
- PL-PC-E10-02-INT — filtro: interfaces y envolvente
- PL-PC-E10-03-GA — bombas: arreglo general
- PL-PC-E10-03-INT — bombas: interfaces y envolvente
- PL-PC-E10-04-GA — tanque de agua recuperada: arreglo general
- PL-PC-E10-04-INT — tanque de agua recuperada: interfaces y envolvente
- PL-PC-E10-05-GA — instalación de relaves: arreglo general
- PL-PC-E10-05-INT — instalación de relaves: interfaces y envolvente
- PL-PC-E10-06-GA — Módulo de tratamiento de efluentes: arreglo general
- PL-PC-E10-06-INT — Módulo de tratamiento de efluentes: interfaces y envolvente
- PL-PC-E10-07-GA — muestreador de descarga: arreglo general
- PL-PC-E10-07-INT — muestreador de descarga: interfaces y envolvente
- PL-PC-E10-08-GA — monitoreo ambiental: arreglo general
- PL-PC-E10-08-INT — monitoreo ambiental: interfaces y envolvente

## PC-E11 — Servicios transversales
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

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-BFD — Diagrama de bloques: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PFD — Flujo y corrientes: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-LAY — Arreglo general: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PID — Tuberías e instrumentación, si aplica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-MEC — Montaje mecánico: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-CIV — Implantación civil: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ELE — Distribución eléctrica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ICA — Arquitectura de control: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-HSE — Seguridad y evacuación: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-01-GA — Horno: arreglo general
- PL-PC-E12-01-INT — Horno: interfaces y envolvente
- PL-PC-E12-02-GA — extracción localizada: arreglo general
- PL-PC-E12-02-INT — extracción localizada: interfaces y envolvente
- PL-PC-E12-03-GA — moldes: arreglo general
- PL-PC-E12-03-INT — moldes: interfaces y envolvente
- PL-PC-E12-04-GA — báscula: arreglo general
- PL-PC-E12-04-INT — báscula: interfaces y envolvente
- PL-PC-E12-05-GA — bóveda: arreglo general
- PL-PC-E12-05-INT — bóveda: interfaces y envolvente

---
# Listado maestro de activos físicos | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E01-01 | Patio ROM | T27-E01-01 | FT-PC-E01-01 |
| PC-E01-02 | tolva | T27-E01-02 | FT-PC-E01-02 |
| PC-E01-03 | alimentador | T27-E01-03 | FT-PC-E01-03 |
| PC-E01-04 | báscula | T27-E01-04 | FT-PC-E01-04 |
| PC-E01-05 | Muestreador de alimentación | Nuevo conceptual | FT-PC-E01-05 |

## PC-E02 — Trituración y cribado
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E02-01 | Trituradora primaria | T27-E02-01 | FT-PC-E02-01 |
| PC-E02-02 | trituradora secundaria | T27-E02-02 | FT-PC-E02-02 |
| PC-E02-03 | criba | T27-E02-03 | FT-PC-E02-03 |
| PC-E02-04 | transportador | T27-E02-04 | FT-PC-E02-04 |
| PC-E02-05 | detector de metales | T27-E02-05 | FT-PC-E02-05 |
| PC-E02-06 | Colector de polvo | Nuevo conceptual | FT-PC-E02-06 |

## PC-E03 — Molienda y clasificación
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E03-01 | Molino | T27-E03-01 | FT-PC-E03-01 |
| PC-E03-02 | hidrociclones | T27-E03-02 | FT-PC-E03-02 |
| PC-E03-03 | bomba de pulpa | T27-E03-03 | FT-PC-E03-03 |
| PC-E03-04 | sumidero | T27-E03-04 | FT-PC-E03-04 |
| PC-E03-05 | instrumentación de densidad | T27-E03-05 | FT-PC-E03-05 |
| PC-E03-06 | Muestreador de rebose | Nuevo conceptual | FT-PC-E03-06 |

## PC-E04 — Prelixiviación PRELIX
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E04-01 | Reactores de acondicionamiento | T27-E04-01 | FT-PC-E04-01 |
| PC-E04-02 | instrumentación | T27-E04-02 | FT-PC-E04-02 |
| PC-E04-03 | contención | T27-E04-03 | FT-PC-E04-03 |
| PC-E04-04 | Sistema de monitoreo ambiental | Nuevo conceptual | FT-PC-E04-04 |
| PC-E04-05 | muestreador de pulpa | Nuevo conceptual | FT-PC-E04-05 |

## PC-E05 — Lixiviación y adsorción CIL
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E05-01 | Reactores CIL | T27-E05-01 | FT-PC-E05-01 |
| PC-E05-02 | agitadores | T27-E05-02 | FT-PC-E05-02 |
| PC-E05-03 | cribas interetapa | T27-E05-03 | FT-PC-E05-03 |
| PC-E05-04 | bombas | T27-E05-04 | FT-PC-E05-04 |
| PC-E05-05 | instrumentación | T27-E05-05 | FT-PC-E05-05 |
| PC-E05-06 | Criba de seguridad de carbón | Nuevo conceptual | FT-PC-E05-06 |
| PC-E05-07 | sistema de transferencia de carbón | Nuevo conceptual | FT-PC-E05-07 |
| PC-E05-08 | muestreador de pulpa | Nuevo conceptual | FT-PC-E05-08 |

## PC-E06 — Separación y preparación de carbón cargado
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E06-01 | Criba de recuperación | Nuevo conceptual | FT-PC-E06-01 |
| PC-E06-02 | recipiente de carbón cargado | Nuevo conceptual | FT-PC-E06-02 |
| PC-E06-03 | sistema de transferencia | Nuevo conceptual | FT-PC-E06-03 |
| PC-E06-04 | módulo de lavado de carbón segregado | Nuevo conceptual | FT-PC-E06-04 |
| PC-E06-05 | contención | Nuevo conceptual | FT-PC-E06-05 |

## PC-E07 — Elución Zadra a presión controlada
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

## PC-E08 — Electroobtención
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E08-01 | Celdas | T18-E02-01 | FT-PC-E08-01 |
| PC-E08-02 | rectificador | T18-E02-02 | FT-PC-E08-02 |
| PC-E08-03 | tanque | T18-E02-03 | FT-PC-E08-03 |
| PC-E08-04 | ventilación | T18-E02-04 | FT-PC-E08-04 |
| PC-E08-05 | filtros | T18-E02-05 | FT-PC-E08-05 |
| PC-E08-06 | Sistema de recolección de producto | Nuevo conceptual | FT-PC-E08-06 |

## PC-E09 — Regeneración y retorno de carbón
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E09-01 | Horno de regeneración | T18-E03-01 | FT-PC-E09-01 |
| PC-E09-02 | enfriador | T18-E03-02 | FT-PC-E09-02 |
| PC-E09-03 | criba | T18-E03-03 | FT-PC-E09-03 |
| PC-E09-04 | transportador | T18-E03-04 | FT-PC-E09-04 |
| PC-E09-05 | Sistema de desaguado | Nuevo conceptual | FT-PC-E09-05 |
| PC-E09-06 | recipiente de carbón regenerado | Nuevo conceptual | FT-PC-E09-06 |
| PC-E09-07 | control de emisiones | Nuevo conceptual | FT-PC-E09-07 |

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E10-01 | Espesador | T27-E06-01 | FT-PC-E10-01 |
| PC-E10-02 | filtro | T27-E06-02 | FT-PC-E10-02 |
| PC-E10-03 | bombas | T27-E06-03 | FT-PC-E10-03 |
| PC-E10-04 | tanque de agua recuperada | T27-E06-04 | FT-PC-E10-04 |
| PC-E10-05 | instalación de relaves | T27-E06-05 | FT-PC-E10-05 |
| PC-E10-06 | Módulo de tratamiento de efluentes | Nuevo conceptual | FT-PC-E10-06 |
| PC-E10-07 | muestreador de descarga | Nuevo conceptual | FT-PC-E10-07 |
| PC-E10-08 | monitoreo ambiental | Nuevo conceptual | FT-PC-E10-08 |

## PC-E11 — Servicios transversales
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

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E12-01 | Horno | T18-E04-01 | FT-PC-E12-01 |
| PC-E12-02 | extracción localizada | T18-E04-02 | FT-PC-E12-02 |
| PC-E12-03 | moldes | T18-E04-03 | FT-PC-E12-03 |
| PC-E12-04 | báscula | T18-E04-04 | FT-PC-E12-04 |
| PC-E12-05 | bóveda | T18-E04-05 | FT-PC-E12-05 |

---
# Listado maestro de balances metalúrgicos | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- BAL-PC-E01-01 — Masa seca y húmeda; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-02 — Inventario y flujo de Au/Ag; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-03 — Agua y recirculaciones; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-04 — Inventario y pérdidas de carbón (si aplica); frontera: ROM → Mineral dosificado.
- BAL-PC-E01-05 — Energía y disponibilidad (indicadores auxiliares); frontera: ROM → Mineral dosificado.

## PC-E02 — Trituración y cribado
- BAL-PC-E02-01 — Masa seca y húmeda; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-02 — Inventario y flujo de Au/Ag; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-03 — Agua y recirculaciones; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.

## PC-E03 — Molienda y clasificación
- BAL-PC-E03-01 — Masa seca y húmeda; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-02 — Inventario y flujo de Au/Ag; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-03 — Agua y recirculaciones; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.

## PC-E04 — Prelixiviación PRELIX
- BAL-PC-E04-01 — Masa seca y húmeda; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-02 — Inventario y flujo de Au/Ag; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-03 — Agua y recirculaciones; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.

## PC-E05 — Lixiviación y adsorción CIL
- BAL-PC-E05-01 — Masa seca y húmeda; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-02 — Inventario y flujo de Au/Ag; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-03 — Agua y recirculaciones; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.

## PC-E06 — Separación y preparación de carbón cargado
- BAL-PC-E06-01 — Masa seca y húmeda; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-02 — Inventario y flujo de Au/Ag; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-03 — Agua y recirculaciones; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.

## PC-E07 — Elución Zadra a presión controlada
- BAL-PC-E07-01 — Masa seca y húmeda; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-02 — Inventario y flujo de Au/Ag; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-03 — Agua y recirculaciones; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.

## PC-E08 — Electroobtención
- BAL-PC-E08-01 — Masa seca y húmeda; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-02 — Inventario y flujo de Au/Ag; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-03 — Agua y recirculaciones; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-04 — Inventario y pérdidas de carbón (si aplica); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.

## PC-E09 — Regeneración y retorno de carbón
- BAL-PC-E09-01 — Masa seca y húmeda; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-02 — Inventario y flujo de Au/Ag; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-03 — Agua y recirculaciones; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- BAL-PC-E10-01 — Masa seca y húmeda; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-02 — Inventario y flujo de Au/Ag; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-03 — Agua y recirculaciones; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.

## PC-E11 — Servicios transversales
- BAL-PC-E11-01 — Masa seca y húmeda; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-02 — Inventario y flujo de Au/Ag; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-03 — Agua y recirculaciones; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-04 — Inventario y pérdidas de carbón (si aplica); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- BAL-PC-E12-01 — Masa seca y húmeda; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-02 — Inventario y flujo de Au/Ag; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-03 — Agua y recirculaciones; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-04 — Inventario y pérdidas de carbón (si aplica); frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Producto de electroobtención → Producto comercial y residuos.

## Criterios globales
Masa seca de entrada = masa seca de salida + variación de inventario. Au alimentado = masa seca × ley; recuperación global = Au en producto / Au alimentado × 100, con base temporal coherente y corrección de inventario. No sumar recuperaciones de etapas ni contabilizar retornos como producción. Balance de agua incluye aportes, evaporación, humedad y almacenamiento. Para 500 t/d y ley hipotética de 5 g/t: 2,5 kg Au/d contenido, no producción.

---
# Listado maestro de muestreo y laboratorio | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- LAB-PC-E01-01 — ROM: Au/Ag, humedad, granulometría. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E02 — Trituración y cribado
- LAB-PC-E02-01 — Producto y retorno: granulometría, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E03 — Molienda y clasificación
- LAB-PC-E03-01 — Rebose y descarga: granulometría, densidad, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E04 — Prelixiviación PRELIX
- LAB-PC-E04-01 — Entrada y salida: Au sólido y disuelto. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E04-02 — indicadores químicos en laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E05 — Lixiviación y adsorción CIL
- LAB-PC-E05-01 — Pulpa por reactor, carbón cargado y colas: Au, Ag, actividad de carbón. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E06 — Separación y preparación de carbón cargado
- LAB-PC-E06-01 — Carbón de entrada y salida: Au, humedad, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E06-02 — efluente: caracterización autorizada. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E07 — Elución Zadra a presión controlada
- LAB-PC-E07-01 — Carbón antes/después y eluato: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E07-02 — registros de lote. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E08 — Electroobtención
- LAB-PC-E08-01 — Solución entrada/salida y producto: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E08-02 — impurezas. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E09 — Regeneración y retorno de carbón
- LAB-PC-E09-01 — Carbón descargado, regenerado, nuevo y finos: actividad, Au, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- LAB-PC-E10-01 — Colas, agua recuperada y descarga: Au, sólidos, especies reguladas según permiso. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E11 — Servicios transversales
- LAB-PC-E11-01 — Agua de servicio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E11-02 — controles ambientales y blancos de laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- LAB-PC-E12-01 — Producto y residuos: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E12-02 — humedad y masa. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## QA/QC transversal
Plan de muestreo basado en heterogeneidad, pruebas de precisión, duplicados, blancos y materiales certificados; laboratorio competente ISO/IEC 17025 para el alcance correspondiente. Registrar método, límite de cuantificación, incertidumbre, custodia y acciones frente a desviaciones. Análisis de Au por método validado para matriz; especies reguladas por laboratorio autorizado. No definir protocolos de manipulación química sin evaluación de riesgos.
