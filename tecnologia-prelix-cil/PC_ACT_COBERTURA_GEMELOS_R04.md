# Cobertura de las 79 posiciones PC en el gemelo

**Código:** PC-GD-COB-001 · **Revisión:** R04 · 11-12-2026. Sustituye a R03 tras la revisión de interconexiones: corrige la tolva PC-E01-02, completa el lazo de 8 tanques CIL y agrega el número de interconexiones de cada posición ([PC_INTERCONEXIONES_R00](PC_INTERCONEXIONES_R00.md)).

CSV: [PC_ACT_COBERTURA_GEMELOS_R04.csv](PC_ACT_COBERTURA_GEMELOS_R04.csv). Las 79 posiciones tienen unidad; todas tienen al menos una interconexión salvo las que se indican con 0.

| TAG | Activo | Unidades | TAG PBO-500 | TAG gemelo CIL | Interconexiones | Observaciones |
|---|---|---|---|---|---|---|
| PC-E01-01 | Patio ROM | 1 | FC-E01-002 | — | 3 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E01-02 | tolva | 2 | FC-E01-001 · FDR-201 (tolva de finos) | TF-001 | 6 | R04: U01 = tolva de recepción ROM FC-E01-001 (antes registro funcional); U02 = tolva de finos, parte de FDR-201 (≡ TF-001 del gemelo CIL) |
| PC-E01-03 | alimentador | 2 | FE-01-101 · FDR-201 | 101 · 201 | 7 | analogías confirmadas (A-09) |
| PC-E01-04 | báscula | 2 | WIT-01-001 · WIT-02-203 | 203 | 6 | analogías confirmadas (A-09) |
| PC-E01-05 | Muestreador de alimentación | 1 | SP-101 | — | 1 | — |
| PC-E02-01 | Trituradora primaria | 1 | CR-01-102 | 102 | 2 | estudio de detalle 3D en gemelo CIL |
| PC-E02-02 | trituradora secundaria | 2 | CR-01-103 · CR-01-104 | 103 · 104 | 4 | estudio de detalle 3D en gemelo CIL; analogías confirmadas (A-09) |
| PC-E02-03 | criba | 1 | SC-01-105 | 105 | 4 | estudio de detalle 3D en gemelo CIL |
| PC-E02-04 | transportador | 7 | CV-01-106 · CV-01-107 · CV-01-108 | 106 · 107 · 108 · 110 · 202 · 205 · 206 | 12 | analogías confirmadas (A-09); R04: 110 y 202 son equivalencias de CV-01-107 y de la correa de FDR-201 (no se dibujan); 205 y 206 son alternativa (ruta CIL) |
| PC-E02-05 | detector de metales | 1 | MG-01-109 | 109 | 2 | — |
| PC-E02-06 | Colector de polvo | 2 | DC-101 | DC-101 · DC-102 | 3 | R04: DC-102 es alternativa (ruta CIL) |
| PC-E03-01 | Molino | 2 | ML-02-204 · ML-02-210 | 204 · 210 | 11 | — |
| PC-E03-02 | hidrociclones | 3 | CY-02-209 · CY-02-213 | 209 · 213 · OB-213 | 12 | — |
| PC-E03-03 | bomba de pulpa | 4 | PU-02-207 · PU-02-211 · PMP-201A · PMP-201B | 207 · 211 | 14 | — |
| PC-E03-04 | sumidero | 3 | BX-02-201 · BX-02-202 | 227A | 14 | analogías confirmadas (A-09) |
| PC-E03-05 | instrumentación de densidad | 1 | FC-E02-003 | — | 2 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E03-06 | Muestreador de rebose | 1 | SP-201 | — | 2 | — |
| PC-E04-01 | Reactores de acondicionamiento | 7 | PRE-01 · PRE-02 · PRE-03 · PRE-04 · TK-03-300 · AGT-301 · BX-301 | PL-1 · PL-2 | 46 | analogías confirmadas (A-09) |
| PC-E04-02 | instrumentación | 2 | FC-E03-002 · FC-E03-005 | — | 2 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E04-03 | contención | 1 | — | — | 1 | — |
| PC-E04-04 | Sistema de monitoreo ambiental | 1 | — | — | 1 | — |
| PC-E04-05 | muestreador de pulpa | 1 | SP-301 | SP-301 | 2 | — |
| PC-E05-01 | Reactores CIL | 8 | CIL-01 · CIL-02 · CIL-03 · CIL-04 · CIL-05 · CIL-06 · CIL-07 · CIL-08 | 221-1 · 221-2 · 221-3 · 221-4 · 221-5 | 61 | — |
| PC-E05-02 | agitadores | 8 | AGT-CIL-01 · AGT-CIL-02 · AGT-CIL-03 · AGT-CIL-04 · AGT-CIL-05 · AGT-CIL-06 · AGT-CIL-07 · AGT-CIL-08 | — | 24 | en el gemelo CIL el agitador va modelado dentro de cada tanque 221 (22 kW, doble impulsor); R04: AGT-CIL-07/08 agregados para el lazo de 8 tanques |
| PC-E05-03 | cribas interetapa | 7 | SCR-CIL-01 · SCR-CIL-02 · SCR-CIL-03 · SCR-CIL-04 · SCR-CIL-05 · SCR-CIL-06 · SCR-CIL-07 | 223 | 14 | R04: SCR-CIL-06/07 agregados para el lazo de 8 tanques |
| PC-E05-04 | bombas | 3 | PMP-301A · PMP-301B | 227B | 17 | analogías confirmadas (A-09) |
| PC-E05-05 | instrumentación | 4 | — | AP-301 · AP-303 · AP-305 · PA-301 | 22 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E05-06 | Criba de seguridad de carbón | 1 | SC-04-402 | 216-2 | 4 | — |
| PC-E05-07 | sistema de transferencia de carbón | 9 | TR-CIL-01 · TR-CIL-02 · TR-CIL-03 · TR-CIL-04 · TR-CIL-05 · CT-04-403 · TR-CIL-06 · TR-CIL-07 · TR-CIL-08 | 224 | 24 | R04: TR-CIL-06/07/08 agregados para el lazo de 8 tanques |
| PC-E05-08 | muestreador de pulpa | 1 | FC-E04-002 | — | 1 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E06-01 | Criba de recuperación | 1 | SC-04-401 | 216-3 | 6 | — |
| PC-E06-02 | recipiente de carbón cargado | 2 | TK-CAR-101 · WIT-CAR-101 | TK-001 | 8 | analogías confirmadas (A-09) |
| PC-E06-03 | sistema de transferencia | 2 | P-CAR-101 · P-RW-P | P-216 · P-001 | 13 | analogías confirmadas (A-09) |
| PC-E06-04 | módulo de lavado de carbón segregado | 10 | WS-05-501 · P-AW-101 · TK-AW-101 · TK-AW-ST-P · TK-RW-101 | 400-P-003 · 400-P-004 · 400-P-005 · 400-TK-003 · RIO-401 · 400-P-002 · C-002 · TK-002 | 31 | analogías confirmadas (A-09) |
| PC-E06-05 | contención | 2 | SMP-P0-01 | PA-401 · SU-402 | 8 | — |
| PC-E07-01 | Módulo de elución | 5 | PU-05-505 · PK-05-301 · FL-EL-101 | P-401 · SK-401 · SP-401 · F-001 | 8 | analogías confirmadas (A-09) |
| PC-E07-02 | columnas | 1 | CL-05-502 | 301 | 9 | — |
| PC-E07-03 | intercambiador | 5 | HT-05-504 · HX-05-503 · CD-101 · CL-01 · CWS-101 | E-001 · HE-001 | 18 | analogías confirmadas (A-09) |
| PC-E07-04 | instrumentación | 1 | FC-E05-004 | — | 1 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E07-05 | Sistema de protección de presión | 1 | PSV-EL-P | — | 2 | — |
| PC-E07-06 | sistema de control independiente | 3 | CP-301 · HMI-101 · PLC-101 | — | 12 | — |
| PC-E07-07 | recipiente de solución | 3 | TK-BR-101 · TK-EL-101 · TK-PR-101 | 400-TK-005 | 13 | — |
| PC-E07-08 | contención | 1 | P-SMP-101 | SU-401 | 4 | — |
| PC-E08-01 | Celdas | 3 | EW-05-506 · ANO-101 · CAT-101 | EW-001 | 11 | — |
| PC-E08-02 | rectificador | 1 | RC-05-507 | RT-001 | 4 | — |
| PC-E08-03 | tanque | 1 | P-EW-101 | — | 2 | — |
| PC-E08-04 | ventilación | 2 | CAB-EW-101 · GD-EL-P | EF-401 | 3 | analogías confirmadas (A-09) |
| PC-E08-05 | filtros | 1 | FT-101 | — | 7 | — |
| PC-E08-06 | Sistema de recolección de producto | 1 | WSH-EW-101 | — | 3 | — |
| PC-E09-01 | Horno de regeneración | 3 | KL-05-508 | K-501 · CP-501 · SG-501 | 10 | analogías confirmadas (A-09) |
| PC-E09-02 | enfriador | 1 | QUENCH-101 | QT-501 | 5 | — |
| PC-E09-03 | criba | 2 | SCR-CAR-201 · TK-FIN-101 | FS-501 | 8 | analogías confirmadas (A-09) |
| PC-E09-04 | transportador | 2 | P-CAR-201 | MR-901 | 4 | analogías confirmadas (A-09) |
| PC-E09-05 | Sistema de desaguado | 3 | HOP-101 · SCR-102 | SU-501 · DS-501 · TK-004 | 11 | — |
| PC-E09-06 | recipiente de carbón regenerado | 2 | TK-CAR-201 · TK-FRESH-101 | RC-501 · AT-901 | 5 | analogías confirmadas (A-09) |
| PC-E09-07 | control de emisiones | 1 | FC-E05-006 | — | 1 | en PBO-500 solo como registro funcional modelado en 3D |
| PC-E10-01 | Espesador | 2 | 700-SC-001 · 700-TH-001 | — | 9 | analogías confirmadas (A-09) |
| PC-E10-02 | filtro | 4 | FP-07-404A · FP-07-404B · HC-726-P · SCR-727-P | 404-1 · 404-2 | 6 | analogías confirmadas (A-09) |
| PC-E10-03 | bombas | 5 | 700-BR-001 · 700-BR-002 · 700-PP-001 · 700-WP-001 · SMP-720-P | 402 · 503 · 501-1 · 501-2 · 502 | 18 | analogías confirmadas (A-09) |
| PC-E10-04 | tanque de agua recuperada | 3 | TK-08-801 · 700-WT-001 · FTK-716-P | 406 | 10 | analogías confirmadas (A-09) |
| PC-E10-05 | instalación de relaves | 2 | CV-717-P · TSF-718-P | 405-1 · 405-2 | 8 | analogías confirmadas (A-09) |
| PC-E10-06 | Módulo de tratamiento de efluentes | 12 | DT-07-701 · TK-07-702 · WT-08-803 · 700-AG-001 · 700-BL-001 · 700-DIF-001 · 800-SO2-001 · DRN-719-P · DT-RQ-715-P · EQ-712-P · RET-721-P · SV-815-P | DTX-1 · DTX-2 · TK-601 · RS-601 · 401 | 48 | analogías confirmadas (A-09) |
| PC-E10-07 | muestreador de descarga | 6 | SP-701 · SP-702 · SP-703 · SP-704 · LAB-722-P · QW-813-P | SP-382 | 14 | analogías confirmadas (A-09) |
| PC-E10-08 | monitoreo ambiental | 1 | GEO-724-P | — | 2 | — |
| PC-E11-01 | Subestación | 7 | 900-ER-001 · 900-MET-001 · 900-PF-001 · 900-SG-001 · 900-SPD-001 · 900-SS-001 · 900-TR-001 | SE-001 | 11 | — |
| PC-E11-02 | MCC | 7 | 900-CAB-001 · 900-MDB-001 · 900-VFD-001 · CCM-725-P · MCC-09-901 · CCM-EL-101 | DB-401 · BC-401 · 208 · 212 · 403 | 46 | analogías confirmadas (A-09) |
| PC-E11-03 | PLC/SCADA | 5 | HIS-09-904 · DT-901 · IA-817-P · INS-723-P · PLC-09-902 | — | 14 | — |
| PC-E11-04 | laboratorio | 4 | LIMS-09-903 · LAB-09-905 · LAB-608 · LB-818-P | LAB-01 | 9 | analogías confirmadas (A-09) |
| PC-E11-05 | taller | 1 | 900-WS-001 | — | 2 | — |
| PC-E11-06 | sistemas de emergencia | 12 | 900-ATS-001 · 900-BAT-001 · 900-FH-001 · 900-FP-001 · 900-FP-002 · 900-FU-001 · 900-FW-001 · 900-GEN-001 · 900-LT-001 · 900-UPS-001 · SF-816-P · UPS-101 | GE-001 · SIS-701 · SIS-702 · SIS-703 · AP-701 | 23 | analogías confirmadas (A-09) |
| PC-E11-07 | Red de agua industrial | 17 | TK-08-802 · FIT-801 · PMP-801A · PMP-801B · 900-CW-001 · 900-DRN-001 · 900-PW-001 · 900-PW-002 · 900-PW-003 · 900-PW-004 · 900-SAN-001 · 900-SW-001 · HD-812-P · RW-808-P · TK-809-P · WP-811-P · WT-810-P | TK-FW · 504 · TK-PW | 71 | analogías confirmadas (A-09) |
| PC-E11-08 | ventilación | 1 | 900-VE-001 | — | 1 | — |
| PC-E11-09 | gestión de reactivos segregada | 25 | RD-08-804 · DOS-401 · SYS-804 · SYS-805 · SYS-806 · SYS-807 · 800-CN-001 · 800-DB-001 · 800-DB-002 · 800-DB-003 · 800-DB-004 · 800-DB-005 · 800-DB-006 · 800-DB-007 · 800-DB-008 · 800-DB-009 · 800-DB-010 · 800-DB-011 · 800-FL-001 · 800-FL-002 · 800-LM-001 · 800-LM-002 · 800-ST-001 · CT-814-P · FL-714-P | LS-301 · NA-701 · 214 · 215 · NA-401 · 225 · 226 · 219 · 218 · ST-701 · SU-701 | 54 | — |
| PC-E11-10 | sistema de comunicaciones | 1 | 900-NET-001 | — | 1 | — |
| PC-E12-01 | Horno | 9 | FN-06-601 · PK-06-302 · BAS-302-P · CRU-604 · DRY-601 · MIX-603 · MUF-302-P · POT-302-P · IND-101 | 302 | 17 | analogías confirmadas (A-09) |
| PC-E12-02 | extracción localizada | 8 | EV-06-602 · BIN-606 · FAN-103 · GAS-609-P · HOOD-607 · SC-102 · VENT-AX-302-P · VENT-TI-302-P | SCR-401 | 22 | analogías confirmadas (A-09) |
| PC-E12-03 | moldes | 2 | MOL-605 · TONG-302-P | — | 2 | — |
| PC-E12-04 | báscula | 2 | WIT-06-603 · BAL-602 | — | 4 | — |
| PC-E12-05 | bóveda | 2 | SEC-101 · VLT-101 | SEC-401 | 2 | — |
