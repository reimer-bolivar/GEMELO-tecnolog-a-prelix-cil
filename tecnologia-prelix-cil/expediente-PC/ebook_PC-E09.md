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
