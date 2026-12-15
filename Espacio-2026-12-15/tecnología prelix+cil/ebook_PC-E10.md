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
