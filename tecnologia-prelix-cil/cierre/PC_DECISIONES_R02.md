# Actas de decisión y revisión de vínculos · tecnología PRELIX + CIL (PC)

**Código:** PC-GD-DEC-001 · **Revisión:** R02 · 11-12-2026 · Cierra las actividades A-01 a A-05 y A-08 a A-10 de PC-GD-ACT-001.

**R02** solo precisa D-05 y el vínculo de PC-E01-02 tras la revisión de interconexiones ([PC_INTERCONEXIONES_R00](../PC_INTERCONEXIONES_R00.md)): TF-001 del gemelo CIL no es una alternativa a FDR-201, es la misma tolva de finos que el PBO-500 incluye en FDR-201. R01 queda sustituida y se conserva.

Las decisiones D-01, D-09, del espesador de relaves y de presión y temperatura las tomó el dueño del dato el 11-12-2026, en la conversación de trabajo de este repositorio. D-03 a D-08 quedan cerradas para el gemelo **por coherencia con D-01**: se adopta lo que trae el caso B-1 del PBO-500. Cualquier cambio posterior por plano certificado u OEM se hace con una revisión nueva de esta acta.

## Decisiones

| ID | Tema | Decisión | Base | Efecto en el gemelo y los registros |
|---|---|---|---|---|
| D-01 | Tren de lixiviación | **PRELIX 4 + CIL 8 (PBO B-1)** es el caso base. «PRELIX 2 + CIL 5» y «CIL directo 6» quedan como escenarios de comparación para la pregunta doctoral | Decisión del dueño del dato (11-12-2026) | Layout actual del PBO-500 sin cambios. CIL-07/08 y PRE-03/04 dejan de estar «sujetos a D-01». La confirmación metalúrgica sigue en A-30 y no cambia el caso base sin una revisión nueva |
| D-02 | Espesador de cabeza | Sin espesador de cabeza (THK-301 / 217 y bombas 220 retirados) | PC-MASTER-001 | Sin cambio (ya aplicado en PC_GD_UNIDADES_R02) |
| D-02b | Espesador de relaves PC-E10-01 | **Se mantiene.** «Sin espesador» se refiere solo al de cabeza | Decisión del dueño del dato; PC_ACT_R00 | 700-TH-001 sigue en PC-E10-01 |
| D-03 | Cono 104 | Trituradora final PYY100 cámara C del PBO-500 (CR-01-104) | Coherencia con D-01 | El cono del gemelo CIL (104) queda solo como referencia de diseño |
| D-04 | Criba de desbaste | Xinhai DZS1225 del PBO-500 (SC-03-301); la DZS0918 del gemelo CIL se descarta por carga (nota TQ-03 del PBO-500) | Coherencia con D-01 | Pasa a la posición propuesta PC-E04-06 (D-09) |
| D-05 | Alimentación de molienda | Belt Feeder 500 × 1000 con báscula (FDR-201) del PBO-500, bajo su tolva de finos Ø7 m. TF-001 del gemelo CIL es esa misma tolva (R02) | Coherencia con D-01 | TF-001 pasa a PC-E01-02-U02 como equivalencia de la tolva de FDR-201; PC-E01-02-U01 es la tolva de recepción ROM FC-E01-001 (R02) |
| D-06 | Aire u O₂ | Aire de proceso con sopladores ZG-125 (1+1) como caso base; el sistema de O₂ (800-O2-001) queda como opción para ensayos | Coherencia con D-01 | Posición propuesta PC-E11-11 (D-09) |
| D-07 | Elución | Zadra a presión controlada (paquete XH-1000) | PC-MASTER-001 | Sin cambio |
| D-08 | Tratamiento de efluentes | Tecnología de referencia: destrucción de cianuro INCO SO₂/aire (DTX-1/2 del gemelo CIL, en DT-07-701). Se confirma o se cambia con pruebas y permiso | Coherencia con D-01 y R-118 del gemelo CIL | Sin cambio de unidades; se registra la tecnología de referencia |
| D-09 | Unidades sin posición PC | **Proponer posiciones nuevas** a la gobernanza PC: PC-E04-06, PC-E11-11 y PC-E12-06 (detalle abajo) | Decisión del dueño del dato | En el gemelo, las 25 unidades pasan de `PC-E##-ND` a la posición propuesta, marcadas «propuesta». Ninguna posición existe en PC_ACT hasta que la gobernanza la apruebe |
| D-10 | Sala de oro | Interfaz opcional | PC-MASTER-001 | Sin cambio |
| D-11 | Presión y temperatura en fichas | **Se ocultan** las presiones y temperaturas de fabricante; se muestra «según OEM» | Decisión del dueño del dato; PC-MASTER-001 | Filtro en la ficha del gemelo y en el CSV público del gemelo |

## Propuesta de posiciones nuevas (D-09)

Se envía a la gobernanza PC como solicitud de cambio a PC_ACT. Sigue la convención PC-E##-## (siguiente correlativo libre de cada etapa).

| Posición propuesta | Nombre | Justificación | Unidades que agrupa |
|---|---|---|---|
| PC-E04-06 | Criba de desbaste y manejo de rechazo | La pulpa debe pasar una criba de astillas antes de PRELIX para proteger agitadores y mallas; ninguna posición E04 la cubre | Criba de desbaste (SC-03-301), Contenedor de astillas con losa, rampa de retiro y drenaje (SK-301) |
| PC-E11-11 | Aire de proceso, aire comprimido y O₂ | PRELIX y CIL requieren aire u O₂ disuelto, y los filtros y la instrumentación, aire comprimido; E11 no tiene posición de aire | Compresor central, secador y pulmón de aire (AIR-901), Sistema aire/O₂ (800-O2-001), Compresor de aire instrumental (900-AC-001), Filtros, separadores y drenaje (900-AF-001), Colector aire instrumental (900-AH-001), Recipiente aire comprimido (900-AR-001), Sopladores aire proceso · 900-BL-001 (900-BL-001), Sopladores aire proceso · 900-BL-002 (900-BL-002), Secador de aire (900-DR-001), Compresor aire instrumentos (CA-101), Aire de servicio del filtro (AIR-728-P) |
| PC-E12-06 | Refinación química del producto (interfaz opcional) | La sala de oro de los gemelos base incluye reactor de titanio, ácidos y vacío; PC-E12 solo cubre horno, extracción, moldes, báscula y bóveda | Equipo auxiliar de oxicorte (OXA-302-P), Bombas resistentes a ácido (P-AC-302-P), Placas eléctricas (PLT-302-P), Bomba de titanio (PTI-302-P), Reactor revestido en titanio (RG-302-P), Tanque pulmón de gas (T-GAS-302-P), Tanques para ácido (TK-AC-302-P), Tanques elevados PPR (TKE-302-P), Tanque inclinado PPR (TKS-302-P), Grupo de inyección de agua para vacío (VAC-302-P), Utillaje y placas eléctricas de Etapa 06 (HER-302-P), Destiladores eléctricos (DST-101) |

## Otros cierres

| Actividad | Resultado |
|---|---|
| A-08 · Origen T10 | Se buscó en Drive y en el repositorio. T10 solo aparece en la frase «catálogo T27, T10 y T18» de PC_TECNOLOGIA_R00 y PC_MASTER_001_R00; ninguna de las 79 posiciones de PC_ACT_R00 tiene origen T10 y no hay documento T10 accesible. **Conclusión:** la mención es de antecedente y no afecta al registro. Se recomienda a la gobernanza PC aclararla o retirarla en la próxima revisión del expediente. |
| A-10 · Duplicado en Drive | **No es duplicado.** `INF-ECO-PC-05-FILT-DOC-R00.png` muestra el filtro «7. Documentación técnica»; `INF-ECO-PC-05-FILT-DOC-R00(1).png` muestra «7. Documento / manual / plano», con otra nomenclatura (FT-XXX-### frente a FT-PC-E##-###_R00). Son dos piezas distintas con el mismo código. **Acción:** renombrar la segunda como `INF-ECO-PC-05-FILT-DOC-R01` o asignarle código propio. No se pudo hacer desde aquí porque la cuenta conectada no tiene permiso de edición en esa carpeta. |

## Revisión de los 49 vínculos por analogía (A-09)

Criterio: la unidad cumple una función que la posición PC incluye (equipo principal, auxiliar o servicio dedicado) y no hay otra posición más específica. Resultado: **49 de 49 confirmados**; pasan a «Directa (confirmada)» en PC_GD_UNIDADES_R03. Las observaciones quedan anotadas.

| Unidad | Posición | Unidad en gemelo base | Resultado | Observación |
|---|---|---|---|---|
| PC-E01-02-U01 | PC-E01-02 · tolva | Tolva de finos de acero (TF-001) | Corregido en R02 | La tolva de la etapa de recepción es la tolva ROM FC-E01-001 (PC-E01-02-U01). TF-001 es la tolva de finos de FDR-201 y pasa a PC-E01-02-U02. |
| PC-E01-03-U02 | PC-E01-03 · alimentador | Alimentador de molienda y báscula de banda (FDR-201) | Confirmado |  |
| PC-E01-04-U02 | PC-E01-04 · báscula | Pesómetro de alimentación (WIT-02-203) | Confirmado |  |
| PC-E02-02-U02 | PC-E02-02 · trituradora secundaria | Trituradora final con retorno (CR-01-104) | Confirmado |  |
| PC-E02-04-U05 | PC-E02-04 · transportador | Faja de alimentación al molino (202) | Confirmado |  |
| PC-E02-04-U06 | PC-E02-04 · transportador | Alimentador de faja (rechazo del trommel) (205) | Confirmado |  |
| PC-E02-04-U07 | PC-E02-04 · transportador | Faja de retorno de rechazo al molino (206) | Confirmado |  |
| PC-E03-04-U01 | PC-E03-04 · sumidero | Cajón y acondicionamiento 1 (BX-02-201) | Confirmado |  |
| PC-E03-04-U02 | PC-E03-04 · sumidero | Cajón y acondicionamiento 2 (BX-02-202) | Confirmado |  |
| PC-E04-01-U07 | PC-E04-01 · Reactores de acondicionamiento | Cajón de transferencia (BX-301) | Confirmado |  |
| PC-E05-04-U01 | PC-E05-04 · bombas | Bombas de transferencia o bajo flujo · PMP-301A (PMP-301A) | Confirmado | Servicio P-300 (alimentación al tren PRELIX); se confirma en «bombas» porque PC-E04 no tiene posición de bombas. Se propone en D-09 si la gobernanza prefiere una posición PC-E04-07. |
| PC-E05-04-U02 | PC-E05-04 · bombas | Bombas de transferencia o bajo flujo · PMP-301B (PMP-301B) | Confirmado | Igual que PC-E05-04-U01 (reserva). |
| PC-E06-02-U02 | PC-E06-02 · recipiente de carbón cargado | Pesaje de lote (WIT-CAR-101) | Confirmado |  |
| PC-E06-03-U02 | PC-E06-03 · sistema de transferencia | Bomba de agua clarificada (P-RW-P) | Confirmado |  |
| PC-E06-04-U10 | PC-E06-04 · módulo de lavado de carbón segregado | Agua de enjuague (TK-RW-101) | Confirmado |  |
| PC-E07-01-U01 | PC-E07-01 · Módulo de elución | Bomba y recirculación (PU-05-505) | Confirmado |  |
| PC-E07-01-U04 | PC-E07-01 · Módulo de elución | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución (SP-401) | Confirmado |  |
| PC-E07-01-U05 | PC-E07-01 · Módulo de elución | Filtro de protección (FL-EL-101) | Confirmado |  |
| PC-E07-03-U01 | PC-E07-03 · intercambiador | Calentador del lazo (HT-05-504) | Confirmado |  |
| PC-E07-03-U03 | PC-E07-03 · intercambiador | Condensador según sistema OEM (CD-101) | Confirmado |  |
| PC-E07-03-U05 | PC-E07-03 · intercambiador | Sistema agua enfriamiento (CWS-101) | Confirmado |  |
| PC-E08-03-U01 | PC-E08-03 · tanque | Bomba alimentación EW (P-EW-101) | Confirmado |  |
| PC-E08-04-U02 | PC-E08-04 · ventilación | Detección fija y aviso (GD-EL-P) | Confirmado |  |
| PC-E08-05-U01 | PC-E08-05 · filtros | Tanque filtro PPR de lodos (FT-101) | Confirmado |  |
| PC-E09-01-U03 | PC-E09-01 · Horno de regeneración | Generador eléctrico de vapor para la activación en el horno (reserva) (SG-501) | Confirmado |  |
| PC-E09-03-U02 | PC-E09-03 · criba | Contención finos carbón (TK-FIN-101) | Confirmado |  |
| PC-E09-04-U01 | PC-E09-04 · transportador | Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t (MR-901) | Confirmado |  |
| PC-E09-06-U02 | PC-E09-06 · recipiente de carbón regenerado | Acondicionamiento carbón fresco (TK-FRESH-101) | Confirmado |  |
| PC-E10-01-U01 | PC-E10-01 · Espesador | Clarificación y separación de finos (700-SC-001) | Confirmado |  |
| PC-E10-02-U03 | PC-E10-02 · filtro | Hidrociclón de variante (HC-726-P) | Confirmado | Variante del PBO-500 (ALT); no se suma al caso base. |
| PC-E10-02-U04 | PC-E10-02 · filtro | Criba de desaguado de variante (SCR-727-P) | Confirmado | Variante del PBO-500 (ALT); no se suma al caso base. |
| PC-E10-03-U05 | PC-E10-03 · bombas | Sumidero y bombeo de contingencia (SMP-720-P) | Confirmado |  |
| PC-E10-04-U03 | PC-E10-04 · tanque de agua recuperada | Colector y manejo de filtrado (FTK-716-P) | Confirmado |  |
| PC-E10-05-U01 | PC-E10-05 · instalación de relaves | Bandas de torta (CV-717-P) | Confirmado |  |
| PC-E10-06-U08 | PC-E10-06 · Módulo de tratamiento de efluentes | Drenajes de contacto y no contacto (DRN-719-P) | Confirmado |  |
| PC-E10-07-U06 | PC-E10-07 · muestreador de descarga | Control de calidad del agua (QW-813-P) | Confirmado |  |
| PC-E11-02-U01 | PC-E11-02 · MCC | Tablero general del edificio de elución y tablero de calentadores CP-E001 (DB-401) | Confirmado |  |
| PC-E11-04-U03 | PC-E11-04 · laboratorio | Estación de control y laboratorio (LAB-608) | Confirmado | Estación de control de la sala de oro; se mantiene en «laboratorio» por su función analítica. |
| PC-E11-06-U05 | PC-E11-06 · sistemas de emergencia | Transferencia combustible (900-FP-002) | Confirmado |  |
| PC-E11-06-U06 | PC-E11-06 · sistemas de emergencia | Almacenamiento combustible (900-FU-001) | Confirmado |  |
| PC-E11-06-U12 | PC-E11-06 · sistemas de emergencia | Respaldo cargas críticas (UPS-101) | Confirmado |  |
| PC-E11-07-U05 | PC-E11-07 · Red de agua industrial | Refrigeración común (900-CW-001) | Confirmado |  |
| PC-E11-07-U06 | PC-E11-07 · Red de agua industrial | Drenajes servicios / condensados (900-DRN-001) | Confirmado |  |
| PC-E11-07-U11 | PC-E11-07 · Red de agua industrial | Agua sanitaria y efluente doméstico (900-SAN-001) | Confirmado |  |
| PC-E12-01-U03 | PC-E12-01 · Horno | Recipientes inoxidables de manejo (BAS-302-P) | Confirmado |  |
| PC-E12-01-U05 | PC-E12-01 · Horno | Acondicionamiento y secado (DRY-601) | Confirmado |  |
| PC-E12-01-U06 | PC-E12-01 · Horno | Estación de preparación de carga (MIX-603) | Confirmado |  |
| PC-E12-01-U08 | PC-E12-01 · Horno | Recipientes para oro de mufla (POT-302-P) | Confirmado |  |
| PC-E12-02-U02 | PC-E12-02 · extracción localizada | Recipientes segregados de residuos (BIN-606) | Confirmado |  |
