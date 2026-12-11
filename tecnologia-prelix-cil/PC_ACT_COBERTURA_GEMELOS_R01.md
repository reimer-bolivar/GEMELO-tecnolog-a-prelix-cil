# Lista de activos PC y su desarrollo en los gemelos existentes

**Código:** PC-GD-COB-001 · **Revisión:** R01 · 11-12-2026 · Prediseño, no apto para construcción. Sustituye a R00 por las correcciones del gemelo CIL descritas en PC_GD_UNIDADES_R01.

La lista de activos es la del registro oficial [PC_ACT_R00](expediente-PC/PC_ACT_R00.md): 79 posiciones en 12 etapas, tomadas de la carpeta de Drive «tecnología prelix+cil». Para cada posición se indica si ya está modelada en alguno de los dos gemelos existentes:

- **PBO-500:** GEMELO_DIGITAL_3D_PBO500_R05, la planta PRE + CIL de 500 t/d, con 321 activos en 3D, cada uno con ficha.
- **Gemelo CIL:** Gemelo digital 3D · Planta CIL 500 t/d, con 131 equipos en 3D vinculados a la cotización Xinhai.

Una posición PC es documental y puede corresponder a varias unidades en un gemelo. El detalle de cada unidad está en [PC_GD_UNIDADES_R01](PC_GD_UNIDADES_R01.md). «Por analogía» significa que el gemelo tiene un equipo parecido, pero el vínculo hay que confirmarlo.

## Resumen

| Estado | Posiciones |
|---|---|
| Sí, en ambos | 55 |
| Sí, solo PBO-500 | 22 |
| Sí, solo gemelo CIL | 0 |
| Parcial (solo en la variante de contraste CIL-6) | 0 |
| No desarrollado | 2 |
| **Total** | **79** |

## PC-E01 — Recepción y alimentación

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E01-01 | Patio ROM | T27-E01-01 | **Sí, solo PBO-500** | FC-E01-002 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E01-002 (FC) |
| PC-E01-02 | tolva | T27-E01-02 | **Sí, en ambos** | FC-E01-001 (FC) | TF-001, HOP-001 | en PBO-500 solo como registro funcional modelado en 3D; estudio de detalle 3D en gemelo CIL; parte por analogía; registros: FC-E01-001 (FC) |
| PC-E01-03 | alimentador | T27-E01-03 | **Sí, en ambos** | FE-01-101, FDR-201 | 101, 201 | parte por analogía |
| PC-E01-04 | báscula | T27-E01-04 | **Sí, en ambos** | WIT-01-001, WIT-02-203 | 203 | parte por analogía; registros: FC-E01-003 (FC) |
| PC-E01-05 | Muestreador de alimentación | Nuevo conceptual | **Sí, solo PBO-500** | SP-101 | — |  |

## PC-E02 — Trituración y cribado

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E02-01 | Trituradora primaria | T27-E02-01 | **Sí, en ambos** | CR-01-102 | 102 | estudio de detalle 3D en gemelo CIL |
| PC-E02-02 | trituradora secundaria | T27-E02-02 | **Sí, en ambos** | CR-01-103, CR-01-104 | 103, 104 | estudio de detalle 3D en gemelo CIL; parte por analogía |
| PC-E02-03 | criba | T27-E02-03 | **Sí, en ambos** | SC-01-105 | 105 | estudio de detalle 3D en gemelo CIL |
| PC-E02-04 | transportador | T27-E02-04 | **Sí, en ambos** | CV-01-106, CV-01-107, CV-01-108 | 106, 107, 108, 110, 202, 205 y 1 más | parte por analogía |
| PC-E02-05 | detector de metales | T27-E02-05 | **Sí, en ambos** | MG-01-109 | 109 |  |
| PC-E02-06 | Colector de polvo | Nuevo conceptual | **Sí, en ambos** | DC-101 | DC-101, DC-102 | registros: FC-E01-004 (FC) |

## PC-E03 — Molienda y clasificación

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E03-01 | Molino | T27-E03-01 | **Sí, en ambos** | ML-02-204, ML-02-210 | 204, 210 |  |
| PC-E03-02 | hidrociclones | T27-E03-02 | **Sí, en ambos** | CY-02-209, CY-02-213 | 209, 213, OB-213 |  |
| PC-E03-03 | bomba de pulpa | T27-E03-03 | **Sí, en ambos** | PU-02-207, PU-02-211, PMP-201A, PMP-201B | 207, 211 | registros: FC-E02-001 (FC) |
| PC-E03-04 | sumidero | T27-E03-04 | **Sí, en ambos** | BX-02-201, BX-02-202 | 227A | parte por analogía |
| PC-E03-05 | instrumentación de densidad | T27-E03-05 | **Sí, solo PBO-500** | FC-E02-003 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E02-003 (FC) |
| PC-E03-06 | Muestreador de rebose | Nuevo conceptual | **Sí, solo PBO-500** | SP-201 | — | registros: FC-E02-004 (FC) |

## PC-E04 — Prelixiviación PRELIX

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E04-01 | Reactores de acondicionamiento | T27-E04-01 | **Sí, en ambos** | PRE-01, PRE-02, PRE-03, PRE-04, TK-03-300, AGT-301 y 1 más | PL-1, PL-2 | parte por analogía; registros: FC-E03-003 (FC) |
| PC-E04-02 | instrumentación | T27-E04-02 | **Sí, solo PBO-500** | FC-E03-002 (FC), FC-E03-005 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E03-002 (FC), FC-E03-005 (FC) |
| PC-E04-03 | contención | T27-E04-03 | **No desarrollado** | — | — |  |
| PC-E04-04 | Sistema de monitoreo ambiental | Nuevo conceptual | **No desarrollado** | — | — |  |
| PC-E04-05 | muestreador de pulpa | Nuevo conceptual | **Sí, en ambos** | SP-301 | SP-301 | registros: FC-E03-004 (FC) |

## PC-E05 — Lixiviación y adsorción CIL

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E05-01 | Reactores CIL | T27-E05-01 | **Sí, en ambos** | CIL-01, CIL-02, CIL-03, CIL-04, CIL-05, CIL-06 y 2 más | 221-1, 221-2, 221-3, 221-4, 221-5 |  |
| PC-E05-02 | agitadores | T27-E05-02 | **Sí, solo PBO-500** | AGT-CIL-01, AGT-CIL-02, AGT-CIL-03, AGT-CIL-04, AGT-CIL-05, AGT-CIL-06 | — | en el gemelo CIL el agitador va modelado dentro de cada tanque 221 (22 kW, doble impulsor); registros: FC-E04-004 (FC), DIF-CIL-01 (C6), DIF-CIL-02 (C6), DIF-CIL-03 (C6) y 3 más |
| PC-E05-03 | cribas interetapa | T27-E05-03 | **Sí, en ambos** | SCR-CIL-01, SCR-CIL-02, SCR-CIL-03, SCR-CIL-04, SCR-CIL-05 | 223 | registros: FC-E04-003 (FC) |
| PC-E05-04 | bombas | T27-E05-04 | **Sí, en ambos** | PMP-301A, PMP-301B | 227B | parte por analogía |
| PC-E05-05 | instrumentación | T27-E05-05 | **Sí, en ambos** | FC-E04-005 (FC) | AP-301, AP-303, AP-305, PA-301 | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E04-005 (FC) |
| PC-E05-06 | Criba de seguridad de carbón | Nuevo conceptual | **Sí, en ambos** | SC-04-402 | 216-2 | registros: SCR-406 (C6) |
| PC-E05-07 | sistema de transferencia de carbón | Nuevo conceptual | **Sí, en ambos** | TR-CIL-01, TR-CIL-02, TR-CIL-03, TR-CIL-04, TR-CIL-05, CT-04-403 | 224 |  |
| PC-E05-08 | muestreador de pulpa | Nuevo conceptual | **Sí, solo PBO-500** | FC-E04-002 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E04-002 (FC), SP-CIL-00 (C6), SP-CIL-01 (C6), SP-CIL-02 (C6) y 4 más |

## PC-E06 — Separación y preparación de carbón cargado

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E06-01 | Criba de recuperación | Nuevo conceptual | **Sí, en ambos** | SC-04-401 | 216-3 |  |
| PC-E06-02 | recipiente de carbón cargado | Nuevo conceptual | **Sí, en ambos** | TK-CAR-101, WIT-CAR-101 | TK-001 | parte por analogía; registros: FC-E04-001 (FC), FC-E05-001 (FC) |
| PC-E06-03 | sistema de transferencia | Nuevo conceptual | **Sí, en ambos** | P-CAR-101, P-RW-P | P-216, P-001 | parte por analogía |
| PC-E06-04 | módulo de lavado de carbón segregado | Nuevo conceptual | **Sí, en ambos** | WS-05-501, P-AW-101, TK-AW-101, TK-AW-ST-P, TK-RW-101 | 400-P-003, 400-P-004, 400-P-005, 400-TK-003, RIO-401, 400-P-002 y 2 más | parte por analogía |
| PC-E06-05 | contención | Nuevo conceptual | **Sí, en ambos** | SMP-P0-01 | PA-401, SU-402 |  |

## PC-E07 — Elución Zadra a presión controlada

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E07-01 | Módulo de elución | T18-E01-01 | **Sí, en ambos** | PU-05-505, PK-05-301, FL-EL-101 | P-401, SK-401, SP-401, F-001 | parte por analogía |
| PC-E07-02 | columnas | T18-E01-02 | **Sí, en ambos** | CL-05-502 | 301 |  |
| PC-E07-03 | intercambiador | T18-E01-03 | **Sí, en ambos** | HT-05-504, HX-05-503, CD-101, CL-01, CWS-101 | E-001, HE-001 | parte por analogía |
| PC-E07-04 | instrumentación | T18-E01-04 | **Sí, solo PBO-500** | FC-E05-004 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E05-004 (FC) |
| PC-E07-05 | Sistema de protección de presión | Nuevo conceptual | **Sí, solo PBO-500** | PSV-EL-P | — | registros: FC-E05-003 (FC) |
| PC-E07-06 | sistema de control independiente | Nuevo conceptual | **Sí, solo PBO-500** | CP-301, HMI-101, PLC-101 | — |  |
| PC-E07-07 | recipiente de solución | Nuevo conceptual | **Sí, en ambos** | TK-BR-101, TK-EL-101, TK-PR-101 | 400-TK-005 |  |
| PC-E07-08 | contención | Nuevo conceptual | **Sí, en ambos** | P-SMP-101 | SU-401 | registros: FC-E05-002 (FC) |

## PC-E08 — Electroobtención

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E08-01 | Celdas | T18-E02-01 | **Sí, en ambos** | EW-05-506, ANO-101, CAT-101 | EW-001 |  |
| PC-E08-02 | rectificador | T18-E02-02 | **Sí, en ambos** | RC-05-507 | RT-001 | registros: FC-E05-005 (FC) |
| PC-E08-03 | tanque | T18-E02-03 | **Sí, solo PBO-500 · por analogía** | P-EW-101 | — |  |
| PC-E08-04 | ventilación | T18-E02-04 | **Sí, en ambos** | CAB-EW-101, GD-EL-P | EF-401 | parte por analogía |
| PC-E08-05 | filtros | T18-E02-05 | **Sí, solo PBO-500 · por analogía** | FT-101 | — |  |
| PC-E08-06 | Sistema de recolección de producto | Nuevo conceptual | **Sí, solo PBO-500** | WSH-EW-101 | — | registros: FC-E06-001 (FC) |

## PC-E09 — Regeneración y retorno de carbón

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E09-01 | Horno de regeneración | T18-E03-01 | **Sí, en ambos** | KL-05-508 | K-501, CP-501, SG-501 | parte por analogía |
| PC-E09-02 | enfriador | T18-E03-02 | **Sí, en ambos** | QUENCH-101 | QT-501 |  |
| PC-E09-03 | criba | T18-E03-03 | **Sí, en ambos** | SCR-CAR-201, TK-FIN-101 | FS-501 | parte por analogía |
| PC-E09-04 | transportador | T18-E03-04 | **Sí, en ambos** | P-CAR-201 | MR-901 | parte por analogía |
| PC-E09-05 | Sistema de desaguado | Nuevo conceptual | **Sí, en ambos** | HOP-101, SCR-102 | SU-501, DS-501, TK-004 |  |
| PC-E09-06 | recipiente de carbón regenerado | Nuevo conceptual | **Sí, en ambos** | TK-CAR-201, TK-FRESH-101 | RC-501, AT-901 | parte por analogía |
| PC-E09-07 | control de emisiones | Nuevo conceptual | **Sí, solo PBO-500** | FC-E05-006 (FC) | — | en PBO-500 solo como registro funcional modelado en 3D; registros: FC-E05-006 (FC) |

## PC-E10 — Acondicionamiento de relaves y recuperación de agua

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E10-01 | Espesador | T27-E06-01 | **Sí, solo PBO-500** | 700-SC-001, 700-TH-001 | — | parte por analogía |
| PC-E10-02 | filtro | T27-E06-02 | **Sí, en ambos** | FP-07-404A, FP-07-404B, HC-726-P, SCR-727-P | 404-1, 404-2 | parte por analogía; registros: FC-E07-001 (FC) |
| PC-E10-03 | bombas | T27-E06-03 | **Sí, en ambos** | 700-BR-001, 700-BR-002, 700-PP-001, 700-WP-001, SMP-720-P | 402, 503, 501-1, 501-2, 502 | parte por analogía; registros: FC-E07-002 (FC) |
| PC-E10-04 | tanque de agua recuperada | T27-E06-04 | **Sí, en ambos** | 700-WT-001, FTK-716-P, TK-08-801 | 406 | parte por analogía; registros: FC-E07-003 (FC) |
| PC-E10-05 | instalación de relaves | T27-E06-05 | **Sí, en ambos** | CV-717-P, TSF-718-P | 405-1, 405-2 | parte por analogía; registros: FC-E07-004 (FC) |
| PC-E10-06 | Módulo de tratamiento de efluentes | Nuevo conceptual | **Sí, en ambos** | DT-07-701, TK-07-702, 700-AG-001, 700-BL-001, 700-DIF-001, DRN-719-P y 6 más | DTX-1, DTX-2, TK-601, RS-601, 401 | parte por analogía |
| PC-E10-07 | muestreador de descarga | Nuevo conceptual | **Sí, en ambos** | SP-701, SP-702, SP-703, SP-704, LAB-722-P, QW-813-P | SP-382 | parte por analogía |
| PC-E10-08 | monitoreo ambiental | Nuevo conceptual | **Sí, solo PBO-500** | GEO-724-P | — |  |

## PC-E11 — Servicios transversales

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E11-01 | Subestación | T27-E07-01 | **Sí, en ambos** | 900-ER-001, 900-MET-001, 900-PF-001, 900-SG-001, 900-SPD-001, 900-SS-001 y 1 más | SE-001 |  |
| PC-E11-02 | MCC | T27-E07-02 | **Sí, en ambos** | CCM-EL-101, CCM-725-P, 900-CAB-001, 900-MDB-001, 900-VFD-001, MCC-09-901 | DB-401, BC-401, 208, 212, 403 | parte por analogía |
| PC-E11-03 | PLC/SCADA | T27-E07-03 | **Sí, solo PBO-500** | INS-723-P, IA-817-P, HIS-09-904, DT-901, PLC-09-902 | — | registros: FC-E06-005 (FC), FC-E07-005 (FC) |
| PC-E11-04 | laboratorio | T27-E07-04 | **Sí, en ambos** | LAB-608, LB-818-P, LIMS-09-903, LAB-09-905 | LAB-01 | parte por analogía |
| PC-E11-05 | taller | T27-E07-05 | **Sí, solo PBO-500** | 900-WS-001 | — | registros: FC-E02-005 (FC) |
| PC-E11-06 | sistemas de emergencia | T27-E07-06 | **Sí, en ambos** | UPS-101, SF-816-P, 900-ATS-001, 900-BAT-001, 900-FH-001, 900-FP-001 y 6 más | SIS-701, SIS-702, SIS-703, AP-701, GE-001 | parte por analogía; registros: FC-E01-005 (FC) |
| PC-E11-07 | Red de agua industrial | Nuevo conceptual | **Sí, en ambos** | TK-08-802, FIT-801, PMP-801A, PMP-801B, HD-812-P, RW-808-P y 11 más | TK-FW, 504, TK-PW | parte por analogía; registros: FC-E02-002 (FC) |
| PC-E11-08 | ventilación | Nuevo conceptual | **Sí, solo PBO-500** | 900-VE-001 | — |  |
| PC-E11-09 | gestión de reactivos segregada | Nuevo conceptual | **Sí, en ambos** | DOS-401, FL-714-P, RD-08-804, SYS-804, SYS-805, SYS-806 y 19 más | LS-301, NA-701, 214, 215, NA-401, 225 y 5 más |  |
| PC-E11-10 | sistema de comunicaciones | Nuevo conceptual | **Sí, solo PBO-500** | 900-NET-001 | — |  |

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)

| TAG | Activo | Origen | ¿Desarrollado? | Unidades en PBO-500 | Unidades en gemelo CIL | Observaciones |
|---|---|---|---|---|---|---|
| PC-E12-01 | Horno | T18-E04-01 | **Sí, en ambos** | FN-06-601, PK-06-302, BAS-302-P, CRU-604, DRY-601, MIX-603 y 3 más | 302 | parte por analogía; registros: FC-E06-002 (FC) |
| PC-E12-02 | extracción localizada | T18-E04-02 | **Sí, en ambos** | EV-06-602, BIN-606, FAN-103, GAS-609-P, HOOD-607, SC-102 y 2 más | SCR-401 | parte por analogía; registros: FC-E06-003 (FC) |
| PC-E12-03 | moldes | T18-E04-03 | **Sí, solo PBO-500** | MOL-605, TONG-302-P | — |  |
| PC-E12-04 | báscula | T18-E04-04 | **Sí, solo PBO-500** | WIT-06-603, BAL-602 | — | registros: FC-E06-004 (FC) |
| PC-E12-05 | bóveda | T18-E04-05 | **Sí, en ambos** | SEC-101, VLT-101 | SEC-401 |  |

## Equipos de los gemelos sin posición PC

Estos equipos ya están modelados, pero ninguna de las 79 posiciones los cubre. Es la decisión D-09 del plan maestro R01.

| Etapa propuesta | Equipos (TAG PBO-500 / gemelo CIL) |
|---|---|
| PC-E04-ND | Criba de desbaste (SC-03-301); Bombas de descarga del espesador (220); Contenedor de astillas con losa, rampa de retiro y drenaje (SK-301); Espesador de cabeza, opción (THK-301) |
| PC-E11-ND | Compresor aire instrumentos (CA-101); Aire de servicio del filtro (AIR-728-P); Sistema aire/O₂ (800-O2-001); Compresor central, secador y pulmón de aire (AIR-901); Compresor de aire instrumental (900-AC-001); Filtros, separadores y drenaje (900-AF-001); Colector aire instrumental (900-AH-001); Recipiente aire comprimido (900-AR-001); Sopladores aire proceso · 900-BL-001 (900-BL-001); Sopladores aire proceso · 900-BL-002 (900-BL-002); Secador de aire (900-DR-001) |
| PC-E12-ND | Equipo auxiliar de oxicorte (OXA-302-P); Bombas resistentes a ácido (P-AC-302-P); Placas eléctricas (PLT-302-P); Bomba de titanio (PTI-302-P); Reactor revestido en titanio (RG-302-P); Tanque pulmón de gas (T-GAS-302-P); Tanques para ácido (TK-AC-302-P); Tanques elevados PPR (TKE-302-P); Tanque inclinado PPR (TKS-302-P); Grupo de inyección de agua para vacío (VAC-302-P); Utillaje y placas eléctricas de Etapa 06 (HER-302-P); Destiladores eléctricos (DST-101) |

Fuentes: PC_ACT_R00 y PC_TECNOLOGIA_R00 (Drive «tecnología prelix+cil»); GEMELO_DIGITAL_3D_PBO500_R05.html; Gemelo digital 3D · Planta CIL 500 t/d. Correspondencias según PC_GD_UNIDADES_R01.
