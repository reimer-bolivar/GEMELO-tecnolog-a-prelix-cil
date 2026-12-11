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
