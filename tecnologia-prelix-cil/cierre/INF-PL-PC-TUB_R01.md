# Registro de líneas de proceso · INF-PL-PC-TUB

**Código:** INF-PL-PC-TUB-001 · **Revisión:** R01 · 11-12-2026 · Sustituye a R00, que se conserva.

Reúne las **114 líneas** del gemelo CIL y resuelve cada extremo en una unidad PC del registro R04. R01 sale de la revisión de interconexiones ([PC_INTERCONEXIONES_R00](../PC_INTERCONEXIONES_R00.md)): **22 líneas tenían un extremo en la unidad equivocada** y se corrigen; en otras 32 se precisa el extremo, que en R00 terminaba en un cabezal o en un grupo de posiciones. Las líneas retiradas por D-02 pasan de 6 a 9.

Estados: Resuelta 101 · Retirada 9 · Interna del equipo 4. «Interna del equipo» es una línea cuyos dos extremos quedan dentro de la misma unidad PC (por ejemplo, la succión de una bomba del mismo paquete).

CSV: [INF-PL-PC-TUB_R01.csv](INF-PL-PC-TUB_R01.csv). La columna «IC» da el ID de la fila de PC-IC-001 donde aparece la línea.

| Línea | Fluido | DN | Desde | Hacia | Estado | IC | Cambio respecto de R00 |
|---|---|---|---|---|---|---|---|
| `300-SL-001-150-A1` | Pulpa | 150 | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (i | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Resuelta | IC-032 | Corregido: PC-E03-02-U01 → PC-E03-02-U03.  |
| `300-CN-001-025-D1` | Reactivo | 25 | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Resuelta | IC-421 | — |
| `300-AL-001-125-C1` | Aire de proceso | 125 | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en  | Resuelta | IC-453 | Precisado: 300-AL-003 → PC-E05-05-U04.  |
| `300-AL-002-125-C1` | Aire de proceso | 125 | PC-E11-11-U08 · Sopladores aire proceso · 900-BL-002 [900-BL | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en  | Resuelta | IC-454 | Corregido: PC-E11-11-U07 → PC-E11-11-U08. Precisado: 300-AL-003 → PC-E05-05-U04.  |
| `300-AL-003-150-C1` | Aire de proceso | 150 | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en  | Resuelta | IC-453 | Precisado: — → PC-E05-05-U04.  |
| `300-LM-001-025-A1` | Cal (lechada) | 25 | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Resuelta | IC-408 | — |
| `300-LM-002-040-A1` | Cal (lechada) | 40 | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Interna del equipo | — | Precisado: — → PC-E11-09-U02.  |
| `300-PW-004-025-A1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Resuelta | IC-403 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `300-SL-005-100-A1` | Pulpa | 100 | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Resuelta | IC-145 | — |
| `300-CS-015-100-B1` | Carbón | 100 | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Resuelta | IC-147 | — |
| `300-CS-006-080-B1` | Carbón | 80 | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Resuelta | IC-151 | — |
| `300-SL-006-150-A1` | Pulpa | 150 | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Resuelta | IC-096 | Corregido: PC-E05-01-U05 → PC-E05-01-U08.  |
| `300-SL-007-150-A1` | Pulpa | 150 | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Resuelta | IC-135 | — |
| `300-PW-001-050-A1` | Agua de proceso | 50 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Resuelta | IC-395 | — |
| `300-PW-002-025-A1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Resuelta | IC-397 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `300-PW-003-025-A1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Resuelta | IC-396 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `300-GW-002-025-A1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Resuelta | IC-398 | Precisado: 300-PW-001 → PC-E11-07-U16. Precisado: — → PC-E06-03-U01.  |
| `300-SL-009-050-A1` | Pulpa | 50 | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de conten | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Resuelta | IC-117 | Corregido: PC-E03-03-U02 → PC-E05-04-U03. Corregido: PC-E05-01-U05 → PC-E05-01-U01.  |
| `500-CS-007-050-H1` | Carbón | 50 | PC-E09-04-U02 · Eductor/transferencia retorno [P-CAR-201] | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Resuelta | IC-229 | Corregido: PC-E09-06-U01 → PC-E09-04-U02. Corregido: PC-E05-01-U05 → PC-E05-01-U08.  |
| `300-CS-001-100-B1` | Carbón | 100 | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Resuelta | IC-073 | — |
| `4"-CS-405-R1` | Carbón | 100 | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Resuelta | IC-148 | Corregido: PC-E06-02-U01 → PC-E06-03-U01.  |
| `3"-CS-409-R1` | Carbón | 80 | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | Resuelta | IC-153 | Corregido: PC-E06-02-U01 → PC-E06-03-U01.  |
| `3"-CS-447-R1` | Carbón | 80 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-50 | Resuelta | IC-164 | — |
| `400-CS-002-080-R1` | Carbón | 80 | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-50 | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | Resuelta | IC-178 | — |
| `400-CS-003-080-H1` | Carbón | 80 | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | PC-E09-05-U02 · Tolva carbón [HOP-101] | Resuelta | IC-234 | — |
| `2"-HA-440-P1` | Ácido | 50 | PC-E06-04-U07 · Transferencia de servicio de lavado [P-AW-10 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | Resuelta | IC-163 | — |
| `3"-WD-446-P1` | Ácido | 80 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | PC-E06-04-U05 · Tanque de neutralización del lavado ácido co | Resuelta | IC-165 | — |
| `3"-WD-445-P1` | Ácido | 80 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | PC-E06-04-U05 · Tanque de neutralización del lavado ácido co | Resuelta | IC-165 | Corregido: PC-E05-05-U04 → PC-E06-04-U08.  |
| `2"-HA-444-P1` | Ácido | 50 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | PC-E06-04-U09 · Almacenamiento segregado de servicio de lava | Resuelta | IC-166 | Corregido: PC-E05-05-U04 → PC-E06-04-U08.  |
| `1"-HC-441-P1` | Ácido | 25 | PC-E11-09-U23 · Almacenamiento seguro reactivos [800-ST-001] | PC-E06-04-U02 · Bomba dosificadora de HCl 32 % [400-P-003] | Resuelta | IC-436 | Precisado: PC-E12-06 / PC-E11-09 → PC-E11-09-U23. Corregido: PC-E06-04-U09 → PC-E06-04-U02.  |
| `3"-WC-443-C1` | Agua de proceso | 80 | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | Resuelta | IC-155 | Corregido: PC-E06-04-U09 → PC-E06-04-U08.  |
| `2"-WN-448-H1` | Agua de proceso | 50 | PC-E06-04-U04 · Bomba vertical de descarga del agua neutrali | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Resuelta | IC-160 | — |
| `1-1/2"-WD-451-P1` | Ácido | 40 | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | PC-E06-04-U05 · Tanque de neutralización del lavado ácido co | Resuelta | IC-173 | — |
| `4"-VG-450-P1` | Gases y venteos | 100 | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-10 | PC-E12-02-U06 · Depurador de gases [SC-102] | Resuelta | IC-167 | Corregido: PC-E06-04-U09 → PC-E06-04-U08.  |
| `400-EL-001-050-S1` | Solución de elución | 50 | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Resuelta | IC-196 | Corregido: PC-E07-03-U02 → PC-E07-01-U01.  |
| `400-EL-002-050-S1` | Solución de elución | 50 | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | PC-E07-01-U05 · Filtro de protección [FL-EL-101] | Resuelta | IC-175 | Corregido: PC-E07-03-U02 → PC-E07-01-U01.  |
| `400-EL-003-050-S1` | Solución de elución | 50 | PC-E07-01-U05 · Filtro de protección [FL-EL-101] | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Resuelta | IC-176 | — |
| `400-EL-004-050-S2` | Solución de elución | 50 | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | Resuelta | IC-184 | — |
| `400-EL-005-050-S2` | Solución de elución | 50 | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-50 | Resuelta | IC-183 | — |
| `400-EL-006-050-S2` | Solución de elución | 50 | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-50 | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Resuelta | IC-179 | — |
| `400-EL-007-050-S1` | Solución de elución | 50 | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Resuelta | IC-186 | — |
| `400-EL-008-050-S1` | Solución de elución | 50 | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Resuelta | IC-202 | — |
| `400-EL-009-050-S1` | Solución de elución | 50 | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Resuelta | IC-200 | Precisado: — → PC-E08-01-U01. Corregido: PC-E07-03-U02 → PC-E07-01-U01.  |
| `1"-CN-453-S1` | Reactivo | 25 | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Resuelta | IC-417 | — |
| `1"-NA-452-S1` | Reactivo | 25 | PC-E11-09-U06 · Reactivos de elución y acondicionamiento [SY | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Resuelta | IC-416 | — |
| `400-GV-001-050-S1` | Gases y venteos | 50 | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Atmósfera | Resuelta | IC-204 | Precisado: — → Atmósfera.  |
| `400-GV-002-050-S1` | Gases y venteos | 80 | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-50 | Atmósfera | Resuelta | IC-180 | Precisado: — → Atmósfera.  |
| `400-GV-003-300-P2` | Gases y venteos | 300 | PC-E12-02-U05 · Campana de captación localizada [HOOD-607] | PC-E12-02-U06 · Depurador de gases [SC-102] | Resuelta | IC-472 | Corregido: PC-E06-04-U08 → PC-E12-02-U05.  |
| `400-GV-004-200-P2` | Gases y venteos | 200 | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | PC-E12-02-U06 · Depurador de gases [SC-102] | Resuelta | IC-486 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05. Precisado: 400-GV-003 → PC-E12-02-U06.  |
| `400-FW-001-050-H1` | Agua fresca | 50 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Resuelta | IC-390 | — |
| `400-FW-002-025-H1` | Agua fresca | 25 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Resuelta | IC-390 | Precisado: 400-FW-001 → PC-E11-07-U15.  |
| `3"-WC-415-C1` | Agua de proceso | 80 | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | Resuelta | IC-404 | — |
| `2"-WC-404-C1` | Agua de proceso | 50 | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Resuelta | IC-154 | Corregido: PC-E06-02-U01 → PC-E06-03-U01.  |
| `1"-AS-403-G1` | Aire de proceso | 25 | PC-E11-11-U03 · Compresor de aire instrumental [900-AC-001] | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Resuelta | IC-443 | — |
| `3"-WD-402-H1` | Agua de proceso | 80 | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Resuelta | IC-149 | — |
| `3"-WD-414-H1` | Agua de proceso | 80 | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Resuelta | IC-149 | — |
| `2"-WD-480-H1` | Agua de proceso | 50 | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Resuelta | IC-199 | — |
| `400-FW-003-040-H1` | Agua fresca | 40 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Resuelta | IC-389 | Precisado: 400-FW-001 → PC-E11-07-U15. Corregido: PC-E06-02-U01 → PC-E06-03-U01.  |
| `400-FW-004-025-H1` | Agua fresca | 25 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E08-06-U01 · Estación recuperación cátodos [WSH-EW-101] | Resuelta | IC-391 | Precisado: 400-FW-001 → PC-E11-07-U15. Precisado: PC-E12-06 / PC-E11-09 → PC-E08-06-U01.  |
| `400-SL-001-040-P1` | Lodo de oro | 40 | PC-E08-06-U01 · Estación recuperación cátodos [WSH-EW-101] | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Resuelta | IC-216 | Precisado: PC-E12-06 / PC-E11-09 → PC-E08-06-U01. Precisado: PC-E12-06 / PC-E11-09 → PC-E08-05-U01.  |
| `400-SL-002-040-P1` | Lodo de oro | 40 | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | Resuelta | IC-213 | Precisado: PC-E12-06 / PC-E11-09 → PC-E08-05-U01. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U04.  |
| `400-SL-003-040-P1` | Lodo de oro | 40 | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Resuelta | IC-482 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U04. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05.  |
| `400-SL-004-040-P1` | Lodo de oro | 40 | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Resuelta | IC-484 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U09.  |
| `400-AC-003-025-P1` | Ácido | 25 | PC-E12-06-U07 · Tanques para ácido [TK-AC-302-P] | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Resuelta | IC-489 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U07. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U08.  |
| `400-AC-004-025-P1` | Ácido | 25 | PC-E12-06-U07 · Tanques para ácido [TK-AC-302-P] | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Resuelta | IC-489 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U07. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U08.  |
| `400-AC-005-025-P1` | Ácido | 25 | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Resuelta | IC-492 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U08. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05.  |
| `400-AC-006-025-P1` | Ácido | 25 | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Resuelta | IC-492 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U08. Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05.  |
| `400-VC-001-050-P1` | Gases y venteos | 50 | PC-E12-06-U10 · Grupo de inyección de agua para vacío [VAC-3 | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Resuelta | IC-496 | Precisado: PC-E12-06 / PC-E11-09 → PC-E12-06-U05.  |
| `500-GV-001-300-S1` | Gases y venteos | 300 | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Atmósfera | Resuelta | IC-219 | Precisado: — → Atmósfera.  |
| `500-ST-001-025-S2` | Vapor | 25 | PC-E09-01-U03 · Generador eléctrico de vapor para la activac | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Resuelta | IC-222 | — |
| `500-WD-001-050-H1` | Agua de proceso | 50 | PC-E09-05-U02 · Tolva carbón [HOP-101] | PC-E09-05-U01 · Sumidero y bomba sumergible del área de rege | Resuelta | IC-232 | — |
| `500-WD-002-050-H1` | Agua de proceso | 50 | PC-E09-05-U01 · Sumidero y bomba sumergible del área de rege | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Resuelta | IC-230 | — |
| `500-WD-003-050-H1` | Agua de proceso | 50 | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | PC-E09-05-U01 · Sumidero y bomba sumergible del área de rege | Resuelta | IC-224 | — |
| `500-PW-001-025-H1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Resuelta | IC-399 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `500-CS-008-050-R1` | Carbón | 50 | PC-E09-06-U02 · Acondicionamiento carbón fresco [TK-FRESH-10 | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Resuelta | IC-237 | — |
| `500-PW-003-025-H1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E09-06-U02 · Acondicionamiento carbón fresco [TK-FRESH-10 | Resuelta | IC-401 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `500-PW-002-025-H1` | Agua de proceso | 25 | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Resuelta | IC-400 | Precisado: 300-PW-001 → PC-E11-07-U16.  |
| `500-CS-011-050-R1` | Carbón | 50 | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Resuelta | IC-223 | — |
| `500-CS-012-080-H1` | Carbón | 80 | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | PC-E09-06-U01 · Tanque carbón regenerado [TK-CAR-201] | Resuelta | IC-226 | — |
| `500-CS-013-050-H1` | Carbón | 50 | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | PC-E09-03-U02 · Contención finos carbón [TK-FIN-101] | Resuelta | IC-225 | Corregido: PC-E06-04-U08 → PC-E09-03-U02.  |
| `500-CS-014-050-R1` | Carbón | 50 | PC-E09-06-U01 · Tanque carbón regenerado [TK-CAR-201] | PC-E09-06-U01 · Tanque carbón regenerado [TK-CAR-201] | Interna del equipo | — | Precisado: — → PC-E09-06-U01.  |
| `200-SL-213A-100-A1` | Pulpa | 100 | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (i | Resuelta | IC-031 | — |
| `200-SL-213B-100-A1` | Pulpa | 100 | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (i | Resuelta | IC-031 | — |
| `1"-CN-703-D1` | Reactivo | 25 | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Resuelta | IC-418 | — |
| `1"-CN-704-D1` | Reactivo | 25 | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Interna del equipo | — | Precisado: 300-CN-001 → PC-E11-09-U08.  |
| `1/2"-CN-705-D1` | Reactivo | 15 | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Resuelta | IC-422 | Precisado: 1"-CN-704-D1 → PC-E11-09-U08.  |
| `1/2"-NA-706-D1` | Reactivo | 15 | PC-E11-09-U03 · Recepción, almacenamiento y dosificación seg | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Resuelta | IC-409 | — |
| `2"-DR-707-A1` | Reactivo | 50 | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | PC-E11-09-U24 · Cubetos y drenajes químicos [CT-814-P] | Resuelta | IC-419 | — |
| `1"-DR-708-A1` | Reactivo | 25 | PC-E11-09-U24 · Cubetos y drenajes químicos [CT-814-P] | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Resuelta | IC-437 | — |
| `1-1/2"-FL-709-E1` | Reactivo | 40 | PC-E11-09-U19 · Tanque floculante A [800-FL-001] | PC-E11-09-U09 · Bomba dosificadora 02 [800-DB-002] | Resuelta | IC-433 | — |
| `2"-FW-701-A1` | Agua fresca | 50 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Resuelta | IC-393 | Corregido: PC-E11-06-U11 → PC-E11-09-U07.  |
| `1-1/2"-FW-702-A1` | Agua fresca | 40 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Resuelta | IC-393 | Precisado: 2"-FW-701-A1 → PC-E11-07-U15.  |
| `1"-FW-710-A1` | Agua fresca | 25 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E11-09-U19 · Tanque floculante A [800-FL-001] | Resuelta | IC-394 | Precisado: 2"-FW-701-A1 → PC-E11-07-U15.  |
| `1-1/4"-FW-712-A1` | Agua fresca | 32 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E11-06-U11 · Protecciones, detección, ventilación [SF-816 | Resuelta | IC-392 | Precisado: 2"-FW-701-A1 → PC-E11-07-U15.  |
| `1-1/4"-FW-713-A1` | Agua fresca | 32 | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | PC-E11-06-U11 · Protecciones, detección, ventilación [SF-816 | Resuelta | IC-392 | Precisado: 2"-FW-701-A1 → PC-E11-07-U15.  |
| `600-SL-003-200-H1` | Pulpa | 200 | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P | Resuelta | IC-284 | Corregido: PC-E05-05-U04 → PC-E10-06-U10. Corregido: PC-E11-07-U16 → PC-E10-03-U05.  |
| `600-SL-001-150-R1` | Pulpa | 150 | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001 | Resuelta | IC-270 | — |
| `600-SL-002-100-R1` | Pulpa | 100 | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001 | PC-E10-02-U01 · Prensa A B-1 [FP-07-404A] | Resuelta | IC-249 | — |
| `600-SL-004-200-H1` | Pulpa | 200 | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Resuelta | IC-285 | — |
| `600-SL-005-200-H1` | Pulpa | 200 | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Interna del equipo | — | — |
| `600-SL-006-200-H1` | Pulpa | 200 | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Resuelta | IC-264 | — |
| `600-SB-001-025-P1` | Reactivo | 25 | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-7 | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Resuelta | IC-280 | — |
| `600-CU-001-015-P1` | Reactivo | 15 | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-7 | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Resuelta | IC-280 | — |
| `600-LM-001-025-H1` | Cal (lechada) | 25 | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-7 | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Resuelta | IC-282 | — |
| `600-AL-001-100-C1` | Aire de proceso | 100 | PC-E10-06-U05 · Sopladores de tratamiento [700-BL-001] | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Resuelta | IC-274 | Corregido: PC-E10-06-U09 → PC-E10-06-U05.  |
| `300-SL-002-150-A1` | Pulpa | 150 | — | — | Retirada | — | Retirada (D-02): iba al espesador de cabeza. En B-1 el pasante de la criba va a TK-03-300. |
| `300-SL-003-100-B1` | Pulpa | 100 | — | — | Retirada | — | Retirada (D-02): descarga del espesador de cabeza. |
| `300-SL-004-080-B1` | Pulpa | 80 | — | — | Retirada | — | Retirada (D-02): bombas 220 del espesador. En B-1 PRE-04 alimenta a CIL-01 por gravedad (P-304). |
| `300-OF-001-150-A1` | Agua de proceso | 150 | — | — | Retirada | — | Retirada (D-02): rebose del espesador de cabeza. |
| `300-FL-001-025-E1` | Reactivo | 25 | — | — | Retirada | — | Retirada (D-02): floculante al espesador de cabeza. El floculante de B-1 va al espesador de relaves 700-TH-001. |
| `300-GW-001-025-A1` | Agua de proceso | 25 | — | — | Retirada | — | Retirada (D-02): agua de sello de las bombas 220 del espesador. |
| `300-SL-011-050-A1` | Pulpa | 50 | — | — | Retirada | — | Retirada (D-02): iba al pozo del espesador. En B-1 el agua escurrida del contenedor de astillas va al sumidero de PRE → BX-301. |
| `300-SL-010-150-A1` | Pulpa | 150 | — | — | Retirada | — | Retirada (D-02): bypass de la criba al pozo del espesador. |
| `1"-FW-711-A1` | Agua fresca | 25 | — | — | Retirada | — | Retirada (D-02): dilución secundaria del floculante en la línea 300-FL-001, que ya no existe. |
