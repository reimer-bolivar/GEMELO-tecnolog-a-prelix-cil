# Registro de líneas de proceso · INF-PL-PC-TUB
**Código:** INF-PL-PC-TUB-001 · **Revisión:** R00 · 11-12-2026 · Cierra A-43.

Reúne las **114 líneas** del gemelo CIL (listas `LN`, `LN4`, `LN5` y `LNIF`), con su TAG, fluido, diámetro y servicio, y resuelve cada extremo en la estructura PC: unidad del gemelo (`PC-E##-##-Unn`), otra línea o cabezal, atmósfera, o accesorio del equipo. A esto se suman los **39 tramos de tubería** del PBO-500 (`flow`), que el gemelo dibuja tal cual. Ese gemelo no les asigna TAG de línea; se conservan como geometría y su catalogación queda en el plano P&ID certificado.

**Resultado:** 108 resuelta, 6 retirada (espesador). Las líneas retiradas alimentaban o descargaban el espesador de cabeza (D-02). Las conexiones del gemelo que llegan a equipos que solo existen en el gemelo CIL se dibujan en 3D (9 tramos generados).

CSV: [INF-PL-PC-TUB_R00.csv](INF-PL-PC-TUB_R00.csv).

| Línea | Fluido | DN | Servicio | Desde | Extremo PC | Hacia | Extremo PC | Estado |
|---|---|---|---|---|---|---|---|---|
| 300-SL-001-150-A1 | Pulpa | 150 | Rebose de hidrociclones (S11) a criba de astillas | Baterías de ciclones 209/213 (área 200) | PC-E03-02-U01 | 216-1 · cajón de alimentación | PC-E04-06-U01 | Resuelta |
| 300-SL-002-150-A1 | Pulpa | 150 | Bajo tamaño de 216-1 a feedwell del espesador | 216-1 · tolva de bajo tamaño | PC-E04-06-U01 | 217 · feedwell | Retirado (sin espesador) | Retirada (espesador) |
| 300-SL-003-100-B1 | Pulpa | 100 | Descarga del espesador a succión de bombas 220 | 217 · cono de descarga | Retirado (sin espesador) | 220A/B · succión | Retirado (sin espesador) | Retirada (espesador) |
| 300-SL-004-080-B1 | Pulpa | 80 | Descarga de bombas 220 al tanque CIL 1 (S12/S13) | 220A/B · descarga | Retirado (sin espesador) | 221-1 · cajón de alimentación | PC-E05-01-U01 | Retirada (espesador) |
| 300-OF-001-150-A1 | Agua de proceso / recuperada | 150 | Rebose del espesador al tanque de agua de proceso | 217 · canaleta de rebose | Retirado (sin espesador) | TK-AP · agua de proceso (área 800) | PC-E11-07-U17 | Retirada (espesador) |
| 300-FL-001-025-E1 | Reactivos | 25 | Floculante diluido de bombas 219 al feedwell | 219A/B · descarga (área 700) | PC-E11-09-U09 | 217 · feedwell | Retirado (sin espesador) | Retirada (espesador) |
| 300-CN-001-025-D1 | Reactivos | 25 | Solución de NaCN 20 % a tanques CIL 1 y 2 | 226A/B · descarga (área 700) | PC-E11-09-U08 | 221-1 y 221-2 · puntos de dosificación | PC-E05-01-U01 | Resuelta |
| 300-AL-001-125-C1 | Aire | 125 | Descarga del soplador 222A al colector | 222A · silenciador de descarga | PC-E11-11-U07 | 300-AL-003 | 300-AL-003 | Resuelta |
| 300-AL-002-125-C1 | Aire | 125 | Descarga del soplador 222B (respaldo) al colector | 222B · silenciador de descarga | PC-E11-11-U07 | 300-AL-003 | 300-AL-003 | Resuelta |
| 300-AL-003-150-C1 | Aire | 150 | Colector de aire de lixiviación a los 5 tanques y airlifts | 222A/B | PC-E11-11-U07 | Bajadas 300-AL-011…025 | Colector / cabezal | Resuelta |
| 300-LM-001-025-A1 | Lechada de cal | 25 | Lechada de cal de LS-301 al tanque CIL 1 | LS-301 · bombas dosificadoras | PC-E11-09-U02 | 221-1 | PC-E05-01-U01 | Resuelta |
| 300-LM-002-040-A1 | Lechada de cal | 40 | Succión de las bombas peristálticas desde el tanque LS-301 | LS-301 · boquilla inferior | PC-E11-09-U02 | Bombas de lechada A/B · succión | Accesorio del equipo | Resuelta |
| 300-PW-004-025-A1 | Agua de proceso / recuperada | 25 | Agua de preparación de la lechada de cal LS-301 | 300-PW-001 (E 187,9) | 300-PW-001 | LS-301 · tapa | PC-E11-09-U02 | Resuelta |
| 300-SL-005-100-A1 | Pulpa | 100 | Bajo tamaño de 216-3 de vuelta al tanque 1 | 216-3 · bandeja de bajo tamaño | PC-E06-01-U01 | 221-1 | PC-E05-01-U01 | Resuelta |
| 300-CS-015-100-B1 | Carbón | 100 | Succión inundada de la bomba P-216 desde la tolva de carbón de 216-3 | 216-3 · fondo de la tolva | PC-E06-01-U01 | P-216 · succión axial | PC-E06-03-U01 | Resuelta |
| 300-CS-006-080-B1 | Carbón | 80 | Carbón cargado de 216-3 a recepción del XH-1000 (bombeado · DTI-001 Rev. B) | 300-P-216 · bomba de carbón bajo 216-3 (impulsor retraído) | PC-E06-03-U01 | 400-DS-401 · criba deshidratadora sobre TK-001 (área 400) | PC-E06-02-U01 | Resuelta |
| 300-SL-006-150-A1 | Pulpa | 150 | Salida del tanque 5 a criba de seguridad 216-2 | 221-5 · malla SY500 / caja de salida | PC-E05-01-U05 | 216-2 | PC-E05-06-U01 | Resuelta |
| 300-SL-007-150-A1 | Pulpa | 150 | Bajo tamaño de 216-2 al tanque de colas 401 | 216-2 · tolva | PC-E05-06-U01 | 401 (área 600) | PC-E10-06-U10 | Resuelta |
| 300-PW-001-050-A1 | Agua de proceso / recuperada | 50 | Agua de proceso a rociadores de 216-1 | 504A/B · red de agua de proceso (área 800) | PC-E11-07-U16 | 216-1 · barra de rociado | PC-E04-06-U01 | Resuelta |
| 300-PW-002-025-A1 | Agua de proceso / recuperada | 25 | Agua de proceso a rociadores de 216-3 | 300-PW-001 | 300-PW-001 | 216-3 · barra de rociado | PC-E06-01-U01 | Resuelta |
| 300-PW-003-025-A1 | Agua de proceso / recuperada | 25 | Agua de proceso a rociadores de 216-2 y manguera del dique | 300-PW-001 | 300-PW-001 | 216-2 · barra de rociado | PC-E05-06-U01 | Resuelta |
| 300-GW-001-025-A1 | Agua de proceso / recuperada | 25 | Agua de sello a bombas 220A/B | 300-PW-001 | 300-PW-001 | 220A/B · prensaestopas | Retirado (sin espesador) | Retirada (espesador) |
| 300-GW-002-025-A1 | Agua de proceso / recuperada | 25 | Agua de sello a bomba de carbón de 216-3 | 300-PW-001 | 300-PW-001 | Bomba de carbón · prensaestopas | Accesorio del equipo | Resuelta |
| 300-SL-009-050-A1 | Pulpa | 50 | Retorno del sumidero del dique al tanque 5 | 227 · bomba sumergible del dique | PC-E03-03-U02 | 221-5 | PC-E05-01-U05 | Resuelta |
| 500-CS-007-050-H1 | Carbón | 50 | Carbón regenerado de RC-501 al tanque CIL 5 | RC-501 · bomba de retorno (área 500) | PC-E09-06-U01 | 221-5 | PC-E05-01-U05 | Resuelta |
| 300-CS-001-100-B1 | Carbón | 100 | Airlift KT-100: carbón cargado del tanque 1 a la criba 216-3 | 221-1 · fondo | PC-E05-01-U01 | 216-3 · cajón de alimentación | PC-E06-01-U01 | Resuelta |
| 300-SL-011-050-A1 | Pulpa | 50 | Retorno del agua escurrida del contenedor de astillas al feedwell | Sumidero de SK-301 · bomba sumergible | PC-E04-06-U02 | 300-SL-002 (feedwell del espesador) | 300-SL-002 | Resuelta |
| 4"-CS-405-R1 | Carbón | 100 | Carbón cargado de la descarga de TK-001 a la cámara de succión del eyector EJ-001 (R-038: DN100 como el DTI-001) | TK-001 · cono de descarga | PC-E06-02-U01 | EJ-001 · succión | PC-E06-02-U01 | Resuelta |
| 3"-CS-409-R1 | Carbón | 80 | Carbón en pulpa del eyector EJ-001 a la columna de lavado ácido C-002 (DTI-002: todo el carbón pasa primero por el lavado ácido · R-116) | EJ-001 · difusor | PC-E06-02-U01 | C-002 · N1 carga superior | PC-E06-04-U08 | Resuelta |
| 3"-CS-447-R1 | Carbón | 80 | Carbón lavado y enjuagado de C-002 a la columna de elución C-001 por N1 (con agua de transferencia de WC-443 · R-116) | C-002 · N7 fondo (XV-426) | PC-E06-04-U08 | C-001 · N1 de carga | PC-E07-02-U01 | Resuelta |
| 400-CS-002-080-R1 | Carbón | 80 | Descarga de carbón eluido de C-001 a TK-004 | C-001 · válvula de fondo | PC-E07-02-U01 | TK-004 · criba deshidratadora | PC-E09-05-U03 | Resuelta |
| 400-CS-003-080-H1 | Carbón | 80 | Carbón eluido de TK-004 a la criba del horno de regeneración | TK-004 · cono de descarga | PC-E09-05-U03 | DS-501 (área 500) | PC-E09-05-U02 | Resuelta |
| 2"-HA-440-P1 | Ácidos | 50 | HCl al 3 % (y agua de enjuague) de 400-P-002A/B a la columna C-002 en flujo ascendente | 400-P-002A/B · cabezal de descarga | PC-E06-04-U07 | C-002 · N5 cono (+1,85) | PC-E06-04-U08 | Resuelta |
| 3"-WD-446-P1 | Ácidos | 80 | Drenaje del ácido agotado de C-002 por gravedad al tanque de neutralización 400-TK-003 | C-002 · N6 cono (+1,45) | PC-E06-04-U08 | 400-TK-003 · N2 techo | PC-E06-04-U05 | Resuelta |
| 3"-WD-445-P1 | Ácidos | 80 | Salida de ácido y de enjuague por arriba de C-002 al tanque de neutralización 400-TK-003 | C-002 · N4 (+5,35, N) | PC-E05-05-U04 | 400-TK-003 · N1 techo | PC-E06-04-U05 | Resuelta |
| 2"-HA-444-P1 | Ácidos | 50 | Retorno de HCl 3 % por arriba de C-002 al tanque 400-TK-002 (circulación) | C-002 · N3 (+5,35, O) | PC-E05-05-U04 | 400-TK-002 · N1 techo | PC-E06-04-U09 | Resuelta |
| 1"-HC-441-P1 | Ácidos | 25 | HCl 32 % del área 700 a la dosificadora 400-P-003 y de ella al tanque 400-TK-002 (tubo sumergido) | Área 700 · almacenamiento de HCl 32 % (AU500-700-PRO-DTI-003) por el rack N 34,3 | PC-E12-06 / PC-E11-09 | 400-TK-002 · N2 techo | PC-E06-04-U09 | Resuelta |
| 3"-WC-443-C1 | Agua de proceso / recuperada | 80 | Agua clarificada de enjuague (a C-002 por HA-440), de transferencia (a CS-447) y de dilución (a TK-002) | 2"-WC-404-C1 · derivación (descarga de 400-P-001A/B) | PC-E06-03-U02 | C-002 (por HA-440) · CS-447 · TK-002 N3 · C-001 N11 (R-054) | PC-E06-04-U09 | Resuelta |
| 2"-WN-448-H1 | Agua de proceso / recuperada | 50 | Agua neutralizada (pH 7–9) de 400-TK-003 al tanque de colas 401 | 400-P-005 · descarga | PC-E06-04-U04 | 401 · entrada por arriba (O) | PC-E10-06-U10 | Resuelta |
| 1-1/2"-WD-451-P1 | Ácidos | 40 | Derrames y lavado de piso de las salas de cátodos y tratamiento químico, del sumidero SU-402 al tanque de neutralización 400-TK-003 | SU-402 · bomba vertical | PC-E06-05-U02 | 400-TK-003 · N3 techo (4") | PC-E06-04-U05 | Resuelta |
| 4"-VG-450-P1 | Gases y venteos | 100 | Vapores de HCl de C-002 y de 400-TK-002 al lavador SCR-401 | C-002 · N2 tapa · 400-TK-002 · N4 | PC-E06-04-U09 | SCR-401 · entrada lateral (+4,2) | PC-E12-02-U06 | Resuelta |
| 400-EL-001-050-S1 | Eluyente / solución rica | 50 | Succión de las bombas P-401A/B desde 400-TK-005 | 400-TK-005 · boquilla de fondo | PC-E07-07-U02 | P-401A/B · succión | PC-E07-03-U02 | Resuelta |
| 400-EL-002-050-S1 | Eluyente / solución rica | 50 | Descarga de P-401A/B al filtro de bolsa F-001 | P-401A/B · descarga | PC-E07-03-U02 | F-001 · entrada | PC-E07-01-U05 | Resuelta |
| 400-EL-003-050-S1 | Eluyente / solución rica | 50 | Salida de F-001 al lado frío del intercambiador HE-001 | F-001 · salida | PC-E07-01-U05 | HE-001 · entrada fría | PC-E07-03-U02 | Resuelta |
| 400-EL-004-050-S2 | Eluyente / solución rica | 50 | Eluyente precalentado de HE-001 al colector de los calentadores E-001 | HE-001 · salida fría | PC-E07-03-U02 | E-001 · colector de entrada | PC-E07-03-U01 | Resuelta |
| 400-EL-005-050-S2 | Eluyente / solución rica | 50 | Eluyente a 145 °C de E-001 al fondo de la columna C-001 | E-001 · colector de salida | PC-E07-03-U01 | C-001 · N3 (270°, +1,70) · distribuidor | PC-E07-02-U01 | Resuelta |
| 400-EL-006-050-S2 | Eluyente / solución rica | 50 | Solución rica de C-001 al lado caliente de HE-001 | C-001 · salida superior | PC-E07-02-U01 | HE-001 · entrada caliente | PC-E07-03-U02 | Resuelta |
| 400-EL-007-050-S1 | Eluyente / solución rica | 50 | Solución rica enfriada de HE-001 a la celda EW-001 | HE-001 · salida caliente | PC-E07-03-U02 | EW-001 · C1 (fondo) | PC-E08-01-U01 | Resuelta |
| 400-EL-008-050-S1 | Eluyente / solución rica | 50 | Solución pobre de EW-001 (C2) · PCV-447 baja la presión y XV-400 la devuelve a 400-TK-005 (lazo abierto) · alternativa por 400-EL-009 directo a P-401 (lazo cerrado del DET-001) · decisión X-25 con Xinhai (R-062) | EW-001 · C2 (90°, +2,20) | PC-E08-01-U01 | 400-TK-005 · retorno superior (XV-400) · o 400-EL-009 | PC-E07-07-U02 | Resuelta |
| 400-EL-009-050-S1 | Eluyente / solución rica | 50 | Retorno directo de la solución pobre a la succión de P-401A/B (lazo cerrado según DET-001 · C2 «a calentador»): XV-440 abierta y XV-400 cerrada; 400-TK-005 queda como tanque pulmón y de reposición (R-062, X-25) | 400-EL-008 · te aguas abajo de PCV-447 | Colector / cabezal | 400-EL-001 · succión de P-401A/B | PC-E07-03-U02 | Resuelta |
| 1"-CN-453-S1 | Reactivos | 25 | Solución de NaCN (≈ 25 %) del área 700 al tanque de eluyente 400-TK-005 (R-048: solo NaCN; el NaOH entra por 1"-NA-452-S1) | Área 700 · tanque 225 de NaCN preparado · bomba dosificadora | PC-E11-09-U07 | 400-TK-005 · N4 (tubo sumergido) | PC-E07-07-U02 | Resuelta |
| 1"-NA-452-S1 | Reactivos | 25 | NaOH 50 % del IBC de la estación NA-401 al tanque de eluyente 400-TK-005 (R-048) | NA-401 · IBC de NaOH 50 % · bomba 400-P-006 | PC-E11-09-U06 | 400-TK-005 · N9 (tubo sumergido) | PC-E07-07-U02 | Resuelta |
| 400-GV-001-050-S1 | Gases y venteos | 50 | Venteo de hidrógeno de la celda EW-001 sobre la cubierta | EW-001 · domo | PC-E08-01-U01 | Atmósfera (+11 m) con arrestallamas | Atmósfera | Resuelta |
| 400-GV-002-050-S1 | Gases y venteos | 80 | Descarga de la válvula de alivio PSV-493 de C-001 (3", al O y vertical sobre la cubierta, con drenaje en el punto bajo) | C-001 · N5 · PSV-493 | PC-E07-02-U01 | Atmósfera sobre la cubierta | Atmósfera | Resuelta |
| 400-GV-003-300-P2 | Gases y venteos | 300 | Humos de la campana de fundición al lavador SCR-401 | Campana de la mufla (ventilador GD30K2-12) | PC-E06-04-U08 | SCR-401 · entrada | PC-E12-02-U06 | Resuelta |
| 400-GV-004-200-P2 | Gases y venteos | 200 | Gases ácidos del reactor de titanio al conducto del lavador | Reactor Ti · soplador 4-72 | PC-E12-06 / PC-E11-09 | 400-GV-003 | 400-GV-003 | Resuelta |
| 400-FW-001-050-H1 | Agua fresca | 50 | Colector de agua fresca del edificio de elución | TK-AF (área 800) | PC-E11-07-U15 | 400-TK-005 · sala de oro · eyectores | PC-E07-07-U02 | Resuelta |
| 400-FW-002-025-H1 | Agua fresca | 25 | Agua de reposición al tanque de eluyente 400-TK-005 (R-047: XV-448 + FQI-448) | 400-FW-001 | 400-FW-001 | 400-TK-005 · boquilla superior | PC-E07-07-U02 | Resuelta |
| 3"-WC-415-C1 | Agua de proceso / recuperada | 80 | Succión de 400-P-001A/B desde el tanque de agua de proceso TK-AP | TK-AP · boquilla lateral este (+0,6) | PC-E11-07-U17 | 400-P-001A/B · succión | PC-E06-03-U02 | Resuelta |
| 2"-WC-404-C1 | Agua de proceso / recuperada | 50 | Agua motriz (agua clarificada) de 400-P-001A/B al eyector EJ-001 | 400-P-001A/B · descarga | PC-E06-03-U02 | EJ-001 · entrada de agua motriz | PC-E06-02-U01 | Resuelta |
| 1"-AS-403-G1 | Aire | 25 | Aire de fluidización al cono de TK-001 (abre XV-404 al transferir) | CA-801 · pulmón de aire de servicio | PC-E11-11-U03 | TK-001 · anillo de fluidización del cono | PC-E06-02-U01 | Resuelta |
| 3"-WD-402-H1 | Agua de proceso / recuperada | 80 | Drenaje del tanque de carbón cargado TK-001 al sumidero SU-401 (abre XV-403 al recibir) | TK-001 · boquilla de drenaje bajo la malla (+1,75) | PC-E06-02-U01 | SU-401 | PC-E07-08-U01 | Resuelta |
| 3"-WD-414-H1 | Agua de proceso / recuperada | 80 | Agua de transporte de la criba deshidratadora 400-DS-401 al sumidero SU-401 | 400-DS-401 · bandeja de bajo tamaño | PC-E06-02-U01 | SU-401 | PC-E07-08-U01 | Resuelta |
| 2"-WD-480-H1 | Agua de proceso / recuperada | 50 | Descarga de la bomba del sumidero SU-401 al tanque de agua de proceso TK-AP | SU-401 · bomba sumergible | PC-E07-08-U01 | TK-AP · boquilla superior | PC-E11-07-U17 | Resuelta |
| 400-FW-003-040-H1 | Agua fresca | 40 | Agua fresca de lavado de línea y respaldo al eyector EJ-001 (R-035: la motriz normal es 2"-WC-404-C1) | 400-FW-001 | 400-FW-001 | EJ-001 / EJ-002 | PC-E06-02-U01 | Resuelta |
| 400-FW-004-025-H1 | Agua fresca | 25 | Agua de lavado de cátodos (sala de oro) | 400-FW-001 | 400-FW-001 | Mesa de lavado de cátodos | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-SL-001-040-P1 | Lodo de oro | 40 | Lodo de cátodos de la mesa de lavado al tanque filtrante | Mesa de lavado de cátodos | PC-E12-06 / PC-E11-09 | Tanque filtrante PPR 1 000 L | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-SL-002-040-P1 | Lodo de oro | 40 | Lodo filtrado a la bomba de titanio TYB6-15 | Tanque filtrante · fondo | PC-E12-06 / PC-E11-09 | Bomba Ti · succión | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-SL-003-040-P1 | Lodo de oro | 40 | Lodo de la bomba de titanio al reactor de titanio | Bomba Ti · descarga | PC-E12-06 / PC-E11-09 | Reactor Ti 1 000 L · carga superior | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-SL-004-040-P1 | Lodo de oro | 40 | Descarga del reactor al tanque PPR 500 L | Reactor Ti · fondo | PC-E12-06 / PC-E11-09 | Tanque PPR 500 L | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-AC-003-025-P1 | Ácidos | 25 | HNO₃ del tanque de 10 t al tanque elevado PPR 2 000 L (norte) | Tanque HNO₃ · bomba 40FM-16 A | PC-E12-06 / PC-E11-09 | Tanque elevado PPR N.° 1 | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-AC-004-025-P1 | Ácidos | 25 | H₂SO₄ del tanque de 10 t al tanque elevado PPR 2 000 L (sur) | Tanque H₂SO₄ · bomba 40FM-16 B | PC-E12-06 / PC-E11-09 | Tanque elevado PPR N.° 2 | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-AC-005-025-P1 | Ácidos | 25 | Alimentación por gravedad del tanque elevado N.° 1 al reactor | Tanque elevado PPR N.° 1 | PC-E12-06 / PC-E11-09 | Reactor Ti | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-AC-006-025-P1 | Ácidos | 25 | Alimentación por gravedad del tanque elevado N.° 2 al reactor | Tanque elevado PPR N.° 2 | PC-E12-06 / PC-E11-09 | Reactor Ti | PC-E12-06 / PC-E11-09 | Resuelta |
| 400-VC-001-050-P1 | Gases y venteos | 50 | Vacío: grupo φ150 → tanque pulmón 316L → reactor (filtración al vacío) | Grupo de vacío φ150 | PC-E12-06-U10 | Reactor Ti · tanque pulmón de gas | PC-E12-06 / PC-E11-09 | Resuelta |
| 500-GV-001-300-S1 | Gases y venteos | 300 | Chimenea de gases y vapor del horno (extremo de alimentación) | K-501 · campana de alimentación | PC-E09-01-U01 | Atmósfera (+11,2 m) | Atmósfera | Resuelta |
| 500-ST-001-025-S2 | Vapor | 25 | Vapor de activación de SG-501 al extremo de descarga del horno | SG-501 | PC-E09-01-U03 | K-501 · campana de descarga | PC-E09-01-U01 | Resuelta |
| 500-WD-001-050-H1 | Agua de proceso / recuperada | 50 | Agua de deshidratación de DS-501 al sumidero | DS-501 · bandeja de bajo tamaño | PC-E09-05-U02 | SU-501 | PC-E09-05-U01 | Resuelta |
| 500-WD-002-050-H1 | Agua de proceso / recuperada | 50 | Retorno del sumidero SU-501 al tanque de agua de proceso | SU-501 · bomba sumergible | PC-E09-05-U01 | TK-AP (área 800) | PC-E11-07-U17 | Resuelta |
| 500-WD-003-050-H1 | Agua de proceso / recuperada | 50 | Rebose del tanque de temple al sumidero | QT-501 · rebose | PC-E09-02-U01 | SU-501 | PC-E09-05-U01 | Resuelta |
| 500-PW-001-025-H1 | Agua de proceso / recuperada | 25 | Agua de reposición del tanque de temple | 300-PW-001 (rack N 34,7) | 300-PW-001 | QT-501 | PC-E09-02-U01 | Resuelta |
| 500-CS-008-050-R1 | Carbón | 50 | Carbón nuevo atricionado de AT-901 a la criba de finos FS-501 | P-902 · descarga | PC-E09-06-U02 | FS-501 · alimentación | PC-E09-03-U01 | Resuelta |
| 500-PW-003-025-H1 | Agua de proceso / recuperada | 25 | Agua de atrición al tanque AT-901 | 300-PW-001 (rack N 34,7) | 300-PW-001 | AT-901 · tapa | PC-E09-06-U02 | Resuelta |
| 500-PW-002-025-H1 | Agua de proceso / recuperada | 25 | Agua de rociado de la criba de finos FS-501 | 300-PW-001 (rack N 34,7) | 300-PW-001 | FS-501 · barra de rociado | PC-E09-03-U01 | Resuelta |
| 500-CS-011-050-R1 | Carbón | 50 | Carbón templado de QT-501 a la criba de finos (eyector EJ-501) | QT-501 · fondo | PC-E09-02-U01 | FS-501 · alimentación (extremo alto) | PC-E09-03-U01 | Resuelta |
| 500-CS-012-080-H1 | Carbón | 80 | Carbón regenerado (sobretamaño) de FS-501 a RC-501 | FS-501 · descarga | PC-E09-03-U01 | RC-501 · tapa | PC-E09-06-U01 | Resuelta |
| 500-CS-013-050-H1 | Carbón | 50 | Finos de carbón (bajo tamaño) de FS-501 al saco de finos | FS-501 · bandeja inferior | PC-E09-03-U01 | Contenedor de finos | PC-E06-04-U08 | Resuelta |
| 500-CS-014-050-R1 | Carbón | 50 | Succión de la bomba de retorno desde RC-501 | RC-501 · fondo | PC-E09-06-U01 | Bomba de retorno · succión | Accesorio del equipo | Resuelta |
| 200-SL-213A-100-A1 | Pulpa | 100 | Rebose del ciclón 213-1 al cajón colector | 213-1 · vortex finder | PC-E03-02-U02 | OB-213 | PC-E03-02-U03 | Resuelta |
| 200-SL-213B-100-A1 | Pulpa | 100 | Rebose del ciclón 213-2 al cajón colector | 213-2 · vortex finder | PC-E03-02-U02 | OB-213 | PC-E03-02-U03 | Resuelta |
| 300-SL-010-150-A1 | Pulpa | 150 | Bypass de la criba 216-1 directo al feedwell (normalmente cerrado) | 216-1 · cajón de alimentación | PC-E04-06-U01 | 300-SL-002 | 300-SL-002 | Resuelta |
| 1"-CN-703-D1 | Reactivos | 25 | Succión de las bombas 226A/B desde el tanque de NaCN 225 | 225 · boquilla inferior | PC-E11-09-U07 | 226A/B · succión | PC-E11-09-U08 | Resuelta |
| 1"-CN-704-D1 | Reactivos | 25 | Colector de descarga de 226A/B (alimenta 300-CN-001 y 400-CN-002) | 226A/B · descarga | PC-E11-09-U08 | 300-CN-001 · 400-CN-002 | 300-CN-001 | Resuelta |
| 1/2"-CN-705-D1 | Reactivos | 15 | Recirculación de caudal mínimo al tanque 225 | 1"-CN-704-D1 | 1"-CN-704-D1 | 225 · tapa | PC-E11-09-U07 | Resuelta |
| 1/2"-NA-706-D1 | Reactivos | 15 | NaOH de NA-701 al tanque 225 (pH > 11, evita HCN) | NA-701 · bomba dosificadora | PC-E11-09-U03 | 225 · tapa | PC-E11-09-U07 | Resuelta |
| 2"-DR-707-A1 | Reactivos | 50 | Drenaje del tanque 225 al sumidero del dique | 225 · drenaje | PC-E11-09-U07 | SU-701 | PC-E11-09-U24 | Resuelta |
| 1"-DR-708-A1 | Reactivos | 25 | Retorno de derrames del sumidero SU-701 al tanque 225 | SU-701 · bomba sumergible | PC-E11-09-U24 | 225 · tapa | PC-E11-09-U07 | Resuelta |
| 1-1/2"-FL-709-E1 | Reactivos | 40 | Succión de las bombas 219A/B desde el tanque de floculante 218 | 218 · boquilla inferior | PC-E11-09-U19 | 219A/B · succión | PC-E11-09-U09 | Resuelta |
| 2"-FW-701-A1 | Agua fresca | 50 | Colector de agua fresca del área de reactivos y ducha de emergencia | TK-AF (área 800) | PC-E11-07-U15 | 225 · 218 · dilución · SIS-701 | PC-E11-06-U11 | Resuelta |
| 1-1/2"-FW-702-A1 | Agua fresca | 40 | Agua de disolución al tanque de NaCN 225 | 2"-FW-701-A1 | 2"-FW-701-A1 | 225 · tapa | PC-E11-09-U07 | Resuelta |
| 1"-FW-710-A1 | Agua fresca | 25 | Agua de preparación al tanque de floculante 218 | 2"-FW-701-A1 | 2"-FW-701-A1 | 218 · tapa | PC-E11-09-U19 | Resuelta |
| 1-1/4"-FW-712-A1 | Agua fresca | 32 | Agua a la ducha y lavaojos SIS-702 | 2"-FW-701-A1 | 2"-FW-701-A1 | SIS-702 | PC-E11-06-U11 | Resuelta |
| 1-1/4"-FW-713-A1 | Agua fresca | 32 | Agua a la ducha y lavaojos SIS-703 | 2"-FW-701-A1 | 2"-FW-701-A1 | SIS-703 | PC-E11-06-U11 | Resuelta |
| 1"-FW-711-A1 | Agua fresca | 25 | Agua de dilución secundaria del floculante (en línea) | 2"-FW-701-A1 | 2"-FW-701-A1 | 300-FL-001 | 300-FL-001 | Resuelta |
| 600-SL-003-200-H1 | Pulpa | 200 | Rebose de emergencia del tanque de colas 401 al pulmón de derrames 501-2 (por gravedad) | 401 · N5 rebose (+5,05) | PC-E05-05-U04 | 501-2 · boquilla lateral N (+4,88) | PC-E11-07-U16 | Resuelta |
| 600-SL-001-150-R1 | Pulpa | 150 | Succión de las bombas 402A/B/C desde el tanque de alimentación a filtros TK-601 (colas detoxificadas · R-118) | TK-601 · N2 boquilla inferior | PC-E10-06-U02 | 402A/B/C · succión | PC-E10-03-U03 | Resuelta |
| 600-SL-002-100-R1 | Pulpa | 100 | Descarga de 402A/B/C a los filtros prensa 404-1 y 404-2 | 402A/B/C · descarga | PC-E10-03-U03 | 404-1 / 404-2 · alimentación | PC-E10-02-U01 | Resuelta |
| 600-SL-004-200-H1 | Pulpa | 200 | Colas del 401 por rebose de operación (N7) al reactor DTX-1 | 401 · N7 (+4,80, O) | PC-E10-06-U10 | DTX-1 · entrada E (+4,45) | PC-E10-06-U01 | Resuelta |
| 600-SL-005-200-H1 | Pulpa | 200 | Rebose de DTX-1 al reactor DTX-2 | DTX-1 · salida O (+4,25) | PC-E10-06-U01 | DTX-2 · entrada E (+4,20) | PC-E10-06-U01 | Resuelta |
| 600-SL-006-200-H1 | Pulpa | 200 | Rebose de DTX-2 (colas detoxificadas) al tanque de alimentación a filtros TK-601 | DTX-2 · salida O (+4,00) | PC-E10-06-U01 | TK-601 · entrada E (+3,95) | PC-E10-06-U02 | Resuelta |
| 600-SB-001-025-P1 | Reactivos | 25 | SMBS 20 % de RS-601 a DTX-1 (y ramal de ajuste a DTX-2) | RS-601 · bombas de SMBS | PC-E10-06-U09 | DTX-1 · superficie · DTX-2 (ramal) | PC-E10-06-U01 | Resuelta |
| 600-CU-001-015-P1 | Reactivos | 15 | CuSO₄ 10 % de RS-601 a DTX-1 | RS-601 · bomba de CuSO₄ | PC-E10-06-U09 | DTX-1 · superficie | PC-E10-06-U01 | Resuelta |
| 600-LM-001-025-H1 | Lechada de cal | 25 | Lechada de cal 10 % de RS-601 a DTX-1 (y ramal a DTX-2) para pH 8–9 | RS-601 · bombas peristálticas de cal | PC-E10-06-U09 | DTX-1 · superficie · DTX-2 (ramal) | PC-E10-06-U01 | Resuelta |
| 600-AL-001-100-C1 | Aire | 100 | Aire de B-601A/B a los difusores de DTX-1 y DTX-2 | B-601A/B · descarga | PC-E10-06-U09 | DTX-1 · difusor del fondo · DTX-2 (ramal) | PC-E10-06-U01 | Resuelta |
