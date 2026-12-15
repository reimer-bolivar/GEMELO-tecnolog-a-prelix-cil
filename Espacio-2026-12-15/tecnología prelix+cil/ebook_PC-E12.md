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
