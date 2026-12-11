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
