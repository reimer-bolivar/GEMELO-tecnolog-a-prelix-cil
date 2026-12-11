# Lista de interconexiones · tecnología PRELIX + CIL (PC)

**Código:** PC-IC-001 · **Revisión:** R00 · 11-12-2026 · Caso base D-01 (PRELIX 4 + CIL 8, PBO B-1), sin espesador de cabeza (D-02).

Cada fila dice qué corriente sale de un equipo y a qué equipo llega, por qué vía y con qué TAG de corriente o de línea. La lista completa está en [PC_INTERCONEXIONES_R00.csv](PC_INTERCONEXIONES_R00.csv). Abajo va el resumen, lo que se corrigió en la revisión y la hoja de cada equipo.

## Resumen

- **501 interconexiones** entre 292 de las 312 unidades del registro [PC_GD_UNIDADES_R04](PC_GD_UNIDADES_R04.md). Las 20 unidades sin interconexión son equivalencias, alternativas, paquetes o herramientas (tabla al final).
- **Fuentes.** PBO-500: 382 · Gemelo CIL: 78 · PBO-500 y gemelo CIL: 39 · Diseño PC: 2. «PBO-500» incluye la topología B-1 revisada a mano con las etiquetas del gemelo base; «gemelo CIL» son sus 114 líneas con TAG.
- **Representación en el gemelo 3D.** Modelo de etapa del PBO-500: 289 · Del modelo de los equipos (sin tramo propio en el gemelo): 172 · Corriente de sitio del PBO-500 (dibujada): 30 · Tramo generado en el gemelo: 8 · Diseño paramétrico PC: 2. «Modelo de etapa del PBO-500» quiere decir que el gemelo base la modela, pero no se revisó tramo por tramo en 3D.
- **Por medio:** Pulpa 60 · Agua de proceso 52 · Energía eléctrica 48 · Carbón 40 · Aire de proceso 34 · Reactivo 30 · Drenajes y derrames 27 · Control y datos 23 · Muestra 21 · Solución de elución 19 · Mineral 17 · Ácido 16 · Gases y venteos 16 · Medición 11 · Metal / doré 9 · Lodo de oro 8 · Cal (lechada) 7 · Aire comprimido / instrumentos 7 · Agua de servicio 6 · Agua fresca 6 · Agua de sellos 5 · Filtrado 4 · Efluente 3 · Torta 3 · Condensado y purga 3 · Chatarra 2 · Agitación 2 · Rechazo de desbaste 2 · Bolas de molienda 2 · Agua contra incendio 2 · Combustible 2 · Agua potable 2 · O₂ 2 · Residuos 2 · Agua cruda 2 · Aire con polvo 1 · Alivio de presión 1 · Cátodos (traslado manual) 1 · Vapor 1 · Puesta a tierra 1 · Gas 1.

Sentido de la lectura: **⇢ entra** es una corriente que llega al equipo; **sale ⇢** es una que sale de él. «Límite de batería» es lo que entra o sale de la planta (mina, pozos, atmósfera).

## Ejemplo: PC-E01-02 · tolva

La posición tiene dos tolvas. La de recepción ROM recibe el mineral de los camiones y alimenta la trituración. La de finos recibe el producto triturado y alimenta la molienda.

**PC-E01-02-U01 · Tolva de recepción ROM con parrilla y rompedor de rocas** · FC-E01-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro … | Cargador frontal | — | El cargador recoge las pilas ROM y vuelca en la tolva | IC-001 |
| ⇢ entra | Mineral | PC-E01-04-U01 · Báscula ROM [WIT-01-001] | Camión (volteo) | — | Volteo directo sobre la parrilla por el muro de volteo | IC-009 |
| sale ⇢ | Mineral | PC-E01-03-U01 · Alimentador primario [FE-01-101] | Chute / gravedad | S-101 | Compuerta de la tolva a la bandeja del alimentador (garganta y brida… | IC-002 |

**PC-E01-02-U02 · Tolva de finos de acero (forma parte del conjunto FDR-201)** · FDR-201 (≡ TF-001 del gemelo CIL)

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-04-U03 · Correa 108, producto SIM [CV-01-108] | Faja | S-201 | Cabeza de CV-01-108 al techo de la tolva de finos | IC-022 |
| sale ⇢ | Mineral | PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro … | Chute (rebose) | S-201 | Rebose de la tolva llena al TeleStacker: acopio de emergencia de S-2… | IC-003 |
| sale ⇢ | Mineral | PC-E01-03-U02 · Alimentador de molienda y báscula de banda [FDR-201] | Compuerta / gravedad | S-201 | Compuerta de guillotina de la tolva de finos al alimentador de banda… | IC-004 |

## Lo que se corrigió en la revisión

| # | Hallazgo | Corrección |
|---|---|---|
| 1 | La unidad de la tolva PC-E01-02 apuntaba a TF-001, la tolva de finos del gemelo CIL. En B-1 esa tolva forma parte de FDR-201 y el gemelo la dibujaba dos veces, una junto a la otra. La tolva de recepción ROM (FC-E01-001) no era unidad. | PC-E01-02-U01 es ahora la tolva de recepción ROM FC-E01-001 (con parrilla de 300 mm y rompedor). PC-E01-02-U02 es la tolva de finos (≡ TF-001), dibujada dentro de FDR-201. |
| 2 | Tres equipos del gemelo CIL duplicaban equipos de B-1 en 3D: la faja 110 (≡ CV-01-107) aislada en E −146, la faja 202 (≡ correa B500 de FDR-201) dibujada encima de esa correa y el contenedor SK-301 a 15 m de la criba. | Dejan de dibujarse y quedan como equivalencias. PC-E04-06-U02 pasa a ser el contenedor de rechazo FC-E03-001, junto a la criba de desbaste. |
| 3 | Las fajas 205 y 206 (rechazo del trómel) y el colector DC-102 son de la ruta CIL y no tienen conexión en B-1. | Pasan a «Alternativa (ruta CIL)». **Queda abierto:** el PBO-500 no define cómo se maneja el rechazo del trómel de ML-02-204; lo debe resolver ingeniería. |
| 4 | El lazo de 8 tanques CIL estaba incompleto: el registro AU500 llega a AGT-CIL-06, SCR-CIL-05 y TR-CIL-05. En 3D, CIL-07 y CIL-08 no tenían agitador. | Se agregan 7 unidades: AGT-CIL-07/08, SCR-CIL-06/07 y TR-CIL-06/07/08, con el diseño 3D del gemelo base y la posición del patrón de los tanques 4 a 6. |
| 5 | El aire de transferencia de los air-lift sale en el PBO-500 de BLW-401A/B, que su propio registro asigna al escenario CIL directo 6, no a B-1. | En la lista sale de los sopladores de proceso (PC-E11-11) por el panel PA-301, como en el gemelo CIL (300-AL-003). **Por confirmar con ingeniería.** |
| 6 | El pesómetro WIT-02-203 tenía como modelo el del tanque GBJ-3500, por un error del registro del PBO-500. | Corregido a Siemens Milltronics MSI + BW500, el fabricante que el mismo PBO-500 declara para ese TAG. |
| 7 | Registro de líneas INF-PL-PC-TUB R00: 22 extremos apuntaban a una unidad equivocada (por ejemplo, la bomba de clasificación como origen del retorno del dique, o la caseta de aire como salida de la columna de lavado ácido). | [INF-PL-PC-TUB_R01](cierre/INF-PL-PC-TUB_R01.csv) corrige esos 22 y precisa 32 extremos más que terminaban en un cabezal o en un grupo. |
| 8 | Las líneas del gemelo CIL que llegaban a su último tanque (tanque 5) no correspondían a B-1, que tiene 8. | Salida de colas y retorno de carbón regenerado reasignados a CIL-08; retorno de derrames a CIL-01, como en el PBO-500 (PMP-404 ≡ 227B). |
| 9 | Seis líneas retiradas por D-02 no cubrían todo lo que iba al espesador de cabeza. | Son 9 retiradas: se agregan el bypass de la criba al pozo, el agua escurrida del contenedor de astillas y la dilución secundaria del floculante. En B-1, esa agua va al sumidero de PRE → BX-301. |
| 10 | El lavado ácido tiene dos diseños: el del PBO-500 (WS-05-501 + TK-AW-101) y el del gemelo CIL (columna C-002 + 400-TK-002/003). El registro los equipara (C-002 ≡ TK-AW-101). | La lista muestra las corrientes de los dos, cada una con su fuente. **Queda abierto:** ingeniería debe elegir uno al cerrar el PFD de la etapa E06. |

Extremos corregidos en el registro de líneas: `300-SL-001-150-A1`, `300-AL-002-125-C1`, `300-SL-006-150-A1`, `300-SL-009-050-A1`, `500-CS-007-050-H1`, `4"-CS-405-R1`, `3"-CS-409-R1`, `3"-WD-445-P1`, `2"-HA-444-P1`, `1"-HC-441-P1`, `3"-WC-443-C1`, `4"-VG-450-P1`, `400-EL-001-050-S1`, `400-EL-002-050-S1`, `400-EL-009-050-S1`, `400-GV-003-300-P2`, `2"-WC-404-C1`, `400-FW-003-040-H1`, `500-CS-013-050-H1`, `2"-FW-701-A1`, `600-SL-003-200-H1`, `600-AL-001-100-C1`.

## Hojas por equipo

### PC-E01 · Recepción y alimentación

#### PC-E01-01 · Patio ROM

**PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro funcional del PBO-500)** · FC-E01-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-02-U02 · Tolva de finos de acero (forma parte del conjunto FD… | Chute (rebose) | S-201 | Rebose de la tolva llena al TeleStacker: acopio de emergencia de S-2… | IC-003 |
| ⇢ entra | Mineral | PC-E01-04-U01 · Báscula ROM [WIT-01-001] | Camión | — | Rampa al 9 % hasta el patio ROM a +8,0 m; pilas por lote a 37° | IC-008 |
| sale ⇢ | Mineral | PC-E01-02-U01 · Tolva de recepción ROM con parrilla y rompedor de ro… | Cargador frontal | — | El cargador recoge las pilas ROM y vuelca en la tolva | IC-001 |

#### PC-E01-02 · tolva

**PC-E01-02-U01 · Tolva de recepción ROM con parrilla y rompedor de rocas** · FC-E01-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro … | Cargador frontal | — | El cargador recoge las pilas ROM y vuelca en la tolva | IC-001 |
| ⇢ entra | Mineral | PC-E01-04-U01 · Báscula ROM [WIT-01-001] | Camión (volteo) | — | Volteo directo sobre la parrilla por el muro de volteo | IC-009 |
| sale ⇢ | Mineral | PC-E01-03-U01 · Alimentador primario [FE-01-101] | Chute / gravedad | S-101 | Compuerta de la tolva a la bandeja del alimentador (garganta y brida… | IC-002 |

**PC-E01-02-U02 · Tolva de finos de acero (forma parte del conjunto FDR-201)** · FDR-201 · CIL TF-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-04-U03 · Correa 108, producto SIM [CV-01-108] | Faja | S-201 | Cabeza de CV-01-108 al techo de la tolva de finos | IC-022 |
| sale ⇢ | Mineral | PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro … | Chute (rebose) | S-201 | Rebose de la tolva llena al TeleStacker: acopio de emergencia de S-2… | IC-003 |
| sale ⇢ | Mineral | PC-E01-03-U02 · Alimentador de molienda y báscula de banda [FDR-201] | Compuerta / gravedad | S-201 | Compuerta de guillotina de la tolva de finos al alimentador de banda… | IC-004 |

#### PC-E01-03 · alimentador

**PC-E01-03-U01 · Alimentador primario** · FE-01-101 · CIL 101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-02-U01 · Tolva de recepción ROM con parrilla y rompedor de ro… | Chute / gravedad | S-101 | Compuerta de la tolva a la bandeja del alimentador (garganta y brida… | IC-002 |
| ⇢ entra | Control y datos | PC-E11-06 · sistemas de emergencia (registro funcional) | Cable / bandeja | — | Sala eléctrica de la etapa (CCM y gabinete TwinSAFE); tirones Schmer… | IC-348 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U04 · Variadores de frecuencia [900-VFD-001] | Cable | — | Velocidad variable | IC-325 |
| sale ⇢ | Mineral | PC-E02-01-U01 · Trituradora primaria [CR-01-102] | Chute / gravedad | S-101 | Labio del alimentador sobre la boca de la chancadora primaria | IC-005 |

**PC-E01-03-U02 · Alimentador de molienda y báscula de banda** · FDR-201 · CIL 201

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-02-U02 · Tolva de finos de acero (forma parte del conjunto FD… | Compuerta / gravedad | S-201 | Compuerta de guillotina de la tolva de finos al alimentador de banda… | IC-004 |
| sale ⇢ | Mineral | PC-E03-01-U01 · Molino 1 húmedo de rejilla [ML-02-204] | Faja | S-201 | Correa B500 existente hasta el chute del molino 1 (24 h) | IC-006 |
| sale ⇢ | Medición | PC-E01-04-U02 · Pesómetro de alimentación [WIT-02-203] | Instrumento en línea | S-201 | Pesómetro MSI de un rodillo en la correa de alimentación al molino | IC-007 |

#### PC-E01-04 · báscula

**PC-E01-04-U01 · Báscula ROM** · WIT-01-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | Mina (camiones ROM) | Camión | — | Camión de 36 t húmedas: pesaje bruto − tara y registro de lote | IC-499 |
| sale ⇢ | Mineral | PC-E01-01-U01 · Pilas ROM por lote y acopio de emergencia (registro … | Camión | — | Rampa al 9 % hasta el patio ROM a +8,0 m; pilas por lote a 37° | IC-008 |
| sale ⇢ | Mineral | PC-E01-02-U01 · Tolva de recepción ROM con parrilla y rompedor de ro… | Camión (volteo) | — | Volteo directo sobre la parrilla por el muro de volteo | IC-009 |

**PC-E01-04-U02 · Pesómetro de alimentación** · WIT-02-203 · CIL 203

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E01-03-U02 · Alimentador de molienda y báscula de banda [FDR-201] | Instrumento en línea | S-201 | Pesómetro MSI de un rodillo en la correa de alimentación al molino | IC-007 |

#### PC-E01-05 · Muestreador de alimentación

**PC-E01-05-U01 · Muestreador de mineral** · SP-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E02-04-U03 · Correa 108, producto SIM [CV-01-108] | Corte transversal | S-201 · SP-002 | Incrementos de PSD, humedad y ley a la caseta de muestras | IC-023 |

### PC-E02 · Trituración y cribado

#### PC-E02-01 · Trituradora primaria

**PC-E02-01-U01 · Trituradora primaria** · CR-01-102 · CIL 102

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E01-03-U01 · Alimentador primario [FE-01-101] | Chute / gravedad | S-101 | Labio del alimentador sobre la boca de la chancadora primaria | IC-005 |
| sale ⇢ | Mineral | PC-E02-04-U01 · Correa 106, tramo fresco SIM [CV-01-106] | Chute / gravedad | S-101 | Descarga primaria a la cola de CV-01-106 | IC-010 |

#### PC-E02-02 · trituradora secundaria

**PC-E02-02-U01 · Trituradora secundaria** · CR-01-103 · CIL 103

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-04-U01 · Correa 106, tramo fresco SIM [CV-01-106] | Faja | S-101 + F-102 | Cabeza de CV-01-106 a la secundaria (bastidor en +14,6 m), pasando b… | IC-016 |
| sale ⇢ | Mineral | PC-E02-02-U02 · Trituradora final con retorno [CR-01-104] | Chute / gravedad | — | Secundaria sobre el cono en la torre única | IC-011 |

**PC-E02-02-U02 · Trituradora final con retorno** · CR-01-104 · CIL 104

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-02-U01 · Trituradora secundaria [CR-01-103] | Chute / gravedad | — | Secundaria sobre el cono en la torre única | IC-011 |
| sale ⇢ | Mineral | PC-E02-03-U01 · Criba vibratoria [SC-01-105] | Chute / gravedad | F-101 | Cono sobre la criba; chute forrado (F-101 deja de ser correa) | IC-012 |

#### PC-E02-03 · criba

**PC-E02-03-U01 · Criba vibratoria** · SC-01-105 · CIL 105

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-02-U02 · Trituradora final con retorno [CR-01-104] | Chute / gravedad | F-101 | Cono sobre la criba; chute forrado (F-101 deja de ser correa) | IC-012 |
| sale ⇢ | Aire con polvo | PC-E02-06-U01 · Captación de polvo [DC-101] | Ducto | — | Campanas de la torre de trituración y de las colas de CV-01-106/107/… | IC-015 |
| sale ⇢ | Mineral | PC-E02-04-U02 · Correa 107, retorno SIM [CV-01-107] | Chute / gravedad | F-102 | Sobretamaño de los 2 pisos a la cola de CV-01-107 | IC-013 |
| sale ⇢ | Mineral | PC-E02-04-U03 · Correa 108, producto SIM [CV-01-108] | Chute / gravedad | S-201 | Pasante → bandeja → tolva → CV-01-108 | IC-014 |

#### PC-E02-04 · transportador

**PC-E02-04-U01 · Correa 106, tramo fresco SIM** · CV-01-106 · CIL 106

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-01-U01 · Trituradora primaria [CR-01-102] | Chute / gravedad | S-101 | Descarga primaria a la cola de CV-01-106 | IC-010 |
| ⇢ entra | Mineral | PC-E02-04-U02 · Correa 107, retorno SIM [CV-01-107] | Faja + chute | F-102 | Retorno a CV-01-106 aguas arriba de MG-01-109 (circuito cerrado con … | IC-020 |
| sale ⇢ | Chatarra | PC-E02-05-U01 · Separador magnético [MG-01-109] | Separación magnética sobre la banda | — | El separador retira la chatarra de la carga de CV-01-106 | IC-019 |
| sale ⇢ | Drenajes y derrames | PC-E02-06 · Colector de polvo (registro funcional) | Canaleta | — | Faldones y canaletas de derrames al sumidero de la torre (FC-E01-004) | IC-017 |
| sale ⇢ | Mineral | PC-E02-02-U01 · Trituradora secundaria [CR-01-103] | Faja | S-101 + F-102 | Cabeza de CV-01-106 a la secundaria (bastidor en +14,6 m), pasando b… | IC-016 |
| sale ⇢ | Medición | PC-E01-04 · báscula (registro funcional) | Instrumento en línea | S-101 | Pesómetro 1 (MSI + BW500) del mineral fresco (FC-E01-003) | IC-018 |

**PC-E02-04-U02 · Correa 107, retorno SIM** · CV-01-107 · CIL 107

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-03-U01 · Criba vibratoria [SC-01-105] | Chute / gravedad | F-102 | Sobretamaño de los 2 pisos a la cola de CV-01-107 | IC-013 |
| sale ⇢ | Mineral | PC-E02-04-U01 · Correa 106, tramo fresco SIM [CV-01-106] | Faja + chute | F-102 | Retorno a CV-01-106 aguas arriba de MG-01-109 (circuito cerrado con … | IC-020 |
| sale ⇢ | Muestra | PC-E01-04 · báscula (registro funcional) | Muestreador de cabeza | F-102 | Pesómetro 2 y muestreador lineal en el chute de cabeza de CV-01-107 … | IC-021 |

**PC-E02-04-U03 · Correa 108, producto SIM** · CV-01-108 · CIL 108

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Mineral | PC-E02-03-U01 · Criba vibratoria [SC-01-105] | Chute / gravedad | S-201 | Pasante → bandeja → tolva → CV-01-108 | IC-014 |
| sale ⇢ | Mineral | PC-E01-02-U02 · Tolva de finos de acero (forma parte del conjunto FD… | Faja | S-201 | Cabeza de CV-01-108 al techo de la tolva de finos | IC-022 |
| sale ⇢ | Muestra | PC-E01-05-U01 · Muestreador de mineral [SP-101] | Corte transversal | S-201 · SP-002 | Incrementos de PSD, humedad y ley a la caseta de muestras | IC-023 |

**PC-E02-04-U04 · Faja de retorno de sobretamaño a cónica (nueva)** · CIL 110

Sin interconexión propia. Equivalente del gemelo CIL de un equipo que ya está en B-1; sus conexiones son las del equipo base.

**PC-E02-04-U05 · Faja de alimentación al molino** · CIL 202

Sin interconexión propia. Equivalente del gemelo CIL de un equipo que ya está en B-1; sus conexiones son las del equipo base.

**PC-E02-04-U06 · Alimentador de faja (rechazo del trommel)** · CIL 205

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

**PC-E02-04-U07 · Faja de retorno de rechazo al molino** · CIL 206

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

#### PC-E02-05 · detector de metales

**PC-E02-05-U01 · Separador magnético** · MG-01-109 · CIL 109

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Chatarra | PC-E02-04-U01 · Correa 106, tramo fresco SIM [CV-01-106] | Separación magnética sobre la banda | — | El separador retira la chatarra de la carga de CV-01-106 | IC-019 |
| sale ⇢ | Chatarra | PC-E02-06 · Colector de polvo (registro funcional) | Chute | — | Chatarra a contenedor de 1 m³ en el terreno (FC-E01-004) | IC-024 |

#### PC-E02-06 · Colector de polvo

**PC-E02-06-U01 · Captación de polvo** · DC-101 · CIL DC-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire con polvo | PC-E02-03-U01 · Criba vibratoria [SC-01-105] | Ducto | — | Campanas de la torre de trituración y de las colas de CV-01-106/107/… | IC-015 |

**PC-E02-06-U02 · Colector de polvo de mangas (criba)** · CIL DC-102

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

### PC-E03 · Molienda y clasificación

#### PC-E03-01 · Molino

**PC-E03-01-U01 · Molino 1 húmedo de rejilla** · ML-02-204 · CIL 204

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | M-201 | Agua de dilución a la alimentación del molino 1 | IC-377 |
| ⇢ entra | Bolas de molienda | PC-E11-05 · taller (registro funcional) | Puente grúa | — | Carga de bolas: tolva junto al portón → cubeta → tolva del molino (F… | IC-346 |
| ⇢ entra | Mineral | PC-E01-03-U02 · Alimentador de molienda y báscula de banda [FDR-201] | Faja | S-201 | Correa B500 existente hasta el chute del molino 1 (24 h) | IC-006 |
| ⇢ entra | Pulpa | PC-E03-02-U01 · Hidrociclón 1 [CY-02-209] | Tubería por gravedad | M-212 | Descarga de ciclones 209 al molino 1 (pendiente ≥ 20 %) | IC-027 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 13,8 kV / 480 V molienda | Alimentador de fuerza | IC-304 |
| sale ⇢ | Pulpa | PC-E03-04-U01 · Cajón y acondicionamiento 1 [BX-02-201] | Chute / gravedad | — | Descarga por trómel al cajón 1 | IC-025 |

**PC-E03-01-U02 · Molino 2 húmedo de rebose** · ML-02-210 · CIL 210

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Bolas de molienda | PC-E11-05 · taller (registro funcional) | Puente grúa | — | Carga de bolas del molino 2 (FC-E02-005) | IC-347 |
| ⇢ entra | Pulpa | PC-E03-02-U01 · Hidrociclón 1 [CY-02-209] | Tubería por gravedad | M-203 | Rebose de ciclones 209 al molino 2 | IC-028 |
| ⇢ entra | Pulpa | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | Tubería por gravedad | M-222 | Descarga de ciclones 213 al molino 2 | IC-030 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 13,8 kV / 480 V molienda | Alimentador de fuerza | IC-305 |
| sale ⇢ | Pulpa | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Chute / gravedad | — | Descarga por rebose al cajón 2 | IC-026 |

#### PC-E03-02 · hidrociclones

**PC-E03-02-U01 · Hidrociclón 1** · CY-02-209 · CIL 209

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E03-03-U01 · Bomba de clasificación 1 [PU-02-207] | Tubería | M-211 | Montante bombeado al distribuidor de ciclones | IC-034 |
| ⇢ entra | Pulpa | PC-E03-03-U03 · Bombas de alimentación a ciclones · PMP-201A [PMP-20… | Tubería | M-211 | Reserva: te del montante con 2 válvulas de cuchilla | IC-038 |
| sale ⇢ | Pulpa | PC-E03-01-U01 · Molino 1 húmedo de rejilla [ML-02-204] | Tubería por gravedad | M-212 | Descarga de ciclones 209 al molino 1 (pendiente ≥ 20 %) | IC-027 |
| sale ⇢ | Pulpa | PC-E03-01-U02 · Molino 2 húmedo de rebose [ML-02-210] | Tubería por gravedad | M-203 | Rebose de ciclones 209 al molino 2 | IC-028 |
| sale ⇢ | Muestra | PC-E03-06 · Muestreador de rebose (registro funcional) | Toma de muestra | M-212 · M-203 | Muestreo de clasificación (FC-E02-004) | IC-029 |

**PC-E03-02-U02 · Hidrociclón 2** · CY-02-213 · CIL 213

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E03-03-U02 · Bomba de clasificación 2 [PU-02-211] | Tubería | M-221 | Montante bombeado al distribuidor de ciclones | IC-036 |
| ⇢ entra | Pulpa | PC-E03-03-U04 · Bombas de alimentación a ciclones · PMP-201B [PMP-20… | Tubería | M-221 | Reserva: te del montante con 2 válvulas de cuchilla | IC-039 |
| sale ⇢ | Pulpa | PC-E03-01-U02 · Molino 2 húmedo de rebose [ML-02-210] | Tubería por gravedad | M-222 | Descarga de ciclones 213 al molino 2 | IC-030 |
| sale ⇢ | Pulpa | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (inicio de… | Tubería por gravedad | 200-SL-213A/B + 200-SL-213A-100-A1 + 200-SL-213B-100-A1 | Rebose de ciclones 213 al cajón colector (inicio de S-203) · Gemelo … | IC-031 |

**PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (inicio de S11)** · CIL OB-213

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | Tubería por gravedad | 200-SL-213A/B + 200-SL-213A-100-A1 + 200-SL-213B-100-A1 | Rebose de ciclones 213 al cajón colector (inicio de S-203) · Gemelo … | IC-031 |
| sale ⇢ | Pulpa | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Tubería por gravedad | S-203 + 300-SL-001-150-A1 | Rebose fino (P80 75 µm) a la caja de quiebre de la criba de desbaste… | IC-032 |
| sale ⇢ | Muestra | PC-E03-06-U01 · Muestreador de rebose fino [SP-201] | Corte de muestra | S-203 | Muestreador de rebose fino | IC-033 |

#### PC-E03-03 · bomba de pulpa

**PC-E03-03-U01 · Bomba de clasificación 1** · PU-02-207 · CIL 207

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de sellos | PC-E11-07 · Red de agua industrial (registro funcional) | Tubería | — | Agua de sello del prensaestopas (FC-E02-002) | IC-358 |
| ⇢ entra | Pulpa | PC-E03-04-U01 · Cajón y acondicionamiento 1 [BX-02-201] | Tubería (succión) | — | Succión de la bomba de clasificación | IC-040 |
| sale ⇢ | Pulpa | PC-E03-02-U01 · Hidrociclón 1 [CY-02-209] | Tubería | M-211 | Montante bombeado al distribuidor de ciclones | IC-034 |
| sale ⇢ | Medición | PC-E03-05-U01 · Medición de caudal y densidad de clasificación (regi… | Instrumento en línea | M-211 | Caudal y densidad de clasificación | IC-035 |

**PC-E03-03-U02 · Bomba de clasificación 2** · PU-02-211 · CIL 211

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de sellos | PC-E11-07 · Red de agua industrial (registro funcional) | Tubería | — | Agua de sello del prensaestopas (FC-E02-002) | IC-359 |
| ⇢ entra | Pulpa | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Tubería (succión) | — | Succión de la bomba de clasificación | IC-043 |
| sale ⇢ | Pulpa | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | Tubería | M-221 | Montante bombeado al distribuidor de ciclones | IC-036 |
| sale ⇢ | Medición | PC-E03-05-U01 · Medición de caudal y densidad de clasificación (regi… | Instrumento en línea | M-221 | Caudal y densidad de clasificación | IC-037 |

**PC-E03-03-U03 · Bombas de alimentación a ciclones · PMP-201A** · PMP-201A

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de sellos | PC-E11-07 · Red de agua industrial (registro funcional) | Tubería | — | Agua de sello del prensaestopas (FC-E02-002) | IC-360 |
| ⇢ entra | Pulpa | PC-E03-04-U01 · Cajón y acondicionamiento 1 [BX-02-201] | Tubería (succión) | — | Succión de la bomba de reserva | IC-041 |
| sale ⇢ | Pulpa | PC-E03-02-U01 · Hidrociclón 1 [CY-02-209] | Tubería | M-211 | Reserva: te del montante con 2 válvulas de cuchilla | IC-038 |

**PC-E03-03-U04 · Bombas de alimentación a ciclones · PMP-201B** · PMP-201B

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de sellos | PC-E11-07 · Red de agua industrial (registro funcional) | Tubería | — | Agua de sello del prensaestopas (FC-E02-002) | IC-361 |
| ⇢ entra | Pulpa | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Tubería (succión) | — | Succión de la bomba de reserva | IC-044 |
| sale ⇢ | Pulpa | PC-E03-02-U02 · Hidrociclón 2 [CY-02-213] | Tubería | M-221 | Reserva: te del montante con 2 válvulas de cuchilla | IC-039 |

#### PC-E03-04 · sumidero

**PC-E03-04-U01 · Cajón y acondicionamiento 1** · BX-02-201

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | M-201 | Agua al cajón 1 | IC-378 |
| ⇢ entra | Pulpa | PC-E03-01-U01 · Molino 1 húmedo de rejilla [ML-02-204] | Chute / gravedad | — | Descarga por trómel al cajón 1 | IC-025 |
| sale ⇢ | Drenajes y derrames | PC-E03-04-U03 · Bomba sumergible de sumidero (nave de molienda) [227A] | Tubería DN150 por gravedad | — | Rebose de emergencia del cajón a la canaleta de derrames → sumidero | IC-042 |
| sale ⇢ | Pulpa | PC-E03-03-U01 · Bomba de clasificación 1 [PU-02-207] | Tubería (succión) | — | Succión de la bomba de clasificación | IC-040 |
| sale ⇢ | Pulpa | PC-E03-03-U03 · Bombas de alimentación a ciclones · PMP-201A [PMP-20… | Tubería (succión) | — | Succión de la bomba de reserva | IC-041 |

**PC-E03-04-U02 · Cajón y acondicionamiento 2** · BX-02-202

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | M-202 | Agua al cajón 2 | IC-379 |
| ⇢ entra | Drenajes y derrames | PC-E03-04-U03 · Bomba sumergible de sumidero (nave de molienda) [227A] | Tubería DN65 | — | Bomba vertical del sumidero de la nave de molienda al cajón 2 (FC-E0… | IC-046 |
| ⇢ entra | Pulpa | PC-E03-01-U02 · Molino 2 húmedo de rebose [ML-02-210] | Chute / gravedad | — | Descarga por rebose al cajón 2 | IC-026 |
| sale ⇢ | Drenajes y derrames | PC-E03-04-U03 · Bomba sumergible de sumidero (nave de molienda) [227A] | Tubería DN150 por gravedad | — | Rebose de emergencia del cajón a la canaleta de derrames → sumidero | IC-045 |
| sale ⇢ | Pulpa | PC-E03-03-U02 · Bomba de clasificación 2 [PU-02-211] | Tubería (succión) | — | Succión de la bomba de clasificación | IC-043 |
| sale ⇢ | Pulpa | PC-E03-03-U04 · Bombas de alimentación a ciclones · PMP-201B [PMP-20… | Tubería (succión) | — | Succión de la bomba de reserva | IC-044 |

**PC-E03-04-U03 · Bomba sumergible de sumidero (nave de molienda)** · CIL 227A

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Drenajes y derrames | PC-E03-04-U01 · Cajón y acondicionamiento 1 [BX-02-201] | Tubería DN150 por gravedad | — | Rebose de emergencia del cajón a la canaleta de derrames → sumidero | IC-042 |
| ⇢ entra | Drenajes y derrames | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Tubería DN150 por gravedad | — | Rebose de emergencia del cajón a la canaleta de derrames → sumidero | IC-045 |
| sale ⇢ | Drenajes y derrames | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Tubería DN65 | — | Bomba vertical del sumidero de la nave de molienda al cajón 2 (FC-E0… | IC-046 |

#### PC-E03-05 · instrumentación de densidad

**PC-E03-05-U01 · Medición de caudal y densidad de clasificación (registro funcional del PBO-500)** · FC-E02-003

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E03-03-U01 · Bomba de clasificación 1 [PU-02-207] | Instrumento en línea | M-211 | Caudal y densidad de clasificación | IC-035 |
| ⇢ entra | Medición | PC-E03-03-U02 · Bomba de clasificación 2 [PU-02-211] | Instrumento en línea | M-221 | Caudal y densidad de clasificación | IC-037 |

#### PC-E03-06 · Muestreador de rebose

**PC-E03-06-U01 · Muestreador de rebose fino** · SP-201

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (inicio de… | Corte de muestra | S-203 | Muestreador de rebose fino | IC-033 |

### PC-E04 · Prelixiviación PRELIX

#### PC-E04-01 · Reactores de acondicionamiento

**PC-E04-01-U01 · Reactor de cabecera** · PRE-01 · CIL PL-1

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-449 |
| ⇢ entra | Cal (lechada) | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Tubería | — | Cal → TK-03-300 · NaCN → caja PRE-01 | IC-060 |
| ⇢ entra | Pulpa | PC-E05-04-U01 · Bombas de transferencia o bajo flujo · PMP-301A [PMP… | Tubería | P-300 | Alimentación al tren PRELIX | IC-114 |
| ⇢ entra | Pulpa | PC-E05-04-U02 · Bombas de transferencia o bajo flujo · PMP-301B [PMP… | Tubería | P-300 | Alimentación al tren PRELIX | IC-116 |
| ⇢ entra | Reactivo | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Tubería (anillo NaCN/cal) | NaCN/cal | NaCN a la caja de PRE-01 | IC-420 |
| ⇢ entra | Reactivo | PC-E11-09-U10 · Bomba dosificadora 03 [800-DB-003] | Tubería (cruce) | NaCN/cal | Reserva de 800-DB-001 | IC-424 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-306 |
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-049 |
| sale ⇢ | Pulpa | PC-E04-01-U02 · Segundo reactor [PRE-02] | Cascada por gravedad | P-301 | ≈ 3,6 h por tanque | IC-047 |
| sale ⇢ | Pulpa | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Canaleta de desvío | Bypass PRE | Desvío por tanque con compuertas (mantenimiento) · PRE-01 → PRE-04 | IC-048 |

**PC-E04-01-U02 · Segundo reactor** · PRE-02 · CIL PL-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-450 |
| ⇢ entra | Pulpa | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Cascada por gravedad | P-301 | ≈ 3,6 h por tanque | IC-047 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-307 |
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-051 |
| sale ⇢ | Pulpa | PC-E04-01-U03 · Tercer reactor [PRE-03] | Cascada por gravedad | P-302 | ≈ 3,6 h por tanque | IC-050 |

**PC-E04-01-U03 · Tercer reactor** · PRE-03

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-451 |
| ⇢ entra | Pulpa | PC-E04-01-U02 · Segundo reactor [PRE-02] | Cascada por gravedad | P-302 | ≈ 3,6 h por tanque | IC-050 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-308 |
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-053 |
| sale ⇢ | Pulpa | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Cascada por gravedad | P-303 | ≈ 3,6 h por tanque | IC-052 |

**PC-E04-01-U04 · Entrega del tren PRE a CIL** · PRE-04

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-452 |
| ⇢ entra | Pulpa | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Canaleta de desvío | Bypass PRE | Desvío por tanque con compuertas (mantenimiento) · PRE-01 → PRE-04 | IC-048 |
| ⇢ entra | Pulpa | PC-E04-01-U03 · Tercer reactor [PRE-03] | Cascada por gravedad | P-303 | ≈ 3,6 h por tanque | IC-052 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-309 |
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-055 |
| sale ⇢ | Pulpa | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Canaleta por gravedad | P-304 | Cascada PRE-04 → CIL-01 de 0,25 m | IC-054 |
| sale ⇢ | Medición | PC-E04-02-U02 · Instrumentación y protecciones de PRELIX (registro f… | Instrumento en línea | — | Instrumentación y protecciones de PRELIX (OD, pH, nivel) | IC-058 |
| sale ⇢ | Muestra | PC-E04-05 · muestreador de pulpa (registro funcional) | Toma pareada | P-304 | Tomas pareadas cada 2 h: Au sólido y Au en solución por separado (FC… | IC-056 |
| sale ⇢ | Muestra | PC-E04-05-U01 · Puntos de muestreo de rechazo y alimentación CIL [SP… | Corte transversal | P-304 | Muestreador lineal sobre P-304 (abertura 30 mm) | IC-057 |

**PC-E04-01-U05 · Pulmón y acondicionamiento** · TK-03-300

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agitación | PC-E04-01-U06 · Agitador de acondicionamiento [AGT-301] | Accionamiento mecánico | — | Impulsor tipo paraguas con tubo de aspiración en TK-03-300 | IC-061 |
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | A-301 | Ajuste de densidad con FIT propio (FC-E03-002) | IC-380 |
| ⇢ entra | Cal (lechada) | PC-E11-09-U04 · Preparación y dosificación de cal [SYS-805] | Tubería (anillo NaCN/cal) | NaCN/cal | Cal al tanque de acondicionamiento | IC-411 |
| ⇢ entra | Pulpa | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Canaleta cerrada | — | Pasante de la criba por bandeja y canaleta (≥ 3 %) a la boca del tan… | IC-066 |
| sale ⇢ | Cal (lechada) | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería | — | Cal → TK-03-300 · NaCN → caja PRE-01 | IC-060 |
| sale ⇢ | Pulpa | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Rebose por gravedad | — | Nivel fijo a −0,35 m del borde; rebose con caída > 1 m | IC-059 |

**PC-E04-01-U06 · Agitador de acondicionamiento** · AGT-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del tanque de acondicionamiento | IC-310 |
| sale ⇢ | Agitación | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Accionamiento mecánico | — | Impulsor tipo paraguas con tubo de aspiración en TK-03-300 | IC-061 |

**PC-E04-01-U07 · Cajón de transferencia** · BX-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Drenajes y derrames | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-049 |
| ⇢ entra | Drenajes y derrames | PC-E04-01-U02 · Segundo reactor [PRE-02] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-051 |
| ⇢ entra | Drenajes y derrames | PC-E04-01-U03 · Tercer reactor [PRE-03] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-053 |
| ⇢ entra | Drenajes y derrames | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Válvula de fondo + canal + sumidero | — | Vaciado al sumidero de drenajes de PRE → BX-301 | IC-055 |
| ⇢ entra | Drenajes y derrames | PC-E04-03-U01 · Contención secundaria del tren PRELIX (muro y losa c… | Losa con pendiente a sumidero | — | Contención secundaria del tren PRELIX al sumidero de PRE | IC-064 |
| ⇢ entra | Drenajes y derrames | PC-E04-06-U02 · Rechazo, captación y manejo de desbaste (contenedor … | Canal + sumidero + bomba vertical | — | Agua escurrida al sumidero de drenajes de PRE → BX-301 (el Au en sol… | IC-070 |
| ⇢ entra | Pulpa | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Rebose por gravedad | — | Nivel fijo a −0,35 m del borde; rebose con caída > 1 m | IC-059 |
| sale ⇢ | Pulpa | PC-E05-04-U01 · Bombas de transferencia o bajo flujo · PMP-301A [PMP… | Tubería (succión) | — | Succión inundada; lazo LIT-BX-301 → VFD de la bomba de servicio | IC-062 |
| sale ⇢ | Pulpa | PC-E05-04-U02 · Bombas de transferencia o bajo flujo · PMP-301B [PMP… | Tubería (succión) | — | Succión inundada; lazo LIT-BX-301 → VFD de la bomba de servicio | IC-063 |

#### PC-E04-02 · instrumentación

**PC-E04-02-U01 · Densimetría y alimentación A-301 de PRELIX (registro funcional del PBO-500)** · FC-E03-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E05-04-U01 · Bombas de transferencia o bajo flujo · PMP-301A [PMP… | Instrumento en línea | P-300 | Densimetría y caudal de alimentación a PRELIX (FC-E03-002) | IC-115 |

**PC-E04-02-U02 · Instrumentación y protecciones de PRELIX (registro funcional del PBO-500)** · FC-E03-005

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Instrumento en línea | — | Instrumentación y protecciones de PRELIX (OD, pH, nivel) | IC-058 |

#### PC-E04-03 · contención

**PC-E04-03-U01 · Contención secundaria del tren PRELIX (muro y losa con pendiente a sumidero)** 

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Losa con pendiente a sumidero | — | Contención secundaria del tren PRELIX al sumidero de PRE | IC-064 |

#### PC-E04-04 · Sistema de monitoreo ambiental

**PC-E04-04-U01 · Estación de monitoreo ambiental de PRELIX (HCN, viento, polvo)** 

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Señal | — | HCN, viento y polvo al sistema de control | IC-065 |

#### PC-E04-05 · muestreador de pulpa

**PC-E04-05-U01 · Puntos de muestreo de rechazo y alimentación CIL** · SP-301 · CIL SP-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Corte transversal | P-304 | Muestreador lineal sobre P-304 (abertura 30 mm) | IC-057 |

#### PC-E04-06 · Criba de desbaste y manejo de rechazo (propuesta D-09)

**PC-E04-06-U01 · Criba de desbaste** · SC-03-301 · CIL 216-1

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | A-301 | Flauta de lavado por pulsos de la criba de desbaste | IC-381 |
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 300-PW-001-050-A1 | Agua de proceso a rociadores de 216-1 | IC-395 |
| ⇢ entra | Pulpa | PC-E03-02-U03 · Cajón colector del rebose de ciclones 213 (inicio de… | Tubería por gravedad | S-203 + 300-SL-001-150-A1 | Rebose fino (P80 75 µm) a la caja de quiebre de la criba de desbaste… | IC-032 |
| sale ⇢ | Pulpa | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Canaleta cerrada | — | Pasante de la criba por bandeja y canaleta (≥ 3 %) a la boca del tan… | IC-066 |
| sale ⇢ | Pulpa | PC-E04-06-U02 · Rechazo, captación y manejo de desbaste (contenedor … | Tubería | — | SC-03-301 → FC-E03-001 | IC-067 |
| sale ⇢ | Rechazo de desbaste | PC-E04-06-U02 · Rechazo, captación y manejo de desbaste (contenedor … | Chute | — | Retenido (astillas y orgánicos) al contenedor: escurrir, pesar, cara… | IC-068 |

**PC-E04-06-U02 · Rechazo, captación y manejo de desbaste (contenedor de astillas)** · FC-E03-001 · CIL SK-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Tubería | — | SC-03-301 → FC-E03-001 | IC-067 |
| ⇢ entra | Rechazo de desbaste | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Chute | — | Retenido (astillas y orgánicos) al contenedor: escurrir, pesar, cara… | IC-068 |
| sale ⇢ | Drenajes y derrames | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Canal + sumidero + bomba vertical | — | Agua escurrida al sumidero de drenajes de PRE → BX-301 (el Au en sol… | IC-070 |
| sale ⇢ | Rechazo de desbaste | PC-E10-05-U02 · Instalación de relaves filtrados [TSF-718-P] | Camión | — | Rechazo caracterizado a la celda de rechazos del depósito de relaves… | IC-069 |

### PC-E05 · Lixiviación y adsorción CIL

#### PC-E05-01 · Reactores CIL

**PC-E05-01-U01 · Reactor CIL-01** · CIL-01 · CIL 221-1

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | — | L-505 (5 t/d de agua) va a SMP-P0-01 → CIL-01 | IC-172 |
| ⇢ entra | Agua de proceso | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Tubería | — | P-SMP-101 → retorno de Z05 a CIL-01 | IC-198 |
| ⇢ entra | Aire de proceso | PC-E05-02-U01 · Agitadores de reactores · AGT-CIL-01 [AGT-CIL-01] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-099 |
| ⇢ entra | Cal (lechada) | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería | 300-LM-001 + 300-LM-001-025-A1 | Lechada de cal (pH) · Gemelo CIL: Lechada de cal de LS-301 al tanque… | IC-408 |
| ⇢ entra | Carbón | PC-E05-07-U02 · Air-lift, eductores o bombas de carbón · TR-CIL-02 [… | Air-lift | TR-CIL-02 | Carbón a contracorriente de CIL-02 a CIL-01 | IC-138 |
| ⇢ entra | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Tubería | PMP-404 | Retorno de derrames de la contención a CIL-01 (30 m³/h) | IC-118 |
| ⇢ entra | Pulpa | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Canaleta por gravedad | P-304 | Cascada PRE-04 → CIL-01 de 0,25 m | IC-054 |
| ⇢ entra | Pulpa | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Tubería | 300-SL-009-050-A1 | PMP-404 → retorno de derrames a CIL-01 · Gemelo CIL: Retorno del sum… | IC-117 |
| ⇢ entra | Pulpa | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Tubería por gravedad | 300-SL-005-100-A1 | Bajo tamaño (pulpa) de vuelta a CIL-01 · Gemelo CIL: Bajo tamaño de … | IC-145 |
| ⇢ entra | Reactivo | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería | — | NaCN de refuerzo | IC-406 |
| ⇢ entra | Reactivo | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Tubería | 300-CN-001-025-D1 | Solución de NaCN 20 % a tanques CIL 1 y 2 | IC-421 |
| sale ⇢ | Carbón | PC-E05-07-U01 · Air-lift, eductores o bombas de carbón · TR-CIL-01 [… | Boca de succión | — | Pie del air-lift en CIL-01 | IC-072 |
| sale ⇢ | Carbón | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Tubería | 300-CS-001-100-B1 | Airlift KT-100: carbón cargado del tanque 1 a la criba 216-3 | IC-073 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-074 |
| sale ⇢ | Pulpa | PC-E05-03-U01 · Cribas de transferencia interetapa · SCR-CIL-01 [SCR… | Malla interetapa | — | La pulpa de CIL-01 pasa por la malla (el carbón queda en el tanque) | IC-071 |
| sale ⇢ | Muestra | PC-E05-05-U01 · Caseta de analizadores del tanque CIL 1 [AP-301] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-075 |

**PC-E05-01-U02 · Reactor CIL-02** · CIL-02 · CIL 221-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U02 · Agitadores de reactores · AGT-CIL-02 [AGT-CIL-02] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-100 |
| ⇢ entra | Carbón | PC-E05-07-U03 · Air-lift, eductores o bombas de carbón · TR-CIL-03 [… | Air-lift | TR-CIL-03 | Carbón a contracorriente de CIL-03 a CIL-02 | IC-139 |
| ⇢ entra | Pulpa | PC-E05-03-U01 · Cribas de transferencia interetapa · SCR-CIL-01 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-02 | IC-107 |
| sale ⇢ | Carbón | PC-E05-07-U02 · Air-lift, eductores o bombas de carbón · TR-CIL-02 [… | Boca de succión | — | Pie del air-lift en CIL-02 | IC-077 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-078 |
| sale ⇢ | Pulpa | PC-E05-03-U02 · Cribas de transferencia interetapa · SCR-CIL-02 [SCR… | Malla interetapa | — | La pulpa de CIL-02 pasa por la malla (el carbón queda en el tanque) | IC-076 |

**PC-E05-01-U03 · Reactor CIL-03** · CIL-03 · CIL 221-3

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U03 · Agitadores de reactores · AGT-CIL-03 [AGT-CIL-03] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-101 |
| ⇢ entra | Carbón | PC-E05-07-U04 · Air-lift, eductores o bombas de carbón · TR-CIL-04 [… | Air-lift | TR-CIL-04 | Carbón a contracorriente de CIL-04 a CIL-03 | IC-140 |
| ⇢ entra | Pulpa | PC-E05-03-U02 · Cribas de transferencia interetapa · SCR-CIL-02 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-03 | IC-108 |
| sale ⇢ | Carbón | PC-E05-07-U03 · Air-lift, eductores o bombas de carbón · TR-CIL-03 [… | Boca de succión | — | Pie del air-lift en CIL-03 | IC-080 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-081 |
| sale ⇢ | Pulpa | PC-E05-03-U03 · Cribas de transferencia interetapa · SCR-CIL-03 [SCR… | Malla interetapa | — | La pulpa de CIL-03 pasa por la malla (el carbón queda en el tanque) | IC-079 |
| sale ⇢ | Muestra | PC-E05-05-U02 · Caseta de analizadores del tanque CIL 3 [AP-303] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-082 |

**PC-E05-01-U04 · Reactor CIL-04** · CIL-04 · CIL 221-4

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U04 · Agitadores de reactores · AGT-CIL-04 [AGT-CIL-04] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-102 |
| ⇢ entra | Carbón | PC-E05-07-U05 · Air-lift, eductores o bombas de carbón · TR-CIL-05 [… | Air-lift | TR-CIL-05 | Carbón a contracorriente de CIL-05 a CIL-04 | IC-141 |
| ⇢ entra | Pulpa | PC-E05-03-U03 · Cribas de transferencia interetapa · SCR-CIL-03 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-04 | IC-109 |
| ⇢ entra | Reactivo | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería | — | NaCN y cal de refuerzo | IC-407 |
| sale ⇢ | Carbón | PC-E05-07-U04 · Air-lift, eductores o bombas de carbón · TR-CIL-04 [… | Boca de succión | — | Pie del air-lift en CIL-04 | IC-084 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-085 |
| sale ⇢ | Pulpa | PC-E05-03-U04 · Cribas de transferencia interetapa · SCR-CIL-04 [SCR… | Malla interetapa | — | La pulpa de CIL-04 pasa por la malla (el carbón queda en el tanque) | IC-083 |

**PC-E05-01-U05 · Reactor CIL-05** · CIL-05 · CIL 221-5

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U05 · Agitadores de reactores · AGT-CIL-05 [AGT-CIL-05] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-103 |
| ⇢ entra | Carbón | PC-E05-07-U07 · Air-lift, eductores o bombas de carbón · TR-CIL-06 [… | Air-lift | TR-CIL-06 | Carbón a contracorriente de CIL-06 a CIL-05 | IC-142 |
| ⇢ entra | Pulpa | PC-E05-03-U04 · Cribas de transferencia interetapa · SCR-CIL-04 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-05 | IC-110 |
| sale ⇢ | Carbón | PC-E05-07-U05 · Air-lift, eductores o bombas de carbón · TR-CIL-05 [… | Boca de succión | — | Pie del air-lift en CIL-05 | IC-087 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-088 |
| sale ⇢ | Pulpa | PC-E05-03-U05 · Cribas de transferencia interetapa · SCR-CIL-05 [SCR… | Malla interetapa | — | La pulpa de CIL-05 pasa por la malla (el carbón queda en el tanque) | IC-086 |
| sale ⇢ | Muestra | PC-E05-05-U03 · Caseta de analizadores del tanque CIL 5 [AP-305] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-089 |

**PC-E05-01-U06 · Reactor CIL-06** · CIL-06

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U06 · Agitadores de reactores · AGT-CIL-06 [AGT-CIL-06] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-104 |
| ⇢ entra | Carbón | PC-E05-07-U08 · Air-lift, eductores o bombas de carbón · TR-CIL-07 [… | Air-lift | TR-CIL-07 | Carbón a contracorriente de CIL-07 a CIL-06 | IC-143 |
| ⇢ entra | Pulpa | PC-E05-03-U05 · Cribas de transferencia interetapa · SCR-CIL-05 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-06 | IC-111 |
| sale ⇢ | Carbón | PC-E05-07-U07 · Air-lift, eductores o bombas de carbón · TR-CIL-06 [… | Boca de succión | — | Pie del air-lift en CIL-06 | IC-091 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-092 |
| sale ⇢ | Pulpa | PC-E05-03-U06 · Cribas de transferencia interetapa · SCR-CIL-06 [SCR… | Malla interetapa | — | La pulpa de CIL-06 pasa por la malla (el carbón queda en el tanque) | IC-090 |

**PC-E05-01-U07 · Reactor CIL-07** · CIL-07

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U07 · Agitadores de reactores · AGT-CIL-07 [AGT-CIL-07] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-105 |
| ⇢ entra | Carbón | PC-E05-07-U09 · Air-lift, eductores o bombas de carbón · TR-CIL-08 [… | Air-lift | TR-CIL-08 | Carbón a contracorriente de CIL-08 a CIL-07 | IC-144 |
| ⇢ entra | Pulpa | PC-E05-03-U06 · Cribas de transferencia interetapa · SCR-CIL-06 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-07 | IC-112 |
| sale ⇢ | Carbón | PC-E05-07-U08 · Air-lift, eductores o bombas de carbón · TR-CIL-07 [… | Boca de succión | — | Pie del air-lift en CIL-07 | IC-094 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-095 |
| sale ⇢ | Pulpa | PC-E05-03-U07 · Cribas de transferencia interetapa · SCR-CIL-07 [SCR… | Malla interetapa | — | La pulpa de CIL-07 pasa por la malla (el carbón queda en el tanque) | IC-093 |

**PC-E05-01-U08 · Reactor CIL-08** · CIL-08

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-02-U08 · Agitadores de reactores · AGT-CIL-08 [AGT-CIL-08] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-106 |
| ⇢ entra | Carbón | PC-E09-04-U02 · Eductor/transferencia retorno [P-CAR-201] | Tubería | S-412 + 500-CS-007-050-H1 | Carbón regenerado y carbón nuevo clasificado al último tanque · P-CA… | IC-229 |
| ⇢ entra | Pulpa | PC-E05-03-U07 · Cribas de transferencia interetapa · SCR-CIL-07 [SCR… | Canaleta por gravedad | — | Canaleta de transferencia a CIL-08 | IC-113 |
| sale ⇢ | Carbón | PC-E05-07-U09 · Air-lift, eductores o bombas de carbón · TR-CIL-08 [… | Boca de succión | — | Pie del air-lift en CIL-08 | IC-097 |
| sale ⇢ | Drenajes y derrames | PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL… | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-098 |
| sale ⇢ | Pulpa | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Canaleta | 300-SL-006-150-A1 | Salida del último tanque a la criba de seguridad de carbón · CIL-08 … | IC-096 |

#### PC-E05-02 · agitadores

**PC-E05-02-U01 · Agitadores de reactores · AGT-CIL-01** · AGT-CIL-01

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-119 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-311 |
| sale ⇢ | Aire de proceso | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-099 |

**PC-E05-02-U02 · Agitadores de reactores · AGT-CIL-02** · AGT-CIL-02

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-120 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-312 |
| sale ⇢ | Aire de proceso | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-100 |

**PC-E05-02-U03 · Agitadores de reactores · AGT-CIL-03** · AGT-CIL-03

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-121 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-313 |
| sale ⇢ | Aire de proceso | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-101 |

**PC-E05-02-U04 · Agitadores de reactores · AGT-CIL-04** · AGT-CIL-04

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-122 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-314 |
| sale ⇢ | Aire de proceso | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-102 |

**PC-E05-02-U05 · Agitadores de reactores · AGT-CIL-05** · AGT-CIL-05

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-123 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-315 |
| sale ⇢ | Aire de proceso | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-103 |

**PC-E05-02-U06 · Agitadores de reactores · AGT-CIL-06** · AGT-CIL-06

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-124 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-316 |
| sale ⇢ | Aire de proceso | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-104 |

**PC-E05-02-U07 · Agitadores de reactores · AGT-CIL-07** · AGT-CIL-07

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-125 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-317 |
| sale ⇢ | Aire de proceso | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-105 |

**PC-E05-02-U08 · Agitadores de reactores · AGT-CIL-08** · AGT-CIL-08

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-126 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-318 |
| sale ⇢ | Aire de proceso | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Eje hueco | — | Inyección de aire bajo el impulsor | IC-106 |

#### PC-E05-03 · cribas interetapa

**PC-E05-03-U01 · Cribas de transferencia interetapa · SCR-CIL-01** · SCR-CIL-01 · CIL 223

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Malla interetapa | — | La pulpa de CIL-01 pasa por la malla (el carbón queda en el tanque) | IC-071 |
| sale ⇢ | Pulpa | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-02 | IC-107 |

**PC-E05-03-U02 · Cribas de transferencia interetapa · SCR-CIL-02** · SCR-CIL-02

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Malla interetapa | — | La pulpa de CIL-02 pasa por la malla (el carbón queda en el tanque) | IC-076 |
| sale ⇢ | Pulpa | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-03 | IC-108 |

**PC-E05-03-U03 · Cribas de transferencia interetapa · SCR-CIL-03** · SCR-CIL-03

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Malla interetapa | — | La pulpa de CIL-03 pasa por la malla (el carbón queda en el tanque) | IC-079 |
| sale ⇢ | Pulpa | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-04 | IC-109 |

**PC-E05-03-U04 · Cribas de transferencia interetapa · SCR-CIL-04** · SCR-CIL-04

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Malla interetapa | — | La pulpa de CIL-04 pasa por la malla (el carbón queda en el tanque) | IC-083 |
| sale ⇢ | Pulpa | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-05 | IC-110 |

**PC-E05-03-U05 · Cribas de transferencia interetapa · SCR-CIL-05** · SCR-CIL-05

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Malla interetapa | — | La pulpa de CIL-05 pasa por la malla (el carbón queda en el tanque) | IC-086 |
| sale ⇢ | Pulpa | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-06 | IC-111 |

**PC-E05-03-U06 · Cribas de transferencia interetapa · SCR-CIL-06** · SCR-CIL-06

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Malla interetapa | — | La pulpa de CIL-06 pasa por la malla (el carbón queda en el tanque) | IC-090 |
| sale ⇢ | Pulpa | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-07 | IC-112 |

**PC-E05-03-U07 · Cribas de transferencia interetapa · SCR-CIL-07** · SCR-CIL-07

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Malla interetapa | — | La pulpa de CIL-07 pasa por la malla (el carbón queda en el tanque) | IC-093 |
| sale ⇢ | Pulpa | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Canaleta por gravedad | — | Canaleta de transferencia a CIL-08 | IC-113 |

#### PC-E05-04 · bombas

**PC-E05-04-U01 · Bombas de transferencia o bajo flujo · PMP-301A** · PMP-301A

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Tubería (succión) | — | Succión inundada; lazo LIT-BX-301 → VFD de la bomba de servicio | IC-062 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U04 · Variadores de frecuencia [900-VFD-001] | Cable | — | Velocidad variable | IC-326 |
| sale ⇢ | Pulpa | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería | P-300 | Alimentación al tren PRELIX | IC-114 |
| sale ⇢ | Medición | PC-E04-02-U01 · Densimetría y alimentación A-301 de PRELIX (registro… | Instrumento en línea | P-300 | Densimetría y caudal de alimentación a PRELIX (FC-E03-002) | IC-115 |

**PC-E05-04-U02 · Bombas de transferencia o bajo flujo · PMP-301B** · PMP-301B

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E04-01-U07 · Cajón de transferencia [BX-301] | Tubería (succión) | — | Succión inundada; lazo LIT-BX-301 → VFD de la bomba de servicio | IC-063 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U04 · Variadores de frecuencia [900-VFD-001] | Cable | — | Velocidad variable | IC-327 |
| sale ⇢ | Pulpa | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería | P-300 | Alimentación al tren PRELIX | IC-116 |

**PC-E05-04-U03 · Bomba sumergible de sumidero (muro de contención CIL)** · PMP-404 · CIL 227B

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Drenajes y derrames | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-074 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-078 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-081 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-085 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-088 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-092 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-095 |
| ⇢ entra | Drenajes y derrames | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Válvula de cuchilla DN150 + canal | — | Drenaje de fondo al canal de contención y sumidero | IC-098 |
| sale ⇢ | Drenajes y derrames | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | PMP-404 | Retorno de derrames de la contención a CIL-01 (30 m³/h) | IC-118 |
| sale ⇢ | Pulpa | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | 300-SL-009-050-A1 | PMP-404 → retorno de derrames a CIL-01 · Gemelo CIL: Retorno del sum… | IC-117 |

#### PC-E05-05 · instrumentación

**PC-E05-05-U01 · Caseta de analizadores del tanque CIL 1** · CIL AP-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-075 |

**PC-E05-05-U02 · Caseta de analizadores del tanque CIL 3** · CIL AP-303

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-082 |

**PC-E05-05-U03 · Caseta de analizadores del tanque CIL 5** · CIL AP-305

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Toma de muestra | — | Muestra continua a la caseta de analizadores (NaCN, pH, OD) | IC-089 |

**PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasarela (5 un., uno por tanque)** · CIL PA-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería | 300-AL-001-125-C1 + 300-AL-003-150-C1 | Descarga del soplador 222A al colector · Gemelo CIL: Colector de air… | IC-453 |
| ⇢ entra | Aire de proceso | PC-E11-11-U08 · Sopladores aire proceso · 900-BL-002 [900-BL-002] | Tubería | 300-AL-002-125-C1 | Descarga del soplador 222B (respaldo) al colector | IC-454 |
| ⇢ entra | O₂ | PC-E11-11-U02 · Sistema aire/O₂ [800-O2-001] | Tubería | — | Lazo de O₂ por tanque (FCV-341…345 y FIT-351…355) | IC-441 |
| sale ⇢ | Aire de proceso | PC-E05-02-U01 · Agitadores de reactores · AGT-CIL-01 [AGT-CIL-01] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-119 |
| sale ⇢ | Aire de proceso | PC-E05-02-U02 · Agitadores de reactores · AGT-CIL-02 [AGT-CIL-02] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-120 |
| sale ⇢ | Aire de proceso | PC-E05-02-U03 · Agitadores de reactores · AGT-CIL-03 [AGT-CIL-03] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-121 |
| sale ⇢ | Aire de proceso | PC-E05-02-U04 · Agitadores de reactores · AGT-CIL-04 [AGT-CIL-04] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-122 |
| sale ⇢ | Aire de proceso | PC-E05-02-U05 · Agitadores de reactores · AGT-CIL-05 [AGT-CIL-05] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-123 |
| sale ⇢ | Aire de proceso | PC-E05-02-U06 · Agitadores de reactores · AGT-CIL-06 [AGT-CIL-06] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-124 |
| sale ⇢ | Aire de proceso | PC-E05-02-U07 · Agitadores de reactores · AGT-CIL-07 [AGT-CIL-07] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-125 |
| sale ⇢ | Aire de proceso | PC-E05-02-U08 · Agitadores de reactores · AGT-CIL-08 [AGT-CIL-08] | Tubería | — | Bajada de aire al tubo de gas del eje hueco | IC-126 |
| sale ⇢ | Aire de proceso | PC-E05-07-U01 · Air-lift, eductores o bombas de carbón · TR-CIL-01 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-127 |
| sale ⇢ | Aire de proceso | PC-E05-07-U02 · Air-lift, eductores o bombas de carbón · TR-CIL-02 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-128 |
| sale ⇢ | Aire de proceso | PC-E05-07-U03 · Air-lift, eductores o bombas de carbón · TR-CIL-03 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-129 |
| sale ⇢ | Aire de proceso | PC-E05-07-U04 · Air-lift, eductores o bombas de carbón · TR-CIL-04 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-130 |
| sale ⇢ | Aire de proceso | PC-E05-07-U05 · Air-lift, eductores o bombas de carbón · TR-CIL-05 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-131 |
| sale ⇢ | Aire de proceso | PC-E05-07-U07 · Air-lift, eductores o bombas de carbón · TR-CIL-06 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-132 |
| sale ⇢ | Aire de proceso | PC-E05-07-U08 · Air-lift, eductores o bombas de carbón · TR-CIL-07 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-133 |
| sale ⇢ | Aire de proceso | PC-E05-07-U09 · Air-lift, eductores o bombas de carbón · TR-CIL-08 [… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-134 |

#### PC-E05-06 · Criba de seguridad de carbón

**PC-E05-06-U01 · Criba de seguridad de colas** · SC-04-402 · CIL 216-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 300-PW-003-025-A1 | Agua de proceso a rociadores de 216-2 y manguera del dique | IC-396 |
| ⇢ entra | Pulpa | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Canaleta | 300-SL-006-150-A1 | Salida del último tanque a la criba de seguridad de carbón · CIL-08 … | IC-096 |
| sale ⇢ | Pulpa | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | S-701 + 300-SL-007-150-A1 | Colas CIL (≈ 1 441 t/d) a recepción y ecualización de detox · Gemelo… | IC-135 |
| sale ⇢ | Muestra | PC-E05-08-U01 · Muestreo de pulpa y finos del tren CIL (registro fun… | Toma de muestra | S-701 | Muestreo de pulpa y finos del tren CIL (FC-E04-002) | IC-136 |

#### PC-E05-07 · sistema de transferencia de carbón

**PC-E05-07-U01 · Air-lift, eductores o bombas de carbón · TR-CIL-01** · TR-CIL-01 · CIL 224

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-127 |
| ⇢ entra | Carbón | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Boca de succión | — | Pie del air-lift en CIL-01 | IC-072 |
| sale ⇢ | Carbón | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Air-lift | TR-CIL-01 | Carbón cargado de CIL-01 a la criba de carbón cargado | IC-137 |

**PC-E05-07-U02 · Air-lift, eductores o bombas de carbón · TR-CIL-02** · TR-CIL-02

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-128 |
| ⇢ entra | Carbón | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Boca de succión | — | Pie del air-lift en CIL-02 | IC-077 |
| sale ⇢ | Carbón | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Air-lift | TR-CIL-02 | Carbón a contracorriente de CIL-02 a CIL-01 | IC-138 |

**PC-E05-07-U03 · Air-lift, eductores o bombas de carbón · TR-CIL-03** · TR-CIL-03

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-129 |
| ⇢ entra | Carbón | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Boca de succión | — | Pie del air-lift en CIL-03 | IC-080 |
| sale ⇢ | Carbón | PC-E05-01-U02 · Reactor CIL-02 [CIL-02] | Air-lift | TR-CIL-03 | Carbón a contracorriente de CIL-03 a CIL-02 | IC-139 |

**PC-E05-07-U04 · Air-lift, eductores o bombas de carbón · TR-CIL-04** · TR-CIL-04

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-130 |
| ⇢ entra | Carbón | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Boca de succión | — | Pie del air-lift en CIL-04 | IC-084 |
| sale ⇢ | Carbón | PC-E05-01-U03 · Reactor CIL-03 [CIL-03] | Air-lift | TR-CIL-04 | Carbón a contracorriente de CIL-04 a CIL-03 | IC-140 |

**PC-E05-07-U05 · Air-lift, eductores o bombas de carbón · TR-CIL-05** · TR-CIL-05

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-131 |
| ⇢ entra | Carbón | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Boca de succión | — | Pie del air-lift en CIL-05 | IC-087 |
| sale ⇢ | Carbón | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Air-lift | TR-CIL-05 | Carbón a contracorriente de CIL-05 a CIL-04 | IC-141 |

**PC-E05-07-U06 · Paquete de transferencia y mallas** · CT-04-403

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

**PC-E05-07-U07 · Air-lift, eductores o bombas de carbón · TR-CIL-06** · TR-CIL-06

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-132 |
| ⇢ entra | Carbón | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Boca de succión | — | Pie del air-lift en CIL-06 | IC-091 |
| sale ⇢ | Carbón | PC-E05-01-U05 · Reactor CIL-05 [CIL-05] | Air-lift | TR-CIL-06 | Carbón a contracorriente de CIL-06 a CIL-05 | IC-142 |

**PC-E05-07-U08 · Air-lift, eductores o bombas de carbón · TR-CIL-07** · TR-CIL-07

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-133 |
| ⇢ entra | Carbón | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Boca de succión | — | Pie del air-lift en CIL-07 | IC-094 |
| sale ⇢ | Carbón | PC-E05-01-U06 · Reactor CIL-06 [CIL-06] | Air-lift | TR-CIL-07 | Carbón a contracorriente de CIL-07 a CIL-06 | IC-143 |

**PC-E05-07-U09 · Air-lift, eductores o bombas de carbón · TR-CIL-08** · TR-CIL-08

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería (cabezal de transferencia) | — | Aire de transferencia al pie del air-lift | IC-134 |
| ⇢ entra | Carbón | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Boca de succión | — | Pie del air-lift en CIL-08 | IC-097 |
| sale ⇢ | Carbón | PC-E05-01-U07 · Reactor CIL-07 [CIL-07] | Air-lift | TR-CIL-08 | Carbón a contracorriente de CIL-08 a CIL-07 | IC-144 |

#### PC-E05-08 · muestreador de pulpa

**PC-E05-08-U01 · Muestreo de pulpa y finos del tren CIL (registro funcional del PBO-500)** · FC-E04-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Toma de muestra | S-701 | Muestreo de pulpa y finos del tren CIL (FC-E04-002) | IC-136 |

### PC-E06 · Separación y preparación de carbón cargado

#### PC-E06-01 · Criba de recuperación

**PC-E06-01-U01 · Criba de carbón cargado** · SC-04-401 · CIL 216-3

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 300-PW-002-025-A1 | Agua de proceso a rociadores de 216-3 | IC-397 |
| ⇢ entra | Carbón | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | 300-CS-001-100-B1 | Airlift KT-100: carbón cargado del tanque 1 a la criba 216-3 | IC-073 |
| ⇢ entra | Carbón | PC-E05-07-U01 · Air-lift, eductores o bombas de carbón · TR-CIL-01 [… | Air-lift | TR-CIL-01 | Carbón cargado de CIL-01 a la criba de carbón cargado | IC-137 |
| sale ⇢ | Carbón | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | S-411 | Carbón cargado (≈ 1 t/d) a la recepción en elución | IC-146 |
| sale ⇢ | Carbón | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 300-CS-015-100-B1 | Succión inundada de la bomba P-216 desde la tolva de carbón de 216-3 | IC-147 |
| sale ⇢ | Pulpa | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería por gravedad | 300-SL-005-100-A1 | Bajo tamaño (pulpa) de vuelta a CIL-01 · Gemelo CIL: Bajo tamaño de … | IC-145 |

#### PC-E06-02 · recipiente de carbón cargado

**PC-E06-02-U01 · Tanque recepción/amortiguación** · TK-CAR-101 · CIL TK-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E11-11-U03 · Compresor de aire instrumental [900-AC-001] | Tubería | 1"-AS-403-G1 | Aire de fluidización al cono de TK-001 (abre XV-404 al transferir) | IC-443 |
| ⇢ entra | Carbón | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Tubería | S-411 | Carbón cargado (≈ 1 t/d) a la recepción en elución | IC-146 |
| ⇢ entra | Carbón | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 300-CS-006-080-B1 | Carbón cargado de 216-3 a recepción del XH-1000 (bombeado · DTI-001 … | IC-151 |
| ⇢ entra | Carbón | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | Tubería | — | SCR-102 → TK-CAR-101 | IC-233 |
| sale ⇢ | Agua de proceso | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Tubería | 3"-WD-402-H1 + 3"-WD-414-H1 | Drenaje del tanque de carbón cargado TK-001 al sumidero SU-401 (abre… | IC-149 |
| sale ⇢ | Carbón | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 4"-CS-405-R1 | TK-CAR-101 → P-CAR-101 · Gemelo CIL: Carbón cargado de la descarga d… | IC-148 |
| sale ⇢ | Medición | PC-E06-02-U02 · Pesaje de lote [WIT-CAR-101] | Pesaje de lote | — | Masa seca y humedad del lote de carbón cargado | IC-150 |

**PC-E06-02-U02 · Pesaje de lote** · WIT-CAR-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Pesaje de lote | — | Masa seca y humedad del lote de carbón cargado | IC-150 |

#### PC-E06-03 · sistema de transferencia

**PC-E06-03-U01 · Transferencia carbón cargado** · P-CAR-101 · CIL P-216

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | Tubería | 2"-WC-404-C1 | Agua motriz (agua clarificada) de 400-P-001A/B al eyector EJ-001 | IC-154 |
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 300-GW-002-025-A1 | Agua de sello a bomba de carbón de 216-3 | IC-398 |
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 400-FW-003-040-H1 | Agua fresca de lavado de línea y respaldo al eyector EJ-001 (R-035: … | IC-389 |
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U10 · Compresor aire instrumentos [CA-101] | Tubería | — | CA-101 → colector de aire norte → P-CAR-101 | IC-456 |
| ⇢ entra | Carbón | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Tubería | 300-CS-015-100-B1 | Succión inundada de la bomba P-216 desde la tolva de carbón de 216-3 | IC-147 |
| ⇢ entra | Carbón | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | 4"-CS-405-R1 | TK-CAR-101 → P-CAR-101 · Gemelo CIL: Carbón cargado de la descarga d… | IC-148 |
| sale ⇢ | Carbón | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | 300-CS-006-080-B1 | Carbón cargado de 216-3 a recepción del XH-1000 (bombeado · DTI-001 … | IC-151 |
| sale ⇢ | Carbón | PC-E06-04-U01 · Lavado y enjuague segregados [WS-05-501] | Tubería | — | P-CAR-101 → WS-05-501 | IC-152 |
| sale ⇢ | Carbón | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 3"-CS-409-R1 | Carbón en pulpa del eyector EJ-001 a la columna de lavado ácido C-00… | IC-153 |

**PC-E06-03-U02 · Bomba de agua clarificada** · P-RW-P · CIL P-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-04-U10 · Agua de enjuague [TK-RW-101] | Tubería | — | TK-RW-101 → P-RW-P | IC-170 |
| ⇢ entra | Agua de proceso | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Tubería | 3"-WC-415-C1 | Succión de 400-P-001A/B desde el tanque de agua de proceso TK-AP | IC-404 |
| sale ⇢ | Agua de proceso | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 2"-WC-404-C1 | Agua motriz (agua clarificada) de 400-P-001A/B al eyector EJ-001 | IC-154 |
| sale ⇢ | Agua de proceso | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 3"-WC-443-C1 | Agua clarificada de enjuague (a C-002 por HA-440), de transferencia … | IC-155 |

#### PC-E06-04 · módulo de lavado de carbón segregado

**PC-E06-04-U01 · Lavado y enjuague segregados** · WS-05-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | — | P-CAR-101 → WS-05-501 | IC-152 |
| ⇢ entra | Ácido | PC-E06-04-U07 · Transferencia de servicio de lavado [P-AW-101] | Tubería | — | P-AW-101 → WS-05-501 | IC-162 |
| sale ⇢ | Carbón | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | — | WS-05-501 (fondo) → CL-05-502 (transferencia hidráulica) | IC-156 |
| sale ⇢ | Ácido | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | — | WS-05-501 (rebose) → TK-AW-101 | IC-157 |

**PC-E06-04-U02 · Bomba dosificadora de HCl 32 %** · CIL 400-P-003

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Ácido | PC-E11-09-U23 · Almacenamiento seguro reactivos [800-ST-001] | Tubería | 1"-HC-441-P1 | HCl 32 % del área 700 a la dosificadora 400-P-003 y de ella al tanqu… | IC-436 |
| sale ⇢ | Ácido | PC-E06-04-U09 · Almacenamiento segregado de servicio de lavado de ca… | Tubería | 1"-HC-441-P1 | HCl 32 % de la dosificadora al tanque 400-TK-002 (tubo sumergido) | IC-158 |

**PC-E06-04-U03 · Bomba dosificadora de NaOH para la neutralización** · CIL 400-P-004

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U06 · Reactivos de elución y acondicionamiento [SYS-807] | Tubería | — | NaOH 50 % a la dosificadora de neutralización | IC-415 |
| sale ⇢ | Reactivo | PC-E06-04-U05 · Tanque de neutralización del lavado ácido con agitad… | Tubería | — | NaOH a la neutralización del ácido agotado (pH 7–9) | IC-159 |

**PC-E06-04-U04 · Bomba vertical de descarga del agua neutralizada** · CIL 400-P-005

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Agua de proceso | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | 2"-WN-448-H1 | Agua neutralizada (pH 7–9) de 400-TK-003 al tanque de colas 401 | IC-160 |

**PC-E06-04-U05 · Tanque de neutralización del lavado ácido con agitador** · CIL 400-TK-003

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E06-04-U03 · Bomba dosificadora de NaOH para la neutralización [4… | Tubería | — | NaOH a la neutralización del ácido agotado (pH 7–9) | IC-159 |
| ⇢ entra | Ácido | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 3"-WD-446-P1 + 3"-WD-445-P1 | Drenaje del ácido agotado de C-002 por gravedad al tanque de neutral… | IC-165 |
| ⇢ entra | Ácido | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | 1-1/2"-WD-451-P1 | Derrames y lavado de piso de las salas de cátodos y tratamiento quím… | IC-173 |

**PC-E06-04-U06 · Instrumentación y control del lavado ácido (E/S remotas)** · CIL RIO-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Red | — | E/S remotas al PLC local | IC-161 |

**PC-E06-04-U07 · Transferencia de servicio de lavado** · P-AW-101 · CIL 400-P-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Ácido | PC-E06-04-U09 · Almacenamiento segregado de servicio de lavado de ca… | Tubería | — | TK-AW-ST-P → P-AW-101 | IC-169 |
| sale ⇢ | Ácido | PC-E06-04-U01 · Lavado y enjuague segregados [WS-05-501] | Tubería | — | P-AW-101 → WS-05-501 | IC-162 |
| sale ⇢ | Ácido | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 2"-HA-440-P1 | HCl al 3 % (y agua de enjuague) de 400-P-002A/B a la columna C-002 e… | IC-163 |

**PC-E06-04-U08 · Lavado/acondicionamiento segregado** · TK-AW-101 · CIL C-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | Tubería | 3"-WC-443-C1 | Agua clarificada de enjuague (a C-002 por HA-440), de transferencia … | IC-155 |
| ⇢ entra | Carbón | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 3"-CS-409-R1 | Carbón en pulpa del eyector EJ-001 a la columna de lavado ácido C-00… | IC-153 |
| ⇢ entra | Efluente | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | Tubería | — | PTI-302-P → TK-AW-101 | IC-483 |
| ⇢ entra | Ácido | PC-E06-04-U01 · Lavado y enjuague segregados [WS-05-501] | Tubería | — | WS-05-501 (rebose) → TK-AW-101 | IC-157 |
| ⇢ entra | Ácido | PC-E06-04-U07 · Transferencia de servicio de lavado [P-AW-101] | Tubería | 2"-HA-440-P1 | HCl al 3 % (y agua de enjuague) de 400-P-002A/B a la columna C-002 e… | IC-163 |
| sale ⇢ | Carbón | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | 3"-CS-447-R1 | Carbón lavado y enjuagado de C-002 a la columna de elución C-001 por… | IC-164 |
| sale ⇢ | Efluente | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | — | TK-AW-101 (neutralizado, pH ≥ 10) → SMP-P0-01 | IC-168 |
| sale ⇢ | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | 4"-VG-450-P1 | Vapores de HCl de C-002 y de 400-TK-002 al lavador SCR-401 | IC-167 |
| sale ⇢ | Ácido | PC-E06-04-U05 · Tanque de neutralización del lavado ácido con agitad… | Tubería | 3"-WD-446-P1 + 3"-WD-445-P1 | Drenaje del ácido agotado de C-002 por gravedad al tanque de neutral… | IC-165 |
| sale ⇢ | Ácido | PC-E06-04-U09 · Almacenamiento segregado de servicio de lavado de ca… | Tubería | 2"-HA-444-P1 | Retorno de HCl 3 % por arriba de C-002 al tanque 400-TK-002 (circula… | IC-166 |

**PC-E06-04-U09 · Almacenamiento segregado de servicio de lavado de carbón** · TK-AW-ST-P · CIL TK-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Ácido | PC-E06-04-U02 · Bomba dosificadora de HCl 32 % [400-P-003] | Tubería | 1"-HC-441-P1 | HCl 32 % de la dosificadora al tanque 400-TK-002 (tubo sumergido) | IC-158 |
| ⇢ entra | Ácido | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 2"-HA-444-P1 | Retorno de HCl 3 % por arriba de C-002 al tanque 400-TK-002 (circula… | IC-166 |
| ⇢ entra | Ácido | PC-E11-09-U17 · Bomba dosificadora 10 [800-DB-010] | Tubería | — | 800-DB-010 → HCl → TK-AW-ST-P (lavado ácido) | IC-431 |
| sale ⇢ | Ácido | PC-E06-04-U07 · Transferencia de servicio de lavado [P-AW-101] | Tubería | — | TK-AW-ST-P → P-AW-101 | IC-169 |

**PC-E06-04-U10 · Agua de enjuague** · TK-RW-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Agua de proceso | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | Tubería | — | TK-RW-101 → P-RW-P | IC-170 |

#### PC-E06-05 · contención

**PC-E06-05-U01 · Pisos antiácidos, canaletas y sumideros del lavado ácido y de la sala química** · CIL PA-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Drenajes y derrames | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Canaleta | — | Pisos antiácidos y canaletas del lavado ácido al sumidero SU-402 | IC-171 |

**PC-E06-05-U02 · Sumidero contenido** · SMP-P0-01 · CIL SU-402

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Drenajes y derrames | PC-E06-05-U01 · Pisos antiácidos, canaletas y sumideros del lavado á… | Canaleta | — | Pisos antiácidos y canaletas del lavado ácido al sumidero SU-402 | IC-171 |
| ⇢ entra | Drenajes y derrames | PC-E09-03-U02 · Contención finos carbón [TK-FIN-101] | Tubería | — | TK-FIN-101 (rebose) → SMP-P0-01 | IC-227 |
| ⇢ entra | Drenajes y derrames | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | Tubería | — | SCR-102 → SMP-P0-01 | IC-235 |
| ⇢ entra | Efluente | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | — | TK-AW-101 (neutralizado, pH ≥ 10) → SMP-P0-01 | IC-168 |
| sale ⇢ | Agua de proceso | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | — | L-505 (5 t/d de agua) va a SMP-P0-01 → CIL-01 | IC-172 |
| sale ⇢ | Drenajes y derrames | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Tubería | — | SMP-P0-01 → P-SMP-101 (bomba vertical en el sumidero) | IC-174 |
| sale ⇢ | Ácido | PC-E06-04-U05 · Tanque de neutralización del lavado ácido con agitad… | Tubería | 1-1/2"-WD-451-P1 | Derrames y lavado de piso de las salas de cátodos y tratamiento quím… | IC-173 |

### PC-E07 · Elución Zadra a presión controlada

#### PC-E07-01 · Módulo de elución

**PC-E07-01-U01 · Bomba y recirculación** · PU-05-505 · CIL P-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-07-U01 · Tanque solución pobre [TK-BR-101] | Tubería | — | TK-BR-101 → succión PU-05-505 (solución pobre) | IC-195 |
| ⇢ entra | Solución de elución | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | 400-EL-001-050-S1 | TK-EL-101 → succión PU-05-505 (llenado y reposición) · Gemelo CIL: S… | IC-196 |
| ⇢ entra | Solución de elución | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Tubería | 400-EL-009-050-S1 | Retorno directo de la solución pobre a la succión de P-401A/B (lazo … | IC-200 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-332 |
| sale ⇢ | Solución de elución | PC-E07-01-U05 · Filtro de protección [FL-EL-101] | Tubería | 400-EL-002-050-S1 | PU-05-505 → FL-EL-101 · Gemelo CIL: Descarga de P-401A/B al filtro d… | IC-175 |

**PC-E07-01-U02 · Paquete de recuperación** · PK-05-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Tubería | — | PLC-101 → caja de E/S remotas del paquete PK-05-301 (PROFINET) | IC-192 |

**PC-E07-01-U03 · Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento** · CIL SK-401

Sin interconexión propia. Disposición, soportes y aislamiento: sin corriente propia.

**PC-E07-01-U04 · Soportes, aislamiento, venteos y drenajes del lazo caliente de elución** · CIL SP-401

Sin interconexión propia. Disposición, soportes y aislamiento: sin corriente propia.

**PC-E07-01-U05 · Filtro de protección** · FL-EL-101 · CIL F-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Tubería | 400-EL-002-050-S1 | PU-05-505 → FL-EL-101 · Gemelo CIL: Descarga de P-401A/B al filtro d… | IC-175 |
| sale ⇢ | Solución de elución | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Tubería | 400-EL-003-050-S1 | FL-EL-101 → HX-05-503 (lado frío, entrada) · Gemelo CIL: Salida de F… | IC-176 |

#### PC-E07-02 · columnas

**PC-E07-02-U01 · Columna Zadra a presión controlada** · CL-05-502 · CIL 301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E06-04-U01 · Lavado y enjuague segregados [WS-05-501] | Tubería | — | WS-05-501 (fondo) → CL-05-502 (transferencia hidráulica) | IC-156 |
| ⇢ entra | Carbón | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 3"-CS-447-R1 | Carbón lavado y enjuagado de C-002 a la columna de elución C-001 por… | IC-164 |
| ⇢ entra | Solución de elución | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | Tubería | 400-EL-005-050-S2 | HT-05-504 (150 °C) → CL-05-502 (fondo, flujo ascendente) · Gemelo CI… | IC-183 |
| sale ⇢ | Alivio de presión | PC-E07-05-U01 · Alivio y descarga confinada [PSV-EL-P] | Tubería | — | CL-05-502 (tope) → PSV-EL-P | IC-182 |
| sale ⇢ | Carbón | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Tubería | — | CL-05-502 (fondo) → KL-05-508 (alimentador con escurridor) | IC-177 |
| sale ⇢ | Carbón | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | Tubería | 400-CS-002-080-R1 | Descarga de carbón eluido de C-001 a TK-004 | IC-178 |
| sale ⇢ | Gases y venteos | Atmósfera | Tubería | 400-GV-002-050-S1 | Descarga de la válvula de alivio PSV-493 de C-001 (3", al O y vertic… | IC-180 |
| sale ⇢ | Solución de elución | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Tubería | 400-EL-006-050-S2 | CL-05-502 (eluato rico) → PCV → HX-05-503 (lado caliente) · Gemelo C… | IC-179 |
| sale ⇢ | Medición | PC-E07-04-U01 · Instrumentación de los pares térmico e hidráulico de… | Instrumento en línea | — | Pares térmico e hidráulico de elución | IC-181 |

#### PC-E07-03 · intercambiador

**PC-E07-03-U01 · Calentador del lazo** · HT-05-504 · CIL E-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Tubería | 400-EL-004-050-S2 | HX-05-503 (frío, salida 125 °C) → HT-05-504 · Gemelo CIL: Eluyente p… | IC-184 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U01 · Tablero general del edificio de elución y tablero de… | Cable | CP-E001 | Tablero de calentadores del lazo de elución | IC-302 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-333 |
| sale ⇢ | Solución de elución | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | 400-EL-005-050-S2 | HT-05-504 (150 °C) → CL-05-502 (fondo, flujo ascendente) · Gemelo CI… | IC-183 |

**PC-E07-03-U02 · Recuperador térmico** · HX-05-503 · CIL HE-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-01-U05 · Filtro de protección [FL-EL-101] | Tubería | 400-EL-003-050-S1 | FL-EL-101 → HX-05-503 (lado frío, entrada) · Gemelo CIL: Salida de F… | IC-176 |
| ⇢ entra | Solución de elución | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | 400-EL-006-050-S2 | CL-05-502 (eluato rico) → PCV → HX-05-503 (lado caliente) · Gemelo C… | IC-179 |
| sale ⇢ | Solución de elución | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | Tubería | 400-EL-004-050-S2 | HX-05-503 (frío, salida 125 °C) → HT-05-504 · Gemelo CIL: Eluyente p… | IC-184 |
| sale ⇢ | Solución de elución | PC-E07-03-U04 · Enfriador de eluato [CL-01] | Tubería | — | HX-05-503 (caliente, salida 90 °C) → CL-01 | IC-185 |
| sale ⇢ | Solución de elución | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Tubería | 400-EL-007-050-S1 | Solución rica enfriada de HE-001 a la celda EW-001 | IC-186 |

**PC-E07-03-U03 · Condensador según sistema OEM** · CD-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-05-U01 · Alivio y descarga confinada [PSV-EL-P] | Tubería | — | PSV-EL-P → CD-101 | IC-191 |
| sale ⇢ | Solución de elución | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | — | CD-101 → TK-EL-101 | IC-187 |

**PC-E07-03-U04 · Enfriador de eluato** · CL-01

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E07-03-U05 · Sistema agua enfriamiento [CWS-101] | Tubería | — | P-CW-101 → agua de enfriamiento a CL-01 | IC-190 |
| ⇢ entra | Solución de elución | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Tubería | — | HX-05-503 (caliente, salida 90 °C) → CL-01 | IC-185 |
| sale ⇢ | Agua de proceso | PC-E07-03-U05 · Sistema agua enfriamiento [CWS-101] | Tubería | — | CL-01 → retorno de agua a CWS-101 | IC-189 |
| sale ⇢ | Solución de elución | PC-E07-07-U03 · Tanque solución rica [TK-PR-101] | Tubería | — | CL-01 → TK-PR-101 | IC-188 |

**PC-E07-03-U05 · Sistema agua enfriamiento** · CWS-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E07-03-U04 · Enfriador de eluato [CL-01] | Tubería | — | CL-01 → retorno de agua a CWS-101 | IC-189 |
| ⇢ entra | Agua de proceso | PC-E11-07-U05 · Refrigeración común [900-CW-001] | Tubería | — | 900-CW-001 → CWS-101 (agua fría DN65, 8,6 m³/h) | IC-367 |
| sale ⇢ | Agua de proceso | PC-E07-03-U04 · Enfriador de eluato [CL-01] | Tubería | — | P-CW-101 → agua de enfriamiento a CL-01 | IC-190 |

#### PC-E07-04 · instrumentación

**PC-E07-04-U01 · Instrumentación de los pares térmico e hidráulico de elución (registro funcional del PBO-500)** · FC-E05-004

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Instrumento en línea | — | Pares térmico e hidráulico de elución | IC-181 |

#### PC-E07-05 · Sistema de protección de presión

**PC-E07-05-U01 · Alivio y descarga confinada** · PSV-EL-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Alivio de presión | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | — | CL-05-502 (tope) → PSV-EL-P | IC-182 |
| sale ⇢ | Solución de elución | PC-E07-03-U03 · Condensador según sistema OEM [CD-101] | Tubería | — | PSV-EL-P → CD-101 | IC-191 |

#### PC-E07-06 · sistema de control independiente

**PC-E07-06-U01 · Tablero control** · CP-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-06-U12 · Respaldo cargas críticas [UPS-101] | Tubería | — | UPS-101 → CP-301 (24 Vcc respaldada) | IC-356 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-334 |

**PC-E07-06-U02 · HMI local de recuperación** · HMI-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Tubería | — | PLC-101 → HMI-101 (PROFINET) | IC-193 |

**PC-E07-06-U03 · PLC local de recuperación** · PLC-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E06-04-U06 · Instrumentación y control del lavado ácido (E/S remo… | Red | — | E/S remotas al PLC local | IC-161 |
| ⇢ entra | Control y datos | PC-E08-04-U02 · Detección fija y aviso [GD-EL-P] | Cable / bandeja | — | GD-EL-P → PLC-101 (4–20 mA, IL-54) | IC-211 |
| ⇢ entra | Control y datos | PC-E11-04-U03 · Estación de control y laboratorio [LAB-608] | Red | — | E/S remotas al PLC local | IC-344 |
| ⇢ entra | Control y datos | PC-E11-06-U12 · Respaldo cargas críticas [UPS-101] | Tubería | — | UPS-101 → PLC-101 (24 Vcc respaldada) | IC-357 |
| ⇢ entra | Control y datos | PC-E12-02-U04 · Instrumentación de emisiones y exposición [GAS-609-P] | Red | — | E/S remotas al PLC local | IC-470 |
| ⇢ entra | Control y datos | PC-E12-05-U01 · Sistema de trazabilidad y registro audiovisual [SEC-… | Red | — | E/S remotas al PLC local | IC-480 |
| sale ⇢ | Control y datos | PC-E07-01-U02 · Paquete de recuperación [PK-05-301] | Tubería | — | PLC-101 → caja de E/S remotas del paquete PK-05-301 (PROFINET) | IC-192 |
| sale ⇢ | Control y datos | PC-E07-06-U02 · HMI local de recuperación [HMI-101] | Tubería | — | PLC-101 → HMI-101 (PROFINET) | IC-193 |
| sale ⇢ | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Cable / bandeja | — | PLC-101 → PLC-09-902 (fibra por el banco de ductos z −42) | IC-194 |

#### PC-E07-07 · recipiente de solución

**PC-E07-07-U01 · Tanque solución pobre** · TK-BR-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Tubería | — | EW-05-506 (rebose) → TK-BR-101 por gravedad | IC-201 |
| sale ⇢ | Solución de elución | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Tubería | — | TK-BR-101 → succión PU-05-505 (solución pobre) | IC-195 |

**PC-E07-07-U02 · Tanque de solución eluyente** · TK-EL-101 · CIL 400-TK-005

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 400-FW-001-050-H1 + 400-FW-002-025-H1 | Colector de agua fresca del edificio de elución · Gemelo CIL: Agua d… | IC-390 |
| ⇢ entra | Reactivo | PC-E11-09-U06 · Reactivos de elución y acondicionamiento [SYS-807] | Tubería | 1"-NA-452-S1 | NaOH 50 % del IBC de la estación NA-401 al tanque de eluyente 400-TK… | IC-416 |
| ⇢ entra | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 1"-CN-453-S1 | Solución de NaCN (≈ 25 %) del área 700 al tanque de eluyente 400-TK-… | IC-417 |
| ⇢ entra | Reactivo | PC-E11-09-U11 · Bomba dosificadora 04 [800-DB-004] | Tubería | — | 800-DB-004 → NaCN de elución → TK-EL-101 | IC-426 |
| ⇢ entra | Reactivo | PC-E11-09-U16 · Bomba dosificadora 09 [800-DB-009] | Tubería | — | 800-DB-009 → NaOH → TK-EL-101 | IC-430 |
| ⇢ entra | Reactivo | PC-E11-09-U18 · Bomba dosificadora 11 [800-DB-011] | Tubería | — | 800-DB-011 → antiincrustante → TK-EL-101 | IC-432 |
| ⇢ entra | Solución de elución | PC-E07-03-U03 · Condensador según sistema OEM [CD-101] | Tubería | — | CD-101 → TK-EL-101 | IC-187 |
| ⇢ entra | Solución de elución | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Tubería | 400-EL-008-050-S1 | Solución pobre de EW-001 (C2) · PCV-447 baja la presión y XV-400 la … | IC-202 |
| sale ⇢ | Solución de elución | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Tubería | 400-EL-001-050-S1 | TK-EL-101 → succión PU-05-505 (llenado y reposición) · Gemelo CIL: S… | IC-196 |

**PC-E07-07-U03 · Tanque solución rica** · TK-PR-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-03-U04 · Enfriador de eluato [CL-01] | Tubería | — | CL-01 → TK-PR-101 | IC-188 |
| sale ⇢ | Solución de elución | PC-E08-03-U01 · Bomba alimentación EW [P-EW-101] | Tubería | — | TK-PR-101 → P-EW-101 | IC-197 |

#### PC-E07-08 · contención

**PC-E07-08-U01 · Bomba sumidero** · P-SMP-101 · CIL SU-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | 3"-WD-402-H1 + 3"-WD-414-H1 | Drenaje del tanque de carbón cargado TK-001 al sumidero SU-401 (abre… | IC-149 |
| ⇢ entra | Drenajes y derrames | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | — | SMP-P0-01 → P-SMP-101 (bomba vertical en el sumidero) | IC-174 |
| sale ⇢ | Agua de proceso | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | — | P-SMP-101 → retorno de Z05 a CIL-01 | IC-198 |
| sale ⇢ | Agua de proceso | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Tubería | 2"-WD-480-H1 | Descarga de la bomba del sumidero SU-401 al tanque de agua de proces… | IC-199 |

### PC-E08 · Electroobtención

#### PC-E08-01 · Celdas

**PC-E08-01-U01 · Celda de electroobtención** · EW-05-506 · CIL EW-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-03-U02 · Recuperador térmico [HX-05-503] | Tubería | 400-EL-007-050-S1 | Solución rica enfriada de HE-001 a la celda EW-001 | IC-186 |
| ⇢ entra | Solución de elución | PC-E08-03-U01 · Bomba alimentación EW [P-EW-101] | Tubería | — | P-EW-101 → EW-05-506 (entrada) | IC-209 |
| ⇢ entra | Energía eléctrica | PC-E08-02-U01 · Rectificador y medición eléctrica [RC-05-507] | Cable / bandeja | — | RC-05-507 → EW-05-506 | IC-206 |
| sale ⇢ | Gases y venteos | PC-E08-04-U01 · Extracción localizada EW [CAB-EW-101] | Campana | — | Captación sobre la celda de electroobtención | IC-203 |
| sale ⇢ | Gases y venteos | Atmósfera | Tubería | 400-GV-001-050-S1 | Venteo de hidrógeno de la celda EW-001 sobre la cubierta | IC-204 |
| sale ⇢ | Solución de elución | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Tubería | 400-EL-009-050-S1 | Retorno directo de la solución pobre a la succión de P-401A/B (lazo … | IC-200 |
| sale ⇢ | Solución de elución | PC-E07-07-U01 · Tanque solución pobre [TK-BR-101] | Tubería | — | EW-05-506 (rebose) → TK-BR-101 por gravedad | IC-201 |
| sale ⇢ | Solución de elución | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | 400-EL-008-050-S1 | Solución pobre de EW-001 (C2) · PCV-447 baja la presión y XV-400 la … | IC-202 |

**PC-E08-01-U02 · Conjunto de ánodos** · ANO-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E08-02-U01 · Rectificador y medición eléctrica [RC-05-507] | Cable / bandeja | — | RC-05-507 → ANO-101 | IC-207 |

**PC-E08-01-U03 · Conjunto de cátodos** · CAT-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E08-02-U01 · Rectificador y medición eléctrica [RC-05-507] | Cable / bandeja | — | RC-05-507 → CAT-101 | IC-208 |
| sale ⇢ | Cátodos (traslado manual) | PC-E08-06-U01 · Estación recuperación cátodos [WSH-EW-101] | Tubería | — | CAT-101 → monorriel y polipasto → WSH-EW-101 (cátodos cargados) | IC-205 |

#### PC-E08-02 · rectificador

**PC-E08-02-U01 · Rectificador y medición eléctrica** · RC-05-507 · CIL RT-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-335 |
| sale ⇢ | Energía eléctrica | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Cable / bandeja | — | RC-05-507 → EW-05-506 | IC-206 |
| sale ⇢ | Energía eléctrica | PC-E08-01-U02 · Conjunto de ánodos [ANO-101] | Cable / bandeja | — | RC-05-507 → ANO-101 | IC-207 |
| sale ⇢ | Energía eléctrica | PC-E08-01-U03 · Conjunto de cátodos [CAT-101] | Cable / bandeja | — | RC-05-507 → CAT-101 | IC-208 |

#### PC-E08-03 · tanque

**PC-E08-03-U01 · Bomba alimentación EW** · P-EW-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Solución de elución | PC-E07-07-U03 · Tanque solución rica [TK-PR-101] | Tubería | — | TK-PR-101 → P-EW-101 | IC-197 |
| sale ⇢ | Solución de elución | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Tubería | — | P-EW-101 → EW-05-506 (entrada) | IC-209 |

#### PC-E08-04 · ventilación

**PC-E08-04-U01 · Extracción localizada EW** · CAB-EW-101 · CIL EF-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E08-01-U01 · Celda de electroobtención [EW-05-506] | Campana | — | Captación sobre la celda de electroobtención | IC-203 |
| sale ⇢ | Gases y venteos | Atmósfera | Ducto + chimenea | — | Por el ventilador FAN-EW-101 a la chimenea sobre el techo | IC-210 |

**PC-E08-04-U02 · Detección fija y aviso** · GD-EL-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Cable / bandeja | — | GD-EL-P → PLC-101 (4–20 mA, IL-54) | IC-211 |

#### PC-E08-05 · filtros

**PC-E08-05-U01 · Tanque filtro PPR de lodos** · FT-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Tubería | — | TKE-302-P → FT-101 (agua de lavado por gravedad) | IC-490 |
| ⇢ entra | Lodo de oro | PC-E08-06-U01 · Estación recuperación cátodos [WSH-EW-101] | Vacío | S-503 + 400-SL-001-040-P1 | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-216 |
| ⇢ entra | Lodo de oro | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Bomba de titanio | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-493 |
| sale ⇢ | Filtrado | PC-E12-06-U10 · Grupo de inyección de agua para vacío [VAC-302-P] | Tubería | — | FT-101 (filtrado) → VAC-302-P (vacío) | IC-215 |
| sale ⇢ | Lodo de oro | PC-E12-01-U05 · Acondicionamiento y secado [DRY-601] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-212 |
| sale ⇢ | Lodo de oro | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | Tubería | 400-SL-002-040-P1 | Lodo filtrado a la bomba de titanio TYB6-15 | IC-213 |
| sale ⇢ | Lodo de oro | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Bomba de titanio | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-214 |

#### PC-E08-06 · Sistema de recolección de producto

**PC-E08-06-U01 · Estación recuperación cátodos** · WSH-EW-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 400-FW-004-025-H1 | Agua de lavado de cátodos (sala de oro) | IC-391 |
| ⇢ entra | Cátodos (traslado manual) | PC-E08-01-U03 · Conjunto de cátodos [CAT-101] | Tubería | — | CAT-101 → monorriel y polipasto → WSH-EW-101 (cátodos cargados) | IC-205 |
| sale ⇢ | Lodo de oro | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Vacío | S-503 + 400-SL-001-040-P1 | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-216 |

### PC-E09 · Regeneración y retorno de carbón

#### PC-E09-01 · Horno de regeneración

**PC-E09-01-U01 · Regeneración térmica de carbón** · KL-05-508 · CIL K-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | — | CL-05-502 (fondo) → KL-05-508 (alimentador con escurridor) | IC-177 |
| ⇢ entra | Vapor | PC-E09-01-U03 · Generador eléctrico de vapor para la activación en e… | Tubería | 500-ST-001-025-S2 | Vapor de activación de SG-501 al extremo de descarga del horno | IC-222 |
| ⇢ entra | Energía eléctrica | PC-E09-01-U02 · Tablero de control y fuerza del horno [CP-501] | Cable | — | Fuerza y control del horno de regeneración | IC-221 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-336 |
| sale ⇢ | Carbón | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Tubería | — | KL-05-508 (descarga) → QUENCH-101 (chute 35°) | IC-217 |
| sale ⇢ | Carbón | PC-E09-03-U02 · Contención finos carbón [TK-FIN-101] | Tubería | — | KL-05-508 → TK-FIN-101 | IC-218 |
| sale ⇢ | Gases y venteos | Atmósfera | Tubería | 500-GV-001-300-S1 | Chimenea de gases y vapor del horno (extremo de alimentación) | IC-219 |
| sale ⇢ | Medición | PC-E09-07-U01 · Control de finos, actividad y emisiones de regenerac… | Instrumento en línea | — | Finos, actividad y emisiones de regeneración | IC-220 |

**PC-E09-01-U02 · Tablero de control y fuerza del horno** · CIL CP-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Energía eléctrica | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Cable | — | Fuerza y control del horno de regeneración | IC-221 |

**PC-E09-01-U03 · Generador eléctrico de vapor para la activación en el horno (reserva)** · CIL SG-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Vapor | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Tubería | 500-ST-001-025-S2 | Vapor de activación de SG-501 al extremo de descarga del horno | IC-222 |

#### PC-E09-02 · enfriador

**PC-E09-02-U01 · Tanque temple/enfriamiento** · QUENCH-101 · CIL QT-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 500-PW-001-025-H1 | Agua de reposición del tanque de temple | IC-399 |
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U10 · Compresor aire instrumentos [CA-101] | Tubería | — | CA-101 → colector de aire sur (P-CAR-201, QUENCH-101) | IC-457 |
| ⇢ entra | Carbón | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Tubería | — | KL-05-508 (descarga) → QUENCH-101 (chute 35°) | IC-217 |
| sale ⇢ | Agua de proceso | PC-E09-05-U01 · Sumidero y bomba sumergible del área de regeneración… | Tubería | 500-WD-003-050-H1 | Rebose del tanque de temple al sumidero | IC-224 |
| sale ⇢ | Carbón | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Tubería | 500-CS-011-050-R1 | QUENCH-101 (air-lift) → SCR-CAR-201 · Gemelo CIL: Carbón templado de… | IC-223 |

#### PC-E09-03 · criba

**PC-E09-03-U01 · Clasificador carbón regenerado** · SCR-CAR-201 · CIL FS-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 500-PW-002-025-H1 | Agua de rociado de la criba de finos FS-501 | IC-400 |
| ⇢ entra | Carbón | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Tubería | 500-CS-011-050-R1 | QUENCH-101 (air-lift) → SCR-CAR-201 · Gemelo CIL: Carbón templado de… | IC-223 |
| ⇢ entra | Carbón | PC-E09-06-U02 · Acondicionamiento carbón fresco [TK-FRESH-101] | Tubería | 500-CS-008-050-R1 | Carbón nuevo atricionado de AT-901 a la criba de finos FS-501 | IC-237 |
| sale ⇢ | Carbón | PC-E09-03-U02 · Contención finos carbón [TK-FIN-101] | Tubería | 500-CS-013-050-H1 | SCR-CAR-201 (finos) → TK-FIN-101 · Gemelo CIL: Finos de carbón (bajo… | IC-225 |
| sale ⇢ | Carbón | PC-E09-06-U01 · Tanque carbón regenerado [TK-CAR-201] | Tubería | 500-CS-012-080-H1 | SCR-CAR-201 (sobretamaño) → TK-CAR-201 (chute) · Gemelo CIL: Carbón … | IC-226 |

**PC-E09-03-U02 · Contención finos carbón** · TK-FIN-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Tubería | — | KL-05-508 → TK-FIN-101 | IC-218 |
| ⇢ entra | Carbón | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Tubería | 500-CS-013-050-H1 | SCR-CAR-201 (finos) → TK-FIN-101 · Gemelo CIL: Finos de carbón (bajo… | IC-225 |
| sale ⇢ | Drenajes y derrames | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | — | TK-FIN-101 (rebose) → SMP-P0-01 | IC-227 |

#### PC-E09-04 · transportador

**PC-E09-04-U01 · Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t** · CIL MR-901

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E11-09-U23 · Almacenamiento seguro reactivos [800-ST-001] | Izaje (sacas de 1 t) | — | Almacén → monorriel → tolva de carbón nuevo | IC-435 |
| sale ⇢ | Carbón | PC-E09-05-U02 · Tolva carbón [HOP-101] | Izaje (sacas de 1 t) | — | Sacas de carbón nuevo a la tolva | IC-228 |

**PC-E09-04-U02 · Eductor/transferencia retorno** · P-CAR-201

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E09-06-U01 · Tanque carbón regenerado [TK-CAR-201] | Tubería | — | TK-CAR-201 → P-CAR-201 | IC-236 |
| sale ⇢ | Carbón | PC-E05-01-U08 · Reactor CIL-08 [CIL-08] | Tubería | S-412 + 500-CS-007-050-H1 | Carbón regenerado y carbón nuevo clasificado al último tanque · P-CA… | IC-229 |

#### PC-E09-05 · Sistema de desaguado

**PC-E09-05-U01 · Sumidero y bomba sumergible del área de regeneración** · CIL SU-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Tubería | 500-WD-003-050-H1 | Rebose del tanque de temple al sumidero | IC-224 |
| ⇢ entra | Agua de proceso | PC-E09-05-U02 · Tolva carbón [HOP-101] | Tubería | 500-WD-001-050-H1 | Agua de deshidratación de DS-501 al sumidero | IC-232 |
| sale ⇢ | Agua de proceso | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Tubería | 500-WD-002-050-H1 | Retorno del sumidero SU-501 al tanque de agua de proceso | IC-230 |

**PC-E09-05-U02 · Tolva carbón** · HOP-101 · CIL DS-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E09-04-U01 · Monorriel de izaje de sacos de carbón de 1 t con pol… | Izaje (sacas de 1 t) | — | Sacas de carbón nuevo a la tolva | IC-228 |
| ⇢ entra | Carbón | PC-E09-05-U03 · Criba desaguadora carbón [SCR-102] | Tubería | 400-CS-003-080-H1 | Carbón eluido de TK-004 a la criba del horno de regeneración | IC-234 |
| sale ⇢ | Agua de proceso | PC-E09-05-U01 · Sumidero y bomba sumergible del área de regeneración… | Tubería | 500-WD-001-050-H1 | Agua de deshidratación de DS-501 al sumidero | IC-232 |
| sale ⇢ | Carbón | PC-E09-06-U02 · Acondicionamiento carbón fresco [TK-FRESH-101] | Tubería | — | HOP-101 → TK-FRESH-101 | IC-231 |

**PC-E09-05-U03 · Criba desaguadora carbón** · SCR-102 · CIL TK-004

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E07-02-U01 · Columna Zadra a presión controlada [CL-05-502] | Tubería | 400-CS-002-080-R1 | Descarga de carbón eluido de C-001 a TK-004 | IC-178 |
| sale ⇢ | Carbón | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | — | SCR-102 → TK-CAR-101 | IC-233 |
| sale ⇢ | Carbón | PC-E09-05-U02 · Tolva carbón [HOP-101] | Tubería | 400-CS-003-080-H1 | Carbón eluido de TK-004 a la criba del horno de regeneración | IC-234 |
| sale ⇢ | Drenajes y derrames | PC-E06-05-U02 · Sumidero contenido [SMP-P0-01] | Tubería | — | SCR-102 → SMP-P0-01 | IC-235 |

#### PC-E09-06 · recipiente de carbón regenerado

**PC-E09-06-U01 · Tanque carbón regenerado** · TK-CAR-201 · CIL RC-501

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Carbón | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Tubería | 500-CS-012-080-H1 | SCR-CAR-201 (sobretamaño) → TK-CAR-201 (chute) · Gemelo CIL: Carbón … | IC-226 |
| sale ⇢ | Carbón | PC-E09-04-U02 · Eductor/transferencia retorno [P-CAR-201] | Tubería | — | TK-CAR-201 → P-CAR-201 | IC-236 |

**PC-E09-06-U02 · Acondicionamiento carbón fresco** · TK-FRESH-101 · CIL AT-901

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 500-PW-003-025-H1 | Agua de atrición al tanque AT-901 | IC-401 |
| ⇢ entra | Carbón | PC-E09-05-U02 · Tolva carbón [HOP-101] | Tubería | — | HOP-101 → TK-FRESH-101 | IC-231 |
| sale ⇢ | Carbón | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Tubería | 500-CS-008-050-R1 | Carbón nuevo atricionado de AT-901 a la criba de finos FS-501 | IC-237 |

#### PC-E09-07 · control de emisiones

**PC-E09-07-U01 · Control de finos, actividad y emisiones de regeneración (registro funcional del PBO-500)** · FC-E05-006

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Instrumento en línea | — | Finos, actividad y emisiones de regeneración | IC-220 |

### PC-E10 · Acondicionamiento de relaves y recuperación de agua

#### PC-E10-01 · Espesador

**PC-E10-01-U01 · Clarificación y separación de finos** · 700-SC-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-01-U02 · Espesador de relaves [700-TH-001] | Tubería | — | 700-TH-001 → 700-SC-001 | IC-242 |
| sale ⇢ | Agua de proceso | PC-E10-03-U04 · Bombas de retorno de agua [700-WP-001] | Tubería | — | caja de rebose → 700-PW-001A · colector → 700-PW-001B | IC-239 |
| sale ⇢ | Agua de proceso | PC-E10-06-U11 · Retención de corrientes no conformes [RET-721-P] | Tubería | — | caja de rebose → RET-721-P | IC-240 |
| sale ⇢ | Pulpa | PC-E10-01-U02 · Espesador de relaves [700-TH-001] | Tubería | — | 700-SU-001 descarga → 700-TH-001 pozo | IC-238 |

**PC-E10-01-U02 · Espesador de relaves** · 700-TH-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-01-U01 · Clarificación y separación de finos [700-SC-001] | Tubería | — | 700-SU-001 descarga → 700-TH-001 pozo | IC-238 |
| ⇢ entra | Pulpa | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | — | DT-07-701 rebose → canaleta → 700-TH-001 pozo de alimentación | IC-263 |
| ⇢ entra | Reactivo | PC-E11-09-U25 · Ramal de floculante [FL-714-P] | Tubería | — | DME floc → 700-TH-001 | IC-439 |
| sale ⇢ | Agua de proceso | PC-E10-01-U01 · Clarificación y separación de finos [700-SC-001] | Tubería | — | 700-TH-001 → 700-SC-001 | IC-242 |
| sale ⇢ | Pulpa | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Tubería | — | 700-UF-001A descarga → TK-07-702 · 700-UF-001B descarga → colector | IC-241 |

#### PC-E10-02 · filtro

**PC-E10-02-U01 · Prensa A B-1** · FP-07-404A · CIL 404-1

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001] | Tubería (cabezal fijo) | 600-SL-002-100-R1 | Alimentación de la prensa · Gemelo CIL: Descarga de 402A/B/C a los f… | IC-249 |
| sale ⇢ | Filtrado | PC-E10-04-U03 · Colector y manejo de filtrado [FTK-716-P] | Tubería | — | Filtrado al colector y tanque de filtrado | IC-244 |
| sale ⇢ | Torta | PC-E10-05-U01 · Bandas de torta [CV-717-P] | Chute + faja | S-703 | Torta por chutes a CV-717-C y CV-717-P | IC-243 |

**PC-E10-02-U02 · Prensa B B-1** · FP-07-404B · CIL 404-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001] | Tubería (cabezal fijo) | — | Alimentación de la prensa | IC-250 |
| sale ⇢ | Filtrado | PC-E10-04-U03 · Colector y manejo de filtrado [FTK-716-P] | Tubería | — | Filtrado al colector y tanque de filtrado · FP-07-404B (filtrado) → … | IC-246 |
| sale ⇢ | Torta | PC-E10-05-U01 · Bandas de torta [CV-717-P] | Chute + faja | S-703 | Torta por chutes a CV-717-C y CV-717-P | IC-245 |

**PC-E10-02-U03 · Hidrociclón de variante** · HC-726-P

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

**PC-E10-02-U04 · Criba de desaguado de variante** · SCR-727-P

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

#### PC-E10-03 · bombas

**PC-E10-03-U01 · Bombas de transferencia de relaves · 700-BR-001** · 700-BR-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Tubería (succión) | — | Pulmón de colas detoxificadas a la bomba de transferencia · TK-07-70… | IC-268 |
| sale ⇢ | Pulpa | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001] | Tubería | S-702 | Colas tratadas a la zona de prensas (Z07B) · 700-BR-001 descarga → S… | IC-247 |

**PC-E10-03-U02 · Bombas de transferencia de relaves · 700-BR-002** · 700-BR-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Tubería (succión) | — | Succión de la bomba de reserva · colector → 700-BR-002 | IC-269 |
| sale ⇢ | Pulpa | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001] | Tubería | S-702 | Colas tratadas a la zona de prensas (Z07B) · 700-BR-002 descarga → c… | IC-248 |

**PC-E10-03-U03 · Bomba de alimentación del filtro** · 700-PP-001 · CIL 402

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-03-U01 · Bombas de transferencia de relaves · 700-BR-001 [700… | Tubería | S-702 | Colas tratadas a la zona de prensas (Z07B) · 700-BR-001 descarga → S… | IC-247 |
| ⇢ entra | Pulpa | PC-E10-03-U02 · Bombas de transferencia de relaves · 700-BR-002 [700… | Tubería | S-702 | Colas tratadas a la zona de prensas (Z07B) · 700-BR-002 descarga → c… | IC-248 |
| ⇢ entra | Pulpa | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Tubería | 600-SL-001-150-R1 | Succión de las bombas 402A/B/C desde el tanque de alimentación a fil… | IC-270 |
| sale ⇢ | Pulpa | PC-E10-02-U01 · Prensa A B-1 [FP-07-404A] | Tubería (cabezal fijo) | 600-SL-002-100-R1 | Alimentación de la prensa · Gemelo CIL: Descarga de 402A/B/C a los f… | IC-249 |
| sale ⇢ | Pulpa | PC-E10-02-U02 · Prensa B B-1 [FP-07-404B] | Tubería (cabezal fijo) | — | Alimentación de la prensa | IC-250 |

**PC-E10-03-U04 · Bombas de retorno de agua** · 700-WP-001 · CIL 503

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-01-U01 · Clarificación y separación de finos [700-SC-001] | Tubería | — | caja de rebose → 700-PW-001A · colector → 700-PW-001B | IC-239 |
| ⇢ entra | Filtrado | PC-E10-04-U03 · Colector y manejo de filtrado [FTK-716-P] | Tubería | — | FTK-716-P → 700-WP-001 | IC-257 |
| sale ⇢ | Agua de proceso | PC-E10-04-U02 · Tanques de agua recuperada [700-WT-001] | Tubería | — | 700-PW-001A descarga → 700-WT-001 (agua recuperada) · 700-PW-001B de… | IC-251 |

**PC-E10-03-U05 · Sumidero y bombeo de contingencia** · SMP-720-P · CIL 501-1 · 501-2 · 502

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Drenajes y derrames | PC-E10-06-U08 · Drenajes de contacto y no contacto [DRN-719-P] | Tubería | — | Drenaje del dique de reactores → canal → SMP-720-P | IC-279 |
| ⇢ entra | Drenajes y derrames | PC-E10-06-U11 · Retención de corrientes no conformes [RET-721-P] | Tubería | — | P-721-P → SMP-720-P (re-tratamiento) | IC-287 |
| ⇢ entra | Drenajes y derrames | PC-E10-06-U12 · Retención no conforme [SV-815-P] | Tubería | — | P-815-P → SMP-720-P (L-801 por lote, HDPE DN80 sobre durmientes) | IC-288 |
| ⇢ entra | Pulpa | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | 600-SL-003-200-H1 | Rebose de emergencia del tanque de colas 401 al pulmón de derrames 5… | IC-284 |
| sale ⇢ | Pulpa | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | — | SMP-720-P descarga → EQ-712-P | IC-252 |
| sale ⇢ | Solución de elución | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | — | Devuelve la solución retenida en RET-721-P (CN WAD alto) a SMP-720-P… | IC-253 |

#### PC-E10-04 · tanque de agua recuperada

**PC-E10-04-U01 · Recepción de filtrado** · TK-08-801

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-04-U02 · Tanques de agua recuperada [700-WT-001] | Tubería | S-704 | Agua recuperada y filtrado (≈ 816 t/d) a la recepción de filtrado de… | IC-256 |
| sale ⇢ | Agua de proceso | PC-E10-06-U03 · Tratamiento y segregación [WT-08-803] | Tubería | — | Segregación y tratamiento · TK-08-801 → WT-08-803 (segregación) | IC-254 |
| sale ⇢ | Muestra | PC-E10-07-U06 · Control de calidad del agua [QW-813-P] | Tubería | — | TK-08-801 → QW-813-P | IC-255 |

**PC-E10-04-U02 · Tanques de agua recuperada** · 700-WT-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-03-U04 · Bombas de retorno de agua [700-WP-001] | Tubería | — | 700-PW-001A descarga → 700-WT-001 (agua recuperada) · 700-PW-001B de… | IC-251 |
| ⇢ entra | Agua de proceso | PC-E10-06-U08 · Drenajes de contacto y no contacto [DRN-719-P] | Tubería | — | P-719-P → 700-WT-001 (agua de contacto, HDPE DN100 sobre durmientes) | IC-278 |
| sale ⇢ | Agua de proceso | PC-E10-04-U01 · Recepción de filtrado [TK-08-801] | Tubería | S-704 | Agua recuperada y filtrado (≈ 816 t/d) a la recepción de filtrado de… | IC-256 |

**PC-E10-04-U03 · Colector y manejo de filtrado** · FTK-716-P · CIL 406

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Filtrado | PC-E10-02-U01 · Prensa A B-1 [FP-07-404A] | Tubería | — | Filtrado al colector y tanque de filtrado | IC-244 |
| ⇢ entra | Filtrado | PC-E10-02-U02 · Prensa B B-1 [FP-07-404B] | Tubería | — | Filtrado al colector y tanque de filtrado · FP-07-404B (filtrado) → … | IC-246 |
| sale ⇢ | Filtrado | PC-E10-03-U04 · Bombas de retorno de agua [700-WP-001] | Tubería | — | FTK-716-P → 700-WP-001 | IC-257 |
| sale ⇢ | Muestra | PC-E10-07-U04 · Muestreo colas, tratadas, filtrado y torta · SP-704 … | Tubería | — | FTK-716-P → SP-704 | IC-258 |

#### PC-E10-05 · instalación de relaves

**PC-E10-05-U01 · Bandas de torta** · CV-717-P · CIL 405-1 · 405-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Torta | PC-E10-02-U01 · Prensa A B-1 [FP-07-404A] | Chute + faja | S-703 | Torta por chutes a CV-717-C y CV-717-P | IC-243 |
| ⇢ entra | Torta | PC-E10-02-U02 · Prensa B B-1 [FP-07-404B] | Chute + faja | S-703 | Torta por chutes a CV-717-C y CV-717-P | IC-245 |
| sale ⇢ | Torta | PC-E10-05-U02 · Instalación de relaves filtrados [TSF-718-P] | Faja | S-703 | Torta (≈ 625 t/d) al depósito de relaves filtrados | IC-259 |
| sale ⇢ | Muestra | PC-E10-07-U03 · Muestreo colas, tratadas, filtrado y torta · SP-703 … | Corte de muestra | S-703 | Corte de muestra de torta · CV-717-C → SP-703 (corte de muestra de t… | IC-260 |

**PC-E10-05-U02 · Instalación de relaves filtrados** · TSF-718-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Rechazo de desbaste | PC-E04-06-U02 · Rechazo, captación y manejo de desbaste (contenedor … | Camión | — | Rechazo caracterizado a la celda de rechazos del depósito de relaves… | IC-069 |
| ⇢ entra | Torta | PC-E10-05-U01 · Bandas de torta [CV-717-P] | Faja | S-703 | Torta (≈ 625 t/d) al depósito de relaves filtrados | IC-259 |
| sale ⇢ | Pulpa | PC-E10-06-U08 · Drenajes de contacto y no contacto [DRN-719-P] | Tubería | — | TSF-718-P → DRN-719-P → P-719-P → 700-WT-001 → S-704 | IC-261 |
| sale ⇢ | Medición | PC-E10-08-U01 · Monitoreo geotécnico y ambiental [GEO-724-P] | Instrumentación de campo | — | Piezómetros, inclinómetros y monitoreo ambiental del depósito | IC-262 |

#### PC-E10-06 · Módulo de tratamiento de efluentes

**PC-E10-06-U01 · Tratamiento B-1** · DT-07-701 · CIL DTX-1 · DTX-2

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agitación | PC-E10-06-U04 · Agitador del reactor [700-AG-001] | Accionamiento mecánico | — | Agitador del reactor de detox | IC-273 |
| ⇢ entra | Aire de proceso | PC-E10-06-U05 · Sopladores de tratamiento [700-BL-001] | Tubería | 600-AL-001-100-C1 | Aire de B-601A/B a los difusores de DTX-1 y DTX-2 | IC-274 |
| ⇢ entra | Cal (lechada) | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | 600-LM-001-025-H1 | Lechada de cal 10 % de RS-601 a DTX-1 (y ramal a DTX-2) para pH 8–9 | IC-282 |
| ⇢ entra | Pulpa | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | 600-SL-004-200-H1 | 700-PT-001A descarga → DT-07-701 caja de alimentación · 700-PT-001B … | IC-285 |
| ⇢ entra | Reactivo | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | 600-SB-001-025-P1 + 600-CU-001-015-P1 | DT-RQ-715-P → DT-07-701 · Gemelo CIL: SMBS 20 % de RS-601 a DTX-1 (y… | IC-280 |
| ⇢ entra | Solución de elución | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | — | Devuelve la solución retenida en RET-721-P (CN WAD alto) a SMP-720-P… | IC-253 |
| sale ⇢ | Aire de proceso | PC-E10-06-U06 · Distribución y difusores [700-DIF-001] | Tubería | — | Cabezal de aire → DT-07-701 → 700-DIF-001 | IC-265 |
| sale ⇢ | Pulpa | PC-E10-01-U02 · Espesador de relaves [700-TH-001] | Tubería | — | DT-07-701 rebose → canaleta → 700-TH-001 pozo de alimentación | IC-263 |
| sale ⇢ | Pulpa | PC-E10-06-U02 · Pulmón B-1 [TK-07-702] | Tubería | 600-SL-006-200-H1 | Rebose de DTX-2 (colas detoxificadas) al tanque de alimentación a fi… | IC-264 |
| sale ⇢ | Muestra | PC-E10-07-U02 · Muestreo colas, tratadas, filtrado y torta · SP-702 … | Canaleta de rebose | — | Muestra de pulpa tratada en la canaleta de rebose | IC-266 |
| sale ⇢ | Muestra | PC-E11-03-U04 · Instrumentación y automatización [INS-723-P] | Tubería | — | DT-07-701 rebose → canaleta → 700-TH-001 pozo de alimentación | IC-267 |

**PC-E10-06-U02 · Pulmón B-1** · TK-07-702 · CIL TK-601

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-01-U02 · Espesador de relaves [700-TH-001] | Tubería | — | 700-UF-001A descarga → TK-07-702 · 700-UF-001B descarga → colector | IC-241 |
| ⇢ entra | Pulpa | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | 600-SL-006-200-H1 | Rebose de DTX-2 (colas detoxificadas) al tanque de alimentación a fi… | IC-264 |
| sale ⇢ | Pulpa | PC-E10-03-U01 · Bombas de transferencia de relaves · 700-BR-001 [700… | Tubería (succión) | — | Pulmón de colas detoxificadas a la bomba de transferencia · TK-07-70… | IC-268 |
| sale ⇢ | Pulpa | PC-E10-03-U02 · Bombas de transferencia de relaves · 700-BR-002 [700… | Tubería (succión) | — | Succión de la bomba de reserva · colector → 700-BR-002 | IC-269 |
| sale ⇢ | Pulpa | PC-E10-03-U03 · Bomba de alimentación del filtro [700-PP-001] | Tubería | 600-SL-001-150-R1 | Succión de las bombas 402A/B/C desde el tanque de alimentación a fil… | IC-270 |

**PC-E10-06-U03 · Tratamiento y segregación** · WT-08-803

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-04-U01 · Recepción de filtrado [TK-08-801] | Tubería | — | Segregación y tratamiento · TK-08-801 → WT-08-803 (segregación) | IC-254 |
| sale ⇢ | Agua de proceso | PC-E10-06-U12 · Retención no conforme [SV-815-P] | Tubería | — | Agua no conforme a retención · WT-08-803 → SV-815-P | IC-271 |
| sale ⇢ | Agua de proceso | PC-E11-07-U01 · Aporte y distribución [TK-08-802] | Tubería | — | Agua conforme al tanque de agua de proceso · WT-08-803 → TK-08-802 (… | IC-272 |

**PC-E10-06-U04 · Agitador del reactor** · 700-AG-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U05 · CCM, PLC/HMI y servicios [CCM-725-P] | Cable | — | Fuerza al agitador del reactor de detox | IC-328 |
| sale ⇢ | Agitación | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Accionamiento mecánico | — | Agitador del reactor de detox | IC-273 |

**PC-E10-06-U05 · Sopladores de tratamiento** · 700-BL-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Aire de proceso | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | 600-AL-001-100-C1 | Aire de B-601A/B a los difusores de DTX-1 y DTX-2 | IC-274 |
| sale ⇢ | Aire de proceso | PC-E10-06-U06 · Distribución y difusores [700-DIF-001] | Tubería | — | 700-BL-001 → 700-DIF-001 | IC-275 |

**PC-E10-06-U06 · Distribución y difusores** · 700-DIF-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire de proceso | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | — | Cabezal de aire → DT-07-701 → 700-DIF-001 | IC-265 |
| ⇢ entra | Aire de proceso | PC-E10-06-U05 · Sopladores de tratamiento [700-BL-001] | Tubería | — | 700-BL-001 → 700-DIF-001 | IC-275 |

**PC-E10-06-U07 · Sistema reactivos detox** · 800-SO2-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E11-09-U12 · Bomba dosificadora 05 [800-DB-005] | Tubería | — | 800-SO2-001 → succión 800-DB-005/006 | IC-276 |
| sale ⇢ | Reactivo | PC-E11-09-U13 · Bomba dosificadora 06 [800-DB-006] | Tubería | — | 800-SO2-001 → 800-DB-006 | IC-277 |

**PC-E10-06-U08 · Drenajes de contacto y no contacto** · DRN-719-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Pulpa | PC-E10-05-U02 · Instalación de relaves filtrados [TSF-718-P] | Tubería | — | TSF-718-P → DRN-719-P → P-719-P → 700-WT-001 → S-704 | IC-261 |
| sale ⇢ | Agua de proceso | PC-E10-04-U02 · Tanques de agua recuperada [700-WT-001] | Tubería | — | P-719-P → 700-WT-001 (agua de contacto, HDPE DN100 sobre durmientes) | IC-278 |
| sale ⇢ | Drenajes y derrames | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | — | Drenaje del dique de reactores → canal → SMP-720-P | IC-279 |

**PC-E10-06-U09 · Sistema de reactivos de tratamiento** · DT-RQ-715-P · CIL RS-601

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Cal (lechada) | PC-E11-09-U04 · Preparación y dosificación de cal [SYS-805] | Tubería | — | 800-LP-001A → anillo detox · 800-LP-001B → colector de descarga | IC-412 |
| ⇢ entra | Reactivo | PC-E11-09-U04 · Preparación y dosificación de cal [SYS-805] | Tubería | — | Z08B → DT-RQ-715-P | IC-410 |
| ⇢ entra | Reactivo | PC-E11-09-U12 · Bomba dosificadora 05 [800-DB-005] | Tubería | — | Ramal → succión 800-DB-005 | IC-427 |
| sale ⇢ | Cal (lechada) | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | 600-LM-001-025-H1 | Lechada de cal 10 % de RS-601 a DTX-1 (y ramal a DTX-2) para pH 8–9 | IC-282 |
| sale ⇢ | Cal (lechada) | PC-E11-09-U22 · Tanque preparación cal B [800-LM-002] | Tubería | — | anillo detox → 800-LM-002 | IC-283 |
| sale ⇢ | Reactivo | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | 600-SB-001-025-P1 + 600-CU-001-015-P1 | DT-RQ-715-P → DT-07-701 · Gemelo CIL: SMBS 20 % de RS-601 a DTX-1 (y… | IC-280 |
| sale ⇢ | Reactivo | PC-E11-09-U04 · Preparación y dosificación de cal [SYS-805] | Tubería | — | DT-RQ-715-P → Z08B | IC-281 |

**PC-E10-06-U10 · Recepción y ecualización** · EQ-712-P · CIL 401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E06-04-U04 · Bomba vertical de descarga del agua neutralizada [40… | Tubería | 2"-WN-448-H1 | Agua neutralizada (pH 7–9) de 400-TK-003 al tanque de colas 401 | IC-160 |
| ⇢ entra | Pulpa | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Tubería | S-701 + 300-SL-007-150-A1 | Colas CIL (≈ 1 441 t/d) a recepción y ecualización de detox · Gemelo… | IC-135 |
| ⇢ entra | Pulpa | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | — | SMP-720-P descarga → EQ-712-P | IC-252 |
| sale ⇢ | Pulpa | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | 600-SL-003-200-H1 | Rebose de emergencia del tanque de colas 401 al pulmón de derrames 5… | IC-284 |
| sale ⇢ | Pulpa | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | 600-SL-004-200-H1 | 700-PT-001A descarga → DT-07-701 caja de alimentación · 700-PT-001B … | IC-285 |
| sale ⇢ | Muestra | PC-E10-07-U01 · Muestreo colas, tratadas, filtrado y torta · SP-701 … | Tubería | — | S-701 → SP-701 | IC-286 |

**PC-E10-06-U11 · Retención de corrientes no conformes** · RET-721-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-01-U01 · Clarificación y separación de finos [700-SC-001] | Tubería | — | caja de rebose → RET-721-P | IC-240 |
| sale ⇢ | Drenajes y derrames | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | — | P-721-P → SMP-720-P (re-tratamiento) | IC-287 |

**PC-E10-06-U12 · Retención no conforme** · SV-815-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-06-U03 · Tratamiento y segregación [WT-08-803] | Tubería | — | Agua no conforme a retención · WT-08-803 → SV-815-P | IC-271 |
| ⇢ entra | Drenajes y derrames | PC-E11-09-U24 · Cubetos y drenajes químicos [CT-814-P] | Tubería | — | CT-814-P → drenaje químico (válvula normalmente cerrada) → SV-815-P | IC-438 |
| sale ⇢ | Drenajes y derrames | PC-E10-03-U05 · Sumidero y bombeo de contingencia [SMP-720-P] | Tubería | — | P-815-P → SMP-720-P (L-801 por lote, HDPE DN80 sobre durmientes) | IC-288 |

#### PC-E10-07 · muestreador de descarga

**PC-E10-07-U01 · Muestreo colas, tratadas, filtrado y torta · SP-701** · SP-701 · CIL SP-382

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-06-U10 · Recepción y ecualización [EQ-712-P] | Tubería | — | S-701 → SP-701 | IC-286 |
| sale ⇢ | Muestra | PC-E10-07-U05 · Puntos de muestreo y laboratorio [LAB-722-P] | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-289 |

**PC-E10-07-U02 · Muestreo colas, tratadas, filtrado y torta · SP-702** · SP-702

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Canaleta de rebose | — | Muestra de pulpa tratada en la canaleta de rebose | IC-266 |
| sale ⇢ | Muestra | PC-E10-07-U05 · Puntos de muestreo y laboratorio [LAB-722-P] | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-290 |

**PC-E10-07-U03 · Muestreo colas, tratadas, filtrado y torta · SP-703** · SP-703

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-05-U01 · Bandas de torta [CV-717-P] | Corte de muestra | S-703 | Corte de muestra de torta · CV-717-C → SP-703 (corte de muestra de t… | IC-260 |
| sale ⇢ | Muestra | PC-E10-07-U05 · Puntos de muestreo y laboratorio [LAB-722-P] | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-291 |

**PC-E10-07-U04 · Muestreo colas, tratadas, filtrado y torta · SP-704** · SP-704

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-04-U03 · Colector y manejo de filtrado [FTK-716-P] | Tubería | — | FTK-716-P → SP-704 | IC-258 |
| sale ⇢ | Muestra | PC-E10-07-U05 · Puntos de muestreo y laboratorio [LAB-722-P] | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-292 |

**PC-E10-07-U05 · Puntos de muestreo y laboratorio** · LAB-722-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-07-U01 · Muestreo colas, tratadas, filtrado y torta · SP-701 … | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-289 |
| ⇢ entra | Muestra | PC-E10-07-U02 · Muestreo colas, tratadas, filtrado y torta · SP-702 … | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-290 |
| ⇢ entra | Muestra | PC-E10-07-U03 · Muestreo colas, tratadas, filtrado y torta · SP-703 … | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-291 |
| ⇢ entra | Muestra | PC-E10-07-U04 · Muestreo colas, tratadas, filtrado y torta · SP-704 … | Traslado manual | — | Muestras de colas, pulpa tratada, torta y filtrado al laboratorio | IC-292 |
| sale ⇢ | Control y datos | PC-E11-04-U01 · Gestión de laboratorio y custodia [LIMS-09-903] | Red | — | Resultados al LIMS | IC-293 |

**PC-E10-07-U06 · Control de calidad del agua** · QW-813-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-04-U01 · Recepción de filtrado [TK-08-801] | Tubería | — | TK-08-801 → QW-813-P | IC-255 |

#### PC-E10-08 · monitoreo ambiental

**PC-E10-08-U01 · Monitoreo geotécnico y ambiental** · GEO-724-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E10-05-U02 · Instalación de relaves filtrados [TSF-718-P] | Instrumentación de campo | — | Piezómetros, inclinómetros y monitoreo ambiental del depósito | IC-262 |
| sale ⇢ | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Red | — | Datos geotécnicos y ambientales | IC-294 |

### PC-E11 · Servicios transversales

#### PC-E11-01 · Subestación

**PC-E11-01-U01 · Puesta a tierra y equipotencialidad** · 900-ER-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Puesta a tierra | PC-E11-01-U05 · Protección transitoria / rayos [900-SPD-001] | Cable / bandeja | — | 900-SPD-001 → 900-ER-001 | IC-299 |

**PC-E11-01-U02 · Medición eléctrica y servicios** · 900-MET-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-01-U06 · Subestación / acometida [900-SS-001] | Cable / bandeja | — | 900-SS-001 → 900-MET-001 | IC-300 |
| sale ⇢ | Energía eléctrica | PC-E11-01-U04 · Celdas de media tensión [900-SG-001] | Cable / bandeja | — | 900-MET-001 → 900-SG-001 | IC-295 |

**PC-E11-01-U03 · Compensación reactiva / filtros** · 900-PF-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Energía eléctrica | PC-E11-02-U03 · Tablero general BT [900-MDB-001] | Cable / bandeja | — | 900-PF-001 → 900-MDB-001 | IC-296 |

**PC-E11-01-U04 · Celdas de media tensión** · 900-SG-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-01-U02 · Medición eléctrica y servicios [900-MET-001] | Cable / bandeja | — | 900-MET-001 → 900-SG-001 | IC-295 |
| sale ⇢ | Control y datos | PC-E11-06-U01 · Transferencia de emergencia [900-ATS-001] | Cable / bandeja | — | 900-SG-001 → 900-ATS-001 | IC-298 |
| sale ⇢ | Energía eléctrica | PC-E11-01-U07 · Transformador de potencia [900-TR-001] | Cable / bandeja | — | 900-SG-001 → 900-TR-001 | IC-297 |

**PC-E11-01-U05 · Protección transitoria / rayos** · 900-SPD-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Puesta a tierra | PC-E11-01-U01 · Puesta a tierra y equipotencialidad [900-ER-001] | Cable / bandeja | — | 900-SPD-001 → 900-ER-001 | IC-299 |

**PC-E11-01-U06 · Subestación / acometida** · 900-SS-001 · CIL SE-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Energía eléctrica | PC-E11-01-U02 · Medición eléctrica y servicios [900-MET-001] | Cable / bandeja | — | 900-SS-001 → 900-MET-001 | IC-300 |

**PC-E11-01-U07 · Transformador de potencia** · 900-TR-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-01-U04 · Celdas de media tensión [900-SG-001] | Cable / bandeja | — | 900-SG-001 → 900-TR-001 | IC-297 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U03 · Tablero general BT [900-MDB-001] | Cable / bandeja | — | 900-TR-001 → 900-MDB-001 | IC-301 |

#### PC-E11-02 · MCC

**PC-E11-02-U01 · Tablero general del edificio de elución y tablero de calentadores CP-E001** · CIL DB-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V elución | Alimentador de fuerza | IC-319 |
| sale ⇢ | Energía eléctrica | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | Cable | CP-E001 | Tablero de calentadores del lazo de elución | IC-302 |

**PC-E11-02-U02 · Alimentadores y bandejas** · 900-CAB-001 · CIL BC-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U06 · Centro de control de motores [MCC-09-901] | Cable / bandeja | 900-CAB-001 | Troncal de fuerza 480 V (banco de ductos z −42) · MCC-09-901 → 900-C… | IC-329 |
| sale ⇢ | Energía eléctrica | PC-E11-06 · sistemas de emergencia (registro funcional) | Cable / bandeja | Ramal etapa 01 | Alimentador de fuerza | IC-303 |
| sale ⇢ | Energía eléctrica | PC-E03-01-U01 · Molino 1 húmedo de rejilla [ML-02-204] | Cable / bandeja | 13,8 kV / 480 V molienda | Alimentador de fuerza | IC-304 |
| sale ⇢ | Energía eléctrica | PC-E03-01-U02 · Molino 2 húmedo de rebose [ML-02-210] | Cable / bandeja | 13,8 kV / 480 V molienda | Alimentador de fuerza | IC-305 |
| sale ⇢ | Energía eléctrica | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-306 |
| sale ⇢ | Energía eléctrica | PC-E04-01-U02 · Segundo reactor [PRE-02] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-307 |
| sale ⇢ | Energía eléctrica | PC-E04-01-U03 · Tercer reactor [PRE-03] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-308 |
| sale ⇢ | Energía eléctrica | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del reactor | IC-309 |
| sale ⇢ | Energía eléctrica | PC-E04-01-U06 · Agitador de acondicionamiento [AGT-301] | Cable / bandeja | 480 V lixiviación | Fuerza al agitador del tanque de acondicionamiento | IC-310 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U01 · Agitadores de reactores · AGT-CIL-01 [AGT-CIL-01] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-311 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U02 · Agitadores de reactores · AGT-CIL-02 [AGT-CIL-02] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-312 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U03 · Agitadores de reactores · AGT-CIL-03 [AGT-CIL-03] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-313 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U04 · Agitadores de reactores · AGT-CIL-04 [AGT-CIL-04] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-314 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U05 · Agitadores de reactores · AGT-CIL-05 [AGT-CIL-05] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-315 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U06 · Agitadores de reactores · AGT-CIL-06 [AGT-CIL-06] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-316 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U07 · Agitadores de reactores · AGT-CIL-07 [AGT-CIL-07] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-317 |
| sale ⇢ | Energía eléctrica | PC-E05-02-U08 · Agitadores de reactores · AGT-CIL-08 [AGT-CIL-08] | Cable / bandeja | 480 V lixiviación | Fuerza al motor del agitador | IC-318 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U01 · Tablero general del edificio de elución y tablero de… | Cable / bandeja | 480 V elución | Alimentador de fuerza | IC-319 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U03 · Tablero general BT [900-MDB-001] | Cable / bandeja | Ramal etapa 06 | Alimentador de fuerza | IC-320 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U05 · CCM, PLC/HMI y servicios [CCM-725-P] | Cable / bandeja | Ramal etapa 07 | Alimentador de fuerza | IC-321 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | 480 V elución | Alimentador de fuerza | IC-322 |
| sale ⇢ | Energía eléctrica | PC-E11-06-U09 · Iluminación normal y emergencia [900-LT-001] | Cable / bandeja | Alumbrado | Alimentador de fuerza | IC-323 |
| sale ⇢ | Energía eléctrica | PC-E11-08-U01 · Ventilación servicios [900-VE-001] | Cable / bandeja | Ventilación | Alimentador de fuerza | IC-324 |

**PC-E11-02-U03 · Tablero general BT** · 900-MDB-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-01-U03 · Compensación reactiva / filtros [900-PF-001] | Cable / bandeja | — | 900-PF-001 → 900-MDB-001 | IC-296 |
| ⇢ entra | Energía eléctrica | PC-E11-01-U07 · Transformador de potencia [900-TR-001] | Cable / bandeja | — | 900-TR-001 → 900-MDB-001 | IC-301 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | Ramal etapa 06 | Alimentador de fuerza | IC-320 |
| ⇢ entra | Energía eléctrica | PC-E11-06-U01 · Transferencia de emergencia [900-ATS-001] | Cable / bandeja | — | 900-ATS-001 → 900-MDB-001 | IC-349 |

**PC-E11-02-U04 · Variadores de frecuencia** · 900-VFD-001 · CIL 208 · 212 · 403

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U06 · Centro de control de motores [MCC-09-901] | Cable / bandeja | — | Variadores de frecuencia | IC-330 |
| sale ⇢ | Energía eléctrica | PC-E01-03-U01 · Alimentador primario [FE-01-101] | Cable | — | Velocidad variable | IC-325 |
| sale ⇢ | Energía eléctrica | PC-E05-04-U01 · Bombas de transferencia o bajo flujo · PMP-301A [PMP… | Cable | — | Velocidad variable | IC-326 |
| sale ⇢ | Energía eléctrica | PC-E05-04-U02 · Bombas de transferencia o bajo flujo · PMP-301B [PMP… | Cable | — | Velocidad variable | IC-327 |

**PC-E11-02-U05 · CCM, PLC/HMI y servicios** · CCM-725-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-03-U04 · Instrumentación y automatización [INS-723-P] | Cable / bandeja | — | INS-723-P → CCM-725-P | IC-340 |
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | Ramal etapa 07 | Alimentador de fuerza | IC-321 |
| sale ⇢ | Energía eléctrica | PC-E10-06-U04 · Agitador del reactor [700-AG-001] | Cable | — | Fuerza al agitador del reactor de detox | IC-328 |

**PC-E11-02-U06 · Centro de control de motores** · MCC-09-901

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 900-CAB-001 | Troncal de fuerza 480 V (banco de ductos z −42) · MCC-09-901 → 900-C… | IC-329 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U04 · Variadores de frecuencia [900-VFD-001] | Cable / bandeja | — | Variadores de frecuencia | IC-330 |
| sale ⇢ | Energía eléctrica | PC-E11-11-U08 · Sopladores aire proceso · 900-BL-002 [900-BL-002] | Cable / bandeja | — | MCC-09-901 → 900-BL-002 | IC-331 |

**PC-E11-02-U07 · Centro control motores** · CCM-EL-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | 480 V elución | Alimentador de fuerza | IC-322 |
| sale ⇢ | Energía eléctrica | PC-E07-01-U01 · Bomba y recirculación [PU-05-505] | Cable / bandeja | — | Fuerza del edificio de elución | IC-332 |
| sale ⇢ | Energía eléctrica | PC-E07-03-U01 · Calentador del lazo [HT-05-504] | Cable / bandeja | — | Fuerza del edificio de elución | IC-333 |
| sale ⇢ | Energía eléctrica | PC-E07-06-U01 · Tablero control [CP-301] | Cable / bandeja | — | Fuerza del edificio de elución | IC-334 |
| sale ⇢ | Energía eléctrica | PC-E08-02-U01 · Rectificador y medición eléctrica [RC-05-507] | Cable / bandeja | — | Fuerza del edificio de elución | IC-335 |
| sale ⇢ | Energía eléctrica | PC-E09-01-U01 · Regeneración térmica de carbón [KL-05-508] | Cable / bandeja | — | Fuerza del edificio de elución | IC-336 |
| sale ⇢ | Energía eléctrica | PC-E11-06-U12 · Respaldo cargas críticas [UPS-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-337 |

#### PC-E11-03 · PLC/SCADA

**PC-E11-03-U01 · Historiador y enlace al balance** · HIS-09-904

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Red | — | Señales de planta al historiador | IC-341 |
| ⇢ entra | Control y datos | PC-E11-04-U01 · Gestión de laboratorio y custodia [LIMS-09-903] | Red | LIMS→historiador | Resultados con custodia al historiador | IC-342 |
| sale ⇢ | Control y datos | PC-E11-03-U02 · Gemelo digital [DT-901] | Red | — | Historiador al gemelo digital (solo lectura) | IC-338 |

**PC-E11-03-U02 · Gemelo digital** · DT-901

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-03-U01 · Historiador y enlace al balance [HIS-09-904] | Red | — | Historiador al gemelo digital (solo lectura) | IC-338 |

**PC-E11-03-U03 · Instrumentación y control** · IA-817-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-07-U02 · Medición y totalización por ramal [FIT-801] | Señal | — | Caudal de agua por ramal | IC-364 |
| sale ⇢ | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Red | — | Instrumentación de agua y reactivos al PLC de servicios | IC-339 |

**PC-E11-03-U04 · Instrumentación y automatización** · INS-723-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E10-06-U01 · Tratamiento B-1 [DT-07-701] | Tubería | — | DT-07-701 rebose → canaleta → 700-TH-001 pozo de alimentación | IC-267 |
| sale ⇢ | Control y datos | PC-E11-02-U05 · CCM, PLC/HMI y servicios [CCM-725-P] | Cable / bandeja | — | INS-723-P → CCM-725-P | IC-340 |

**PC-E11-03-U05 · PLC/SCADA servicios** · PLC-09-902

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E04-04-U01 · Estación de monitoreo ambiental de PRELIX (HCN, vien… | Señal | — | HCN, viento y polvo al sistema de control | IC-065 |
| ⇢ entra | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Cable / bandeja | — | PLC-101 → PLC-09-902 (fibra por el banco de ductos z −42) | IC-194 |
| ⇢ entra | Control y datos | PC-E10-08-U01 · Monitoreo geotécnico y ambiental [GEO-724-P] | Red | — | Datos geotécnicos y ambientales | IC-294 |
| ⇢ entra | Control y datos | PC-E11-03-U03 · Instrumentación y control [IA-817-P] | Red | — | Instrumentación de agua y reactivos al PLC de servicios | IC-339 |
| ⇢ entra | Control y datos | PC-E11-10-U01 · Red industrial y comunicaciones [900-NET-001] | Fibra | — | Red industrial de la planta | IC-440 |
| sale ⇢ | Control y datos | PC-E11-03-U01 · Historiador y enlace al balance [HIS-09-904] | Red | — | Señales de planta al historiador | IC-341 |

#### PC-E11-04 · laboratorio

**PC-E11-04-U01 · Gestión de laboratorio y custodia** · LIMS-09-903

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E10-07-U05 · Puntos de muestreo y laboratorio [LAB-722-P] | Red | — | Resultados al LIMS | IC-293 |
| ⇢ entra | Control y datos | PC-E11-04-U03 · Estación de control y laboratorio [LAB-608] | Red | — | Resultados del laboratorio de la sala de oro al LIMS | IC-345 |
| sale ⇢ | Control y datos | PC-E11-03-U01 · Historiador y enlace al balance [HIS-09-904] | Red | LIMS→historiador | Resultados con custodia al historiador | IC-342 |

**PC-E11-04-U02 · Laboratorio central (interfaz)** · LAB-09-905 · CIL LAB-01

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua potable | PC-E11-07-U09 · Bombas agua servicio PV · 900-PW-003 [900-PW-003] | Tubería | — | Agua potable a Z09C (laboratorio y oficinas) | IC-371 |
| ⇢ entra | Agua potable | PC-E11-07-U10 · Bombas agua servicio PV · 900-PW-004 [900-PW-004] | Tubería | — | Agua potable a Z09C (laboratorio y oficinas) | IC-372 |
| sale ⇢ | Efluente | PC-E11-07-U11 · Agua sanitaria y efluente doméstico [900-SAN-001] | Tubería | — | LAB-09-905 → 900-SAN-001 | IC-343 |

**PC-E11-04-U03 · Estación de control y laboratorio** · LAB-608

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Red | — | E/S remotas al PLC local | IC-344 |
| sale ⇢ | Control y datos | PC-E11-04-U01 · Gestión de laboratorio y custodia [LIMS-09-903] | Red | — | Resultados del laboratorio de la sala de oro al LIMS | IC-345 |

**PC-E11-04-U04 · Puntos de muestreo** · LB-818-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Muestra | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | HD-812-P → LB-818-P | IC-386 |

#### PC-E11-05 · taller

**PC-E11-05-U01 · Taller y mantenimiento** · 900-WS-001

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

#### PC-E11-06 · sistemas de emergencia

**PC-E11-06-U01 · Transferencia de emergencia** · 900-ATS-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Control y datos | PC-E11-01-U04 · Celdas de media tensión [900-SG-001] | Cable / bandeja | — | 900-SG-001 → 900-ATS-001 | IC-298 |
| ⇢ entra | Energía eléctrica | PC-E11-06-U08 · Generador de emergencia [900-GEN-001] | Cable / bandeja | — | 900-GEN-001 → 900-ATS-001 | IC-354 |
| sale ⇢ | Energía eléctrica | PC-E11-02-U03 · Tablero general BT [900-MDB-001] | Cable / bandeja | — | 900-ATS-001 → 900-MDB-001 | IC-349 |

**PC-E11-06-U02 · Banco de baterías** · 900-BAT-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-06-U10 · UPS cargas críticas [900-UPS-001] | Cable / bandeja | — | 900-UPS-001 → 900-BAT-001 | IC-355 |

**PC-E11-06-U03 · Red incendio y detección** · 900-FH-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua contra incendio | PC-E11-06-U04 · Grupo bombeo incendio [900-FP-001] | Tubería | — | 900-FP-001 → 900-FH-001 (red de hidrantes) | IC-350 |

**PC-E11-06-U04 · Grupo bombeo incendio** · 900-FP-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua contra incendio | PC-E11-06-U07 · Reserva agua contra incendio [900-FW-001] | Tubería | — | 900-FW-001 → 900-FP-001 (succión de incendio) | IC-353 |
| sale ⇢ | Agua contra incendio | PC-E11-06-U03 · Red incendio y detección [900-FH-001] | Tubería | — | 900-FP-001 → 900-FH-001 (red de hidrantes) | IC-350 |

**PC-E11-06-U05 · Transferencia combustible** · 900-FP-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Combustible | PC-E11-06-U06 · Almacenamiento combustible [900-FU-001] | Tubería | — | 900-FU-001 → 900-FP-002 | IC-352 |
| sale ⇢ | Combustible | PC-E11-06-U08 · Generador de emergencia [900-GEN-001] | Tubería | — | 900-FP-002 → 900-GEN-001 | IC-351 |

**PC-E11-06-U06 · Almacenamiento combustible** · 900-FU-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Combustible | PC-E11-06-U05 · Transferencia combustible [900-FP-002] | Tubería | — | 900-FU-001 → 900-FP-002 | IC-352 |

**PC-E11-06-U07 · Reserva agua contra incendio** · 900-FW-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua cruda | Pozos de agua | Tubería | — | Troncal de agua cruda a la reserva contra incendio | IC-500 |
| sale ⇢ | Agua contra incendio | PC-E11-06-U04 · Grupo bombeo incendio [900-FP-001] | Tubería | — | 900-FW-001 → 900-FP-001 (succión de incendio) | IC-353 |

**PC-E11-06-U08 · Generador de emergencia** · 900-GEN-001 · CIL GE-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Combustible | PC-E11-06-U05 · Transferencia combustible [900-FP-002] | Tubería | — | 900-FP-002 → 900-GEN-001 | IC-351 |
| sale ⇢ | Energía eléctrica | PC-E11-06-U01 · Transferencia de emergencia [900-ATS-001] | Cable / bandeja | — | 900-GEN-001 → 900-ATS-001 | IC-354 |

**PC-E11-06-U09 · Iluminación normal y emergencia** · 900-LT-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | Alumbrado | Alimentador de fuerza | IC-323 |

**PC-E11-06-U10 · UPS cargas críticas** · 900-UPS-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Energía eléctrica | PC-E11-06-U02 · Banco de baterías [900-BAT-001] | Cable / bandeja | — | 900-UPS-001 → 900-BAT-001 | IC-355 |

**PC-E11-06-U11 · Protecciones, detección, ventilación** · SF-816-P · CIL SIS-701 · SIS-702 · SIS-703 · AP-701

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | colector Z08B → SF-816-P | IC-382 |
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 1-1/4"-FW-712-A1 + 1-1/4"-FW-713-A1 | Agua a la ducha y lavaojos SIS-702 · Gemelo CIL: Agua a la ducha y l… | IC-392 |

**PC-E11-06-U12 · Respaldo cargas críticas** · UPS-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U07 · Centro control motores [CCM-EL-101] | Cable / bandeja | — | Fuerza del edificio de elución | IC-337 |
| sale ⇢ | Control y datos | PC-E07-06-U01 · Tablero control [CP-301] | Tubería | — | UPS-101 → CP-301 (24 Vcc respaldada) | IC-356 |
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Tubería | — | UPS-101 → PLC-101 (24 Vcc respaldada) | IC-357 |

#### PC-E11-07 · Red de agua industrial

**PC-E11-07-U01 · Aporte y distribución** · TK-08-802

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E10-06-U03 · Tratamiento y segregación [WT-08-803] | Tubería | — | Agua conforme al tanque de agua de proceso · WT-08-803 → TK-08-802 (… | IC-272 |
| sale ⇢ | Agua de proceso | PC-E11-07-U03 · Bombeo de agua de proceso · PMP-801A [PMP-801A] | Tubería (succión) | — | Succión de la bomba de agua de proceso · TK-08-802 → PMP-801A | IC-362 |
| sale ⇢ | Agua de proceso | PC-E11-07-U04 · Bombeo de agua de proceso · PMP-801B [PMP-801B] | Tubería (succión) | — | Succión de la bomba de reserva · colector → PMP-801B | IC-363 |

**PC-E11-07-U02 · Medición y totalización por ramal** · FIT-801

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | HD-812-P → FIT-801 (caudalímetro en línea, SITRANS FMS500) | IC-383 |
| sale ⇢ | Control y datos | PC-E11-03-U03 · Instrumentación y control [IA-817-P] | Señal | — | Caudal de agua por ramal | IC-364 |

**PC-E11-07-U03 · Bombeo de agua de proceso · PMP-801A** · PMP-801A

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U01 · Aporte y distribución [TK-08-802] | Tubería (succión) | — | Succión de la bomba de agua de proceso · TK-08-802 → PMP-801A | IC-362 |
| sale ⇢ | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | Descarga al colector de agua de proceso (FIT-801 en línea) | IC-365 |

**PC-E11-07-U04 · Bombeo de agua de proceso · PMP-801B** · PMP-801B

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U01 · Aporte y distribución [TK-08-802] | Tubería (succión) | — | Succión de la bomba de reserva · colector → PMP-801B | IC-363 |
| sale ⇢ | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | Descarga al colector de agua de proceso (FIT-801 en línea) | IC-366 |

**PC-E11-07-U05 · Refrigeración común** · 900-CW-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | colector Z08B → 900-CW-001 | IC-384 |
| sale ⇢ | Agua de proceso | PC-E07-03-U05 · Sistema agua enfriamiento [CWS-101] | Tubería | — | 900-CW-001 → CWS-101 (agua fría DN65, 8,6 m³/h) | IC-367 |
| sale ⇢ | Condensado y purga | PC-E11-07-U06 · Drenajes servicios / condensados [900-DRN-001] | Tubería | — | 900-CW-001 → 900-DRN-001 (purga de concentración) | IC-368 |

**PC-E11-07-U06 · Drenajes servicios / condensados** · 900-DRN-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Condensado y purga | PC-E11-07-U05 · Refrigeración común [900-CW-001] | Tubería | — | 900-CW-001 → 900-DRN-001 (purga de concentración) | IC-368 |
| ⇢ entra | Condensado y purga | PC-E11-11-U06 · Recipiente aire comprimido [900-AR-001] | Tubería | — | 900-AR-001 → 900-DRN-001 (purga) | IC-446 |

**PC-E11-07-U07 · Bombas agua proceso · 900-PW-001** · 900-PW-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de servicio | PC-E11-07-U12 · Red de agua de servicios [900-SW-001] | Tubería (succión) | — | Colector de succión | IC-373 |
| sale ⇢ | Agua de servicio | Red de agua de servicio (racks y estaciones de manguera) | Tubería | — | Agua de servicio a planta (DN80) | IC-369 |

**PC-E11-07-U08 · Bombas agua proceso · 900-PW-002** · 900-PW-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de servicio | PC-E11-07-U12 · Red de agua de servicios [900-SW-001] | Tubería (succión) | — | Colector de succión | IC-374 |
| sale ⇢ | Agua de servicio | Red de agua de servicio (racks y estaciones de manguera) | Tubería | — | Agua de servicio a planta (DN80) | IC-370 |

**PC-E11-07-U09 · Bombas agua servicio PV · 900-PW-003** · 900-PW-003

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de servicio | PC-E11-07-U12 · Red de agua de servicios [900-SW-001] | Tubería (succión) | — | Colector de succión | IC-375 |
| sale ⇢ | Agua potable | PC-E11-04-U02 · Laboratorio central (interfaz) [LAB-09-905] | Tubería | — | Agua potable a Z09C (laboratorio y oficinas) | IC-371 |

**PC-E11-07-U10 · Bombas agua servicio PV · 900-PW-004** · 900-PW-004

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de servicio | PC-E11-07-U12 · Red de agua de servicios [900-SW-001] | Tubería (succión) | — | Colector de succión | IC-376 |
| sale ⇢ | Agua potable | PC-E11-04-U02 · Laboratorio central (interfaz) [LAB-09-905] | Tubería | — | Agua potable a Z09C (laboratorio y oficinas) | IC-372 |

**PC-E11-07-U11 · Agua sanitaria y efluente doméstico** · 900-SAN-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Efluente | PC-E11-04-U02 · Laboratorio central (interfaz) [LAB-09-905] | Tubería | — | LAB-09-905 → 900-SAN-001 | IC-343 |

**PC-E11-07-U12 · Red de agua de servicios** · 900-SW-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua cruda | Pozos de agua | Tubería | — | Pozos → troncal de agua cruda | IC-501 |
| sale ⇢ | Agua de servicio | PC-E11-07-U07 · Bombas agua proceso · 900-PW-001 [900-PW-001] | Tubería (succión) | — | Colector de succión | IC-373 |
| sale ⇢ | Agua de servicio | PC-E11-07-U08 · Bombas agua proceso · 900-PW-002 [900-PW-002] | Tubería (succión) | — | Colector de succión | IC-374 |
| sale ⇢ | Agua de servicio | PC-E11-07-U09 · Bombas agua servicio PV · 900-PW-003 [900-PW-003] | Tubería (succión) | — | Colector de succión | IC-375 |
| sale ⇢ | Agua de servicio | PC-E11-07-U10 · Bombas agua servicio PV · 900-PW-004 [900-PW-004] | Tubería (succión) | — | Colector de succión | IC-376 |

**PC-E11-07-U13 · Colectores y ramales** · HD-812-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U03 · Bombeo de agua de proceso · PMP-801A [PMP-801A] | Tubería | — | Descarga al colector de agua de proceso (FIT-801 en línea) | IC-365 |
| ⇢ entra | Agua de proceso | PC-E11-07-U04 · Bombeo de agua de proceso · PMP-801B [PMP-801B] | Tubería | — | Descarga al colector de agua de proceso (FIT-801 en línea) | IC-366 |
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | — | WP-811-P → agua fresca a reactivos (colector Z08B) | IC-402 |
| sale ⇢ | Agua de proceso | PC-E03-01-U01 · Molino 1 húmedo de rejilla [ML-02-204] | Tubería | M-201 | Agua de dilución a la alimentación del molino 1 | IC-377 |
| sale ⇢ | Agua de proceso | PC-E03-04-U01 · Cajón y acondicionamiento 1 [BX-02-201] | Tubería | M-201 | Agua al cajón 1 | IC-378 |
| sale ⇢ | Agua de proceso | PC-E03-04-U02 · Cajón y acondicionamiento 2 [BX-02-202] | Tubería | M-202 | Agua al cajón 2 | IC-379 |
| sale ⇢ | Agua de proceso | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Tubería | A-301 | Ajuste de densidad con FIT propio (FC-E03-002) | IC-380 |
| sale ⇢ | Agua de proceso | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Tubería | A-301 | Flauta de lavado por pulsos de la criba de desbaste | IC-381 |
| sale ⇢ | Agua de proceso | PC-E11-06-U11 · Protecciones, detección, ventilación [SF-816-P] | Tubería | — | colector Z08B → SF-816-P | IC-382 |
| sale ⇢ | Agua de proceso | PC-E11-07-U02 · Medición y totalización por ramal [FIT-801] | Tubería | — | HD-812-P → FIT-801 (caudalímetro en línea, SITRANS FMS500) | IC-383 |
| sale ⇢ | Agua de proceso | PC-E11-07-U05 · Refrigeración común [900-CW-001] | Tubería | — | colector Z08B → 900-CW-001 | IC-384 |
| sale ⇢ | Agua de sellos | PC-E11-07 · Red de agua industrial (registro funcional) | Tubería DN80 | M-201/M-202 | Patín de agua de sellos con filtro dúplex y booster (FC-E02-002) | IC-385 |
| sale ⇢ | Muestra | PC-E11-04-U04 · Puntos de muestreo [LB-818-P] | Tubería | — | HD-812-P → LB-818-P | IC-386 |

**PC-E11-07-U14 · Recepción agua de aporte** · RW-808-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | — | TK-809-P → RW-808-P (tratamiento de aporte) | IC-388 |
| sale ⇢ | Agua de proceso | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Tubería | — | RW-808-P → WT-810-P (agua tratada) | IC-387 |

**PC-E11-07-U15 · Depósito agua de aporte** · TK-809-P · CIL TK-FW

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | Límite de batería (pozos de agua) | Tubería | — | límite de batería → TK-809-P | IC-498 |
| sale ⇢ | Agua de proceso | PC-E11-07-U14 · Recepción agua de aporte [RW-808-P] | Tubería | — | TK-809-P → RW-808-P (tratamiento de aporte) | IC-388 |
| sale ⇢ | Agua fresca | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 400-FW-003-040-H1 | Agua fresca de lavado de línea y respaldo al eyector EJ-001 (R-035: … | IC-389 |
| sale ⇢ | Agua fresca | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | 400-FW-001-050-H1 + 400-FW-002-025-H1 | Colector de agua fresca del edificio de elución · Gemelo CIL: Agua d… | IC-390 |
| sale ⇢ | Agua fresca | PC-E08-06-U01 · Estación recuperación cátodos [WSH-EW-101] | Tubería | 400-FW-004-025-H1 | Agua de lavado de cátodos (sala de oro) | IC-391 |
| sale ⇢ | Agua fresca | PC-E11-06-U11 · Protecciones, detección, ventilación [SF-816-P] | Tubería | 1-1/4"-FW-712-A1 + 1-1/4"-FW-713-A1 | Agua a la ducha y lavaojos SIS-702 · Gemelo CIL: Agua a la ducha y l… | IC-392 |
| sale ⇢ | Agua fresca | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 2"-FW-701-A1 + 1-1/2"-FW-702-A1 | Colector de agua fresca del área de reactivos y ducha de emergencia … | IC-393 |
| sale ⇢ | Agua fresca | PC-E11-09-U19 · Tanque floculante A [800-FL-001] | Tubería | 1"-FW-710-A1 | Agua de preparación al tanque de floculante 218 | IC-394 |

**PC-E11-07-U16 · Bombas de red de proceso** · WP-811-P · CIL 504

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U17 · Depósito de distribución [WT-810-P] | Tubería | — | WT-810-P → succión WP-811-P | IC-405 |
| sale ⇢ | Agua de proceso | PC-E04-06-U01 · Criba de desbaste [SC-03-301] | Tubería | 300-PW-001-050-A1 | Agua de proceso a rociadores de 216-1 | IC-395 |
| sale ⇢ | Agua de proceso | PC-E05-06-U01 · Criba de seguridad de colas [SC-04-402] | Tubería | 300-PW-003-025-A1 | Agua de proceso a rociadores de 216-2 y manguera del dique | IC-396 |
| sale ⇢ | Agua de proceso | PC-E06-01-U01 · Criba de carbón cargado [SC-04-401] | Tubería | 300-PW-002-025-A1 | Agua de proceso a rociadores de 216-3 | IC-397 |
| sale ⇢ | Agua de proceso | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | 300-GW-002-025-A1 | Agua de sello a bomba de carbón de 216-3 | IC-398 |
| sale ⇢ | Agua de proceso | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Tubería | 500-PW-001-025-H1 | Agua de reposición del tanque de temple | IC-399 |
| sale ⇢ | Agua de proceso | PC-E09-03-U01 · Clasificador carbón regenerado [SCR-CAR-201] | Tubería | 500-PW-002-025-H1 | Agua de rociado de la criba de finos FS-501 | IC-400 |
| sale ⇢ | Agua de proceso | PC-E09-06-U02 · Acondicionamiento carbón fresco [TK-FRESH-101] | Tubería | 500-PW-003-025-H1 | Agua de atrición al tanque AT-901 | IC-401 |
| sale ⇢ | Agua de proceso | PC-E11-07-U13 · Colectores y ramales [HD-812-P] | Tubería | — | WP-811-P → agua fresca a reactivos (colector Z08B) | IC-402 |
| sale ⇢ | Agua de proceso | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería | 300-PW-004-025-A1 | Agua de preparación de la lechada de cal LS-301 | IC-403 |

**PC-E11-07-U17 · Depósito de distribución** · WT-810-P · CIL TK-PW

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E07-08-U01 · Bomba sumidero [P-SMP-101] | Tubería | 2"-WD-480-H1 | Descarga de la bomba del sumidero SU-401 al tanque de agua de proces… | IC-199 |
| ⇢ entra | Agua de proceso | PC-E09-05-U01 · Sumidero y bomba sumergible del área de regeneración… | Tubería | 500-WD-002-050-H1 | Retorno del sumidero SU-501 al tanque de agua de proceso | IC-230 |
| ⇢ entra | Agua de proceso | PC-E11-07-U14 · Recepción agua de aporte [RW-808-P] | Tubería | — | RW-808-P → WT-810-P (agua tratada) | IC-387 |
| sale ⇢ | Agua de proceso | PC-E06-03-U02 · Bomba de agua clarificada [P-RW-P] | Tubería | 3"-WC-415-C1 | Succión de 400-P-001A/B desde el tanque de agua de proceso TK-AP | IC-404 |
| sale ⇢ | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | — | WT-810-P → succión WP-811-P | IC-405 |

#### PC-E11-08 · ventilación

**PC-E11-08-U01 · Ventilación servicios** · 900-VE-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U02 · Alimentadores y bandejas [900-CAB-001] | Cable / bandeja | Ventilación | Alimentador de fuerza | IC-324 |

#### PC-E11-09 · gestión de reactivos segregada

**PC-E11-09-U01 · Preparación y distribución de reactivos** · RD-08-804

Sin interconexión propia. Paquete o agrupación: sus conexiones están en las unidades que agrupa.

**PC-E11-09-U02 · Distribución y dosificación a CIL** · DOS-401 · CIL LS-301

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E11-07-U16 · Bombas de red de proceso [WP-811-P] | Tubería | 300-PW-004-025-A1 | Agua de preparación de la lechada de cal LS-301 | IC-403 |
| ⇢ entra | Reactivo | PC-E11-09-U09 · Bomba dosificadora 02 [800-DB-002] | Tubería (anillo NaCN/cal) | NaCN/cal | NaCN a la distribución de CIL | IC-423 |
| ⇢ entra | Reactivo | PC-E11-09-U10 · Bomba dosificadora 03 [800-DB-003] | Tubería (cruce) | NaCN/cal | Reserva de 800-DB-002 | IC-425 |
| sale ⇢ | Cal (lechada) | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | 300-LM-001 + 300-LM-001-025-A1 | Lechada de cal (pH) · Gemelo CIL: Lechada de cal de LS-301 al tanque… | IC-408 |
| sale ⇢ | Reactivo | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | — | NaCN de refuerzo | IC-406 |
| sale ⇢ | Reactivo | PC-E05-01-U04 · Reactor CIL-04 [CIL-04] | Tubería | — | NaCN y cal de refuerzo | IC-407 |

**PC-E11-09-U03 · Recepción, almacenamiento y dosificación segregada de NaCN** · SYS-804 · CIL NA-701

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 1/2"-NA-706-D1 | NaOH de NA-701 al tanque 225 (pH > 11, evita HCN) | IC-409 |

**PC-E11-09-U04 · Preparación y dosificación de cal** · SYS-805 · CIL 214 · 215

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Cal (lechada) | PC-E11-09-U21 · Tanque preparación cal A [800-LM-001] | Tubería | — | 800-LM-001/002 → succión 800-LP-001A/B | IC-434 |
| ⇢ entra | Reactivo | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | — | DT-RQ-715-P → Z08B | IC-281 |
| sale ⇢ | Cal (lechada) | PC-E04-01-U05 · Pulmón y acondicionamiento [TK-03-300] | Tubería (anillo NaCN/cal) | NaCN/cal | Cal al tanque de acondicionamiento | IC-411 |
| sale ⇢ | Cal (lechada) | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | — | 800-LP-001A → anillo detox · 800-LP-001B → colector de descarga | IC-412 |
| sale ⇢ | Reactivo | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | — | Z08B → DT-RQ-715-P | IC-410 |

**PC-E11-09-U05 · Preparación y dosificación de floculante** · SYS-806

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E11-09-U20 · Tanque floculante B [800-FL-002] | Tubería | — | 800-PF-001 → 800-FL-002 | IC-414 |
| sale ⇢ | Solución de elución | PC-E11-09-U19 · Tanque floculante A [800-FL-001] | Tubería | — | 800-PF-001 → 800-FL-001/002 (solución 0,25 %) | IC-413 |

**PC-E11-09-U06 · Reactivos de elución y acondicionamiento** · SYS-807 · CIL NA-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E06-04-U03 · Bomba dosificadora de NaOH para la neutralización [4… | Tubería | — | NaOH 50 % a la dosificadora de neutralización | IC-415 |
| sale ⇢ | Reactivo | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | 1"-NA-452-S1 | NaOH 50 % del IBC de la estación NA-401 al tanque de eluyente 400-TK… | IC-416 |

**PC-E11-09-U07 · Tanque preparación NaCN** · 800-CN-001 · CIL 225

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 2"-FW-701-A1 + 1-1/2"-FW-702-A1 | Colector de agua fresca del área de reactivos y ducha de emergencia … | IC-393 |
| ⇢ entra | Reactivo | PC-E11-09-U03 · Recepción, almacenamiento y dosificación segregada d… | Tubería | 1/2"-NA-706-D1 | NaOH de NA-701 al tanque 225 (pH > 11, evita HCN) | IC-409 |
| ⇢ entra | Reactivo | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Tubería | 1/2"-CN-705-D1 | Recirculación de caudal mínimo al tanque 225 | IC-422 |
| ⇢ entra | Reactivo | PC-E11-09-U24 · Cubetos y drenajes químicos [CT-814-P] | Tubería | 1"-DR-708-A1 | Retorno de derrames del sumidero SU-701 al tanque 225 | IC-437 |
| sale ⇢ | Reactivo | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | 1"-CN-453-S1 | Solución de NaCN (≈ 25 %) del área 700 al tanque de eluyente 400-TK-… | IC-417 |
| sale ⇢ | Reactivo | PC-E11-09-U08 · Bomba dosificadora 01 [800-DB-001] | Tubería | 1"-CN-703-D1 | Succión de las bombas 226A/B desde el tanque de NaCN 225 | IC-418 |
| sale ⇢ | Reactivo | PC-E11-09-U24 · Cubetos y drenajes químicos [CT-814-P] | Tubería | 2"-DR-707-A1 | Drenaje del tanque 225 al sumidero del dique | IC-419 |

**PC-E11-09-U08 · Bomba dosificadora 01** · 800-DB-001 · CIL 226

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 1"-CN-703-D1 | Succión de las bombas 226A/B desde el tanque de NaCN 225 | IC-418 |
| sale ⇢ | Reactivo | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería (anillo NaCN/cal) | NaCN/cal | NaCN a la caja de PRE-01 | IC-420 |
| sale ⇢ | Reactivo | PC-E05-01-U01 · Reactor CIL-01 [CIL-01] | Tubería | 300-CN-001-025-D1 | Solución de NaCN 20 % a tanques CIL 1 y 2 | IC-421 |
| sale ⇢ | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 1/2"-CN-705-D1 | Recirculación de caudal mínimo al tanque 225 | IC-422 |

**PC-E11-09-U09 · Bomba dosificadora 02** · 800-DB-002 · CIL 219

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U19 · Tanque floculante A [800-FL-001] | Tubería | 1-1/2"-FL-709-E1 | Succión de las bombas 219A/B desde el tanque de floculante 218 | IC-433 |
| sale ⇢ | Reactivo | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería (anillo NaCN/cal) | NaCN/cal | NaCN a la distribución de CIL | IC-423 |

**PC-E11-09-U10 · Bomba dosificadora 03** · 800-DB-003

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería (cruce) | NaCN/cal | Reserva de 800-DB-001 | IC-424 |
| sale ⇢ | Reactivo | PC-E11-09-U02 · Distribución y dosificación a CIL [DOS-401] | Tubería (cruce) | NaCN/cal | Reserva de 800-DB-002 | IC-425 |

**PC-E11-09-U11 · Bomba dosificadora 04** · 800-DB-004

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | — | 800-DB-004 → NaCN de elución → TK-EL-101 | IC-426 |

**PC-E11-09-U12 · Bomba dosificadora 05** · 800-DB-005

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E10-06-U07 · Sistema reactivos detox [800-SO2-001] | Tubería | — | 800-SO2-001 → succión 800-DB-005/006 | IC-276 |
| sale ⇢ | Reactivo | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | — | Ramal → succión 800-DB-005 | IC-427 |

**PC-E11-09-U13 · Bomba dosificadora 06** · 800-DB-006

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E10-06-U07 · Sistema reactivos detox [800-SO2-001] | Tubería | — | 800-SO2-001 → 800-DB-006 | IC-277 |

**PC-E11-09-U14 · Bomba dosificadora 07** · 800-DB-007

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E11-09-U25 · Ramal de floculante [FL-714-P] | Tubería | — | 800-DB-007 → floculante a FL-714-P (Z07A) | IC-428 |

**PC-E11-09-U15 · Bomba dosificadora 08** · 800-DB-008

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E11-09-U25 · Ramal de floculante [FL-714-P] | Tubería | — | Reserva de 800-DB-007 (floculante) | IC-429 |

**PC-E11-09-U16 · Bomba dosificadora 09** · 800-DB-009

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | — | 800-DB-009 → NaOH → TK-EL-101 | IC-430 |

**PC-E11-09-U17 · Bomba dosificadora 10** · 800-DB-010

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Ácido | PC-E06-04-U09 · Almacenamiento segregado de servicio de lavado de ca… | Tubería | — | 800-DB-010 → HCl → TK-AW-ST-P (lavado ácido) | IC-431 |

**PC-E11-09-U18 · Bomba dosificadora 11** · 800-DB-011

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Reactivo | PC-E07-07-U02 · Tanque de solución eluyente [TK-EL-101] | Tubería | — | 800-DB-011 → antiincrustante → TK-EL-101 | IC-432 |

**PC-E11-09-U19 · Tanque floculante A** · 800-FL-001 · CIL 218

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua fresca | PC-E11-07-U15 · Depósito agua de aporte [TK-809-P] | Tubería | 1"-FW-710-A1 | Agua de preparación al tanque de floculante 218 | IC-394 |
| ⇢ entra | Solución de elución | PC-E11-09-U05 · Preparación y dosificación de floculante [SYS-806] | Tubería | — | 800-PF-001 → 800-FL-001/002 (solución 0,25 %) | IC-413 |
| sale ⇢ | Reactivo | PC-E11-09-U09 · Bomba dosificadora 02 [800-DB-002] | Tubería | 1-1/2"-FL-709-E1 | Succión de las bombas 219A/B desde el tanque de floculante 218 | IC-433 |

**PC-E11-09-U20 · Tanque floculante B** · 800-FL-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U05 · Preparación y dosificación de floculante [SYS-806] | Tubería | — | 800-PF-001 → 800-FL-002 | IC-414 |

**PC-E11-09-U21 · Tanque preparación cal A** · 800-LM-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Cal (lechada) | PC-E11-09-U04 · Preparación y dosificación de cal [SYS-805] | Tubería | — | 800-LM-001/002 → succión 800-LP-001A/B | IC-434 |

**PC-E11-09-U22 · Tanque preparación cal B** · 800-LM-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Cal (lechada) | PC-E10-06-U09 · Sistema de reactivos de tratamiento [DT-RQ-715-P] | Tubería | — | anillo detox → 800-LM-002 | IC-283 |

**PC-E11-09-U23 · Almacenamiento seguro reactivos** · 800-ST-001 · CIL ST-701

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Carbón | PC-E09-04-U01 · Monorriel de izaje de sacos de carbón de 1 t con pol… | Izaje (sacas de 1 t) | — | Almacén → monorriel → tolva de carbón nuevo | IC-435 |
| sale ⇢ | Ácido | PC-E06-04-U02 · Bomba dosificadora de HCl 32 % [400-P-003] | Tubería | 1"-HC-441-P1 | HCl 32 % del área 700 a la dosificadora 400-P-003 y de ella al tanqu… | IC-436 |

**PC-E11-09-U24 · Cubetos y drenajes químicos** · CT-814-P · CIL SU-701

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 2"-DR-707-A1 | Drenaje del tanque 225 al sumidero del dique | IC-419 |
| sale ⇢ | Drenajes y derrames | PC-E10-06-U12 · Retención no conforme [SV-815-P] | Tubería | — | CT-814-P → drenaje químico (válvula normalmente cerrada) → SV-815-P | IC-438 |
| sale ⇢ | Reactivo | PC-E11-09-U07 · Tanque preparación NaCN [800-CN-001] | Tubería | 1"-DR-708-A1 | Retorno de derrames del sumidero SU-701 al tanque 225 | IC-437 |

**PC-E11-09-U25 · Ramal de floculante** · FL-714-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Reactivo | PC-E11-09-U14 · Bomba dosificadora 07 [800-DB-007] | Tubería | — | 800-DB-007 → floculante a FL-714-P (Z07A) | IC-428 |
| ⇢ entra | Reactivo | PC-E11-09-U15 · Bomba dosificadora 08 [800-DB-008] | Tubería | — | Reserva de 800-DB-007 (floculante) | IC-429 |
| sale ⇢ | Reactivo | PC-E10-01-U02 · Espesador de relaves [700-TH-001] | Tubería | — | DME floc → 700-TH-001 | IC-439 |

#### PC-E11-10 · sistema de comunicaciones

**PC-E11-10-U01 · Red industrial y comunicaciones** · 900-NET-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E11-03-U05 · PLC/SCADA servicios [PLC-09-902] | Fibra | — | Red industrial de la planta | IC-440 |

#### PC-E11-11 · Aire de proceso, aire comprimido y O₂ (propuesta D-09)

**PC-E11-11-U01 · Compresor central, secador y pulmón de aire** · AIR-901

Sin interconexión propia. Paquete o agrupación: sus conexiones están en las unidades que agrupa.

**PC-E11-11-U02 · Sistema aire/O₂** · 800-O2-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U06 · Recipiente aire comprimido [900-AR-001] | Tubería | — | 900-AR-001 → 800-O2-001 | IC-447 |
| sale ⇢ | O₂ | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | — | Lazo de O₂ por tanque (FCV-341…345 y FIT-351…355) | IC-441 |
| sale ⇢ | O₂ | PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001 [900-BL-001] | Tubería | — | O₂ al 93 % (≈ 6 Nm³/h) con FCV y retención al aire de proceso de PRE… | IC-442 |

**PC-E11-11-U03 · Compresor de aire instrumental** · 900-AC-001 · CIL CA-801

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Aire comprimido / instrumentos | PC-E11-11-U09 · Secador de aire [900-DR-001] | Tubería | — | 900-AC-001 (G11) → 900-DR-001 | IC-444 |
| sale ⇢ | Aire de proceso | PC-E06-02-U01 · Tanque recepción/amortiguación [TK-CAR-101] | Tubería | 1"-AS-403-G1 | Aire de fluidización al cono de TK-001 (abre XV-404 al transferir) | IC-443 |

**PC-E11-11-U04 · Filtros, separadores y drenaje** · 900-AF-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U09 · Secador de aire [900-DR-001] | Tubería | — | 900-DR-001 → 900-AF-001 | IC-455 |
| sale ⇢ | Aire comprimido / instrumentos | PC-E11-11-U06 · Recipiente aire comprimido [900-AR-001] | Tubería | — | 900-AF-001 → 900-AR-001 | IC-445 |

**PC-E11-11-U05 · Colector aire instrumental** · 900-AH-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U06 · Recipiente aire comprimido [900-AR-001] | Tubería | — | 900-AR-001 → 900-AH-001 (colector de instrumentos) | IC-448 |

**PC-E11-11-U06 · Recipiente aire comprimido** · 900-AR-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U04 · Filtros, separadores y drenaje [900-AF-001] | Tubería | — | 900-AF-001 → 900-AR-001 | IC-445 |
| sale ⇢ | Aire comprimido / instrumentos | PC-E11-11-U02 · Sistema aire/O₂ [800-O2-001] | Tubería | — | 900-AR-001 → 800-O2-001 | IC-447 |
| sale ⇢ | Aire comprimido / instrumentos | PC-E11-11-U05 · Colector aire instrumental [900-AH-001] | Tubería | — | 900-AR-001 → 900-AH-001 (colector de instrumentos) | IC-448 |
| sale ⇢ | Condensado y purga | PC-E11-07-U06 · Drenajes servicios / condensados [900-DRN-001] | Tubería | — | 900-AR-001 → 900-DRN-001 (purga) | IC-446 |

**PC-E11-11-U07 · Sopladores aire proceso · 900-BL-001** · 900-BL-001 · CIL 222

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | O₂ | PC-E11-11-U02 · Sistema aire/O₂ [800-O2-001] | Tubería | — | O₂ al 93 % (≈ 6 Nm³/h) con FCV y retención al aire de proceso de PRE… | IC-442 |
| sale ⇢ | Aire de proceso | PC-E04-01-U01 · Reactor de cabecera [PRE-01] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-449 |
| sale ⇢ | Aire de proceso | PC-E04-01-U02 · Segundo reactor [PRE-02] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-450 |
| sale ⇢ | Aire de proceso | PC-E04-01-U03 · Tercer reactor [PRE-03] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-451 |
| sale ⇢ | Aire de proceso | PC-E04-01-U04 · Entrega del tren PRE a CIL [PRE-04] | Tubería (cabezal PRE) | Aire de proceso | Aire por el eje hueco del agitador | IC-452 |
| sale ⇢ | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | 300-AL-001-125-C1 + 300-AL-003-150-C1 | Descarga del soplador 222A al colector · Gemelo CIL: Colector de air… | IC-453 |

**PC-E11-11-U08 · Sopladores aire proceso · 900-BL-002** · 900-BL-002

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Energía eléctrica | PC-E11-02-U06 · Centro de control de motores [MCC-09-901] | Cable / bandeja | — | MCC-09-901 → 900-BL-002 | IC-331 |
| sale ⇢ | Aire de proceso | PC-E05-05-U04 · Paneles de válvulas y rotámetros de aire en la pasar… | Tubería | 300-AL-002-125-C1 | Descarga del soplador 222B (respaldo) al colector | IC-454 |

**PC-E11-11-U09 · Secador de aire** · 900-DR-001

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Aire comprimido / instrumentos | PC-E11-11-U03 · Compresor de aire instrumental [900-AC-001] | Tubería | — | 900-AC-001 (G11) → 900-DR-001 | IC-444 |
| sale ⇢ | Aire comprimido / instrumentos | PC-E11-11-U04 · Filtros, separadores y drenaje [900-AF-001] | Tubería | — | 900-DR-001 → 900-AF-001 | IC-455 |

**PC-E11-11-U10 · Compresor aire instrumentos** · CA-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Aire comprimido / instrumentos | PC-E06-03-U01 · Transferencia carbón cargado [P-CAR-101] | Tubería | — | CA-101 → colector de aire norte → P-CAR-101 | IC-456 |
| sale ⇢ | Aire comprimido / instrumentos | PC-E09-02-U01 · Tanque temple/enfriamiento [QUENCH-101] | Tubería | — | CA-101 → colector de aire sur (P-CAR-201, QUENCH-101) | IC-457 |

**PC-E11-11-U11 · Aire de servicio del filtro** · AIR-728-P

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

### PC-E12 · Acondicionamiento final y despacho (interfaz opcional)

#### PC-E12-01 · Horno

**PC-E12-01-U01 · Horno de fusión y colada** · FN-06-601

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-01-U04 · Crisol de fusión [CRU-604] | Manual | — | Crisol en el horno de fusión | IC-461 |
| ⇢ entra | Metal / doré | PC-E12-01-U06 · Estación de preparación de carga [MIX-603] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-463 |
| sale ⇢ | Gases y venteos | PC-E12-02-U05 · Campana de captación localizada [HOOD-607] | Tubería | — | FN-06-601 → HOOD-607 (humos de fusión) | IC-459 |
| sale ⇢ | Metal / doré | PC-E12-03-U01 · Moldes de lingote [MOL-605] | Colada | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-458 |
| sale ⇢ | Residuos | PC-E12-02-U02 · Recipientes segregados de residuos [BIN-606] | Manual | — | Escoria y residuos segregados | IC-460 |

**PC-E12-01-U02 · Paquete de fundición** · PK-06-302 · CIL 302

Sin interconexión propia. Paquete o agrupación: sus conexiones están en las unidades que agrupa.

**PC-E12-01-U03 · Recipientes inoxidables de manejo** · BAS-302-P

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

**PC-E12-01-U04 · Crisol de fusión** · CRU-604

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-01-U06 · Estación de preparación de carga [MIX-603] | Manual | — | Carga del crisol | IC-464 |
| sale ⇢ | Metal / doré | PC-E12-01-U01 · Horno de fusión y colada [FN-06-601] | Manual | — | Crisol en el horno de fusión | IC-461 |

**PC-E12-01-U05 · Acondicionamiento y secado** · DRY-601

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Lodo de oro | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-212 |
| sale ⇢ | Lodo de oro | PC-E12-01-U07 · Mufla SX2-25-13S [MUF-302-P] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-462 |

**PC-E12-01-U06 · Estación de preparación de carga** · MIX-603

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-04-U02 · Balanza de preparación [BAL-602] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-479 |
| sale ⇢ | Metal / doré | PC-E12-01-U01 · Horno de fusión y colada [FN-06-601] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-463 |
| sale ⇢ | Metal / doré | PC-E12-01-U04 · Crisol de fusión [CRU-604] | Manual | — | Carga del crisol | IC-464 |

**PC-E12-01-U07 · Mufla SX2-25-13S** · MUF-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Lodo de oro | PC-E12-01-U05 · Acondicionamiento y secado [DRY-601] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-462 |
| sale ⇢ | Gases y venteos | PC-E12-02-U07 · Extractor axial de mufla [VENT-AX-302-P] | Tubería | — | MUF-302-P → VENT-AX-302-P | IC-466 |
| sale ⇢ | Metal / doré | PC-E12-01-U08 · Recipientes para oro de mufla [POT-302-P] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-465 |

**PC-E12-01-U08 · Recipientes para oro de mufla** · POT-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-01-U07 · Mufla SX2-25-13S [MUF-302-P] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-465 |
| sale ⇢ | Metal / doré | PC-E12-04-U02 · Balanza de preparación [BAL-602] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-467 |

**PC-E12-01-U09 · Horno de inducción para doré** · IND-101

Sin interconexión propia. Alternativa fuera del caso base B-1; no tiene conexiones en B-1.

#### PC-E12-02 · extracción localizada

**PC-E12-02-U01 · Captación y extracción localizada** · EV-06-602

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E12-02-U05 · Campana de captación localizada [HOOD-607] | Tubería | — | HOOD-607 → EV-06-602 | IC-471 |
| ⇢ entra | Gases y venteos | PC-E12-06-U12 · Destiladores eléctricos [DST-101] | Tubería | — | DST-101 (tras carbón azufrado) → EV-06-602 | IC-497 |
| sale ⇢ | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | — | EV-06-602 → SC-102 | IC-468 |
| sale ⇢ | Residuos | PC-E12-02-U02 · Recipientes segregados de residuos [BIN-606] | Manual | — | Polvo y residuos de la captación | IC-469 |

**PC-E12-02-U02 · Recipientes segregados de residuos** · BIN-606

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Residuos | PC-E12-01-U01 · Horno de fusión y colada [FN-06-601] | Manual | — | Escoria y residuos segregados | IC-460 |
| ⇢ entra | Residuos | PC-E12-02-U01 · Captación y extracción localizada [EV-06-602] | Manual | — | Polvo y residuos de la captación | IC-469 |

**PC-E12-02-U03 · Ventilador del tren de extracción** · FAN-103

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | — | SC-102 → FAN-103 → chimenea | IC-474 |

**PC-E12-02-U04 · Instrumentación de emisiones y exposición** · GAS-609-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Medición | PC-E12-02-U05 · Campana de captación localizada [HOOD-607] | Instrumento en línea | — | Emisiones y exposición en la sala de oro | IC-473 |
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Red | — | E/S remotas al PLC local | IC-470 |

**PC-E12-02-U05 · Campana de captación localizada** · HOOD-607

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E12-01-U01 · Horno de fusión y colada [FN-06-601] | Tubería | — | FN-06-601 → HOOD-607 (humos de fusión) | IC-459 |
| sale ⇢ | Gases y venteos | PC-E12-02-U01 · Captación y extracción localizada [EV-06-602] | Tubería | — | HOOD-607 → EV-06-602 | IC-471 |
| sale ⇢ | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | 400-GV-003-300-P2 | Humos de la campana de fundición al lavador SCR-401 | IC-472 |
| sale ⇢ | Medición | PC-E12-02-U04 · Instrumentación de emisiones y exposición [GAS-609-P] | Instrumento en línea | — | Emisiones y exposición en la sala de oro | IC-473 |

**PC-E12-02-U06 · Depurador de gases** · SC-102 · CIL SCR-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | 4"-VG-450-P1 | Vapores de HCl de C-002 y de 400-TK-002 al lavador SCR-401 | IC-167 |
| ⇢ entra | Gases y venteos | PC-E12-02-U01 · Captación y extracción localizada [EV-06-602] | Tubería | — | EV-06-602 → SC-102 | IC-468 |
| ⇢ entra | Gases y venteos | PC-E12-02-U05 · Campana de captación localizada [HOOD-607] | Tubería | 400-GV-003-300-P2 | Humos de la campana de fundición al lavador SCR-401 | IC-472 |
| ⇢ entra | Gases y venteos | PC-E12-02-U08 · Extractor de titanio 4-72 [VENT-TI-302-P] | Tubería | — | VENT-TI-302-P → SC-102 | IC-476 |
| ⇢ entra | Gases y venteos | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | 400-GV-004-200-P2 | Gases ácidos del reactor de titanio al conducto del lavador | IC-486 |
| sale ⇢ | Condensado y purga | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Tubería | — | SC-102 → TKS-302-P | IC-475 |
| sale ⇢ | Gases y venteos | PC-E12-02-U03 · Ventilador del tren de extracción [FAN-103] | Tubería | — | SC-102 → FAN-103 → chimenea | IC-474 |

**PC-E12-02-U07 · Extractor axial de mufla** · VENT-AX-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E12-01-U07 · Mufla SX2-25-13S [MUF-302-P] | Tubería | — | MUF-302-P → VENT-AX-302-P | IC-466 |

**PC-E12-02-U08 · Extractor de titanio 4-72** · VENT-TI-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | — | VENT-TI-302-P → SC-102 | IC-476 |

#### PC-E12-03 · moldes

**PC-E12-03-U01 · Moldes de lingote** · MOL-605

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-01-U01 · Horno de fusión y colada [FN-06-601] | Colada | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-458 |
| sale ⇢ | Metal / doré | PC-E12-04-U01 · Balanza de doré [WIT-06-603] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-477 |

**PC-E12-03-U02 · Pinzas de crisol** · TONG-302-P

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

#### PC-E12-04 · báscula

**PC-E12-04-U01 · Balanza de doré** · WIT-06-603

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-03-U01 · Moldes de lingote [MOL-605] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-477 |
| sale ⇢ | Metal / doré | PC-E12-05-U02 · Interfaz de custodia de producto [VLT-101] | Custodia | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-478 |

**PC-E12-04-U02 · Balanza de preparación** · BAL-602

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-01-U08 · Recipientes para oro de mufla [POT-302-P] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-467 |
| sale ⇢ | Metal / doré | PC-E12-01-U06 · Estación de preparación de carga [MIX-603] | Manual | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-479 |

#### PC-E12-05 · bóveda

**PC-E12-05-U01 · Sistema de trazabilidad y registro audiovisual** · SEC-101 · CIL SEC-401

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Control y datos | PC-E07-06-U03 · PLC local de recuperación [PLC-101] | Red | — | E/S remotas al PLC local | IC-480 |

**PC-E12-05-U02 · Interfaz de custodia de producto** · VLT-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Metal / doré | PC-E12-04-U01 · Balanza de doré [WIT-06-603] | Custodia | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-478 |

#### PC-E12-06 · Refinación química (propuesta D-09)

**PC-E12-06-U01 · Equipo auxiliar de oxicorte** · OXA-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gas | PC-E12-06-U06 · Tanque pulmón de gas [T-GAS-302-P] | Tubería | — | T-GAS-302-P → OXA-302-P | IC-487 |

**PC-E12-06-U02 · Bombas resistentes a ácido** · P-AC-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Ácido | PC-E12-06-U07 · Tanques para ácido [TK-AC-302-P] | Tubería | — | TK-AC-302-P → P-AC-302-P | IC-488 |
| sale ⇢ | Ácido | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | — | P-AC-302-P → RG-302-P | IC-481 |

**PC-E12-06-U03 · Placas eléctricas** · PLT-302-P

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

**PC-E12-06-U04 · Bomba de titanio** · PTI-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Lodo de oro | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Tubería | 400-SL-002-040-P1 | Lodo filtrado a la bomba de titanio TYB6-15 | IC-213 |
| ⇢ entra | Ácido | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Tubería | — | TKS-302-P → PTI-302-P | IC-494 |
| sale ⇢ | Efluente | PC-E06-04-U08 · Lavado/acondicionamiento segregado [TK-AW-101] | Tubería | — | PTI-302-P → TK-AW-101 | IC-483 |
| sale ⇢ | Lodo de oro | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | 400-SL-003-040-P1 | Lodo de la bomba de titanio al reactor de titanio | IC-482 |

**PC-E12-06-U05 · Reactor revestido en titanio** · RG-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Gases y venteos | PC-E12-06-U10 · Grupo de inyección de agua para vacío [VAC-302-P] | Tubería | 400-VC-001-050-P1 | Vacío: grupo φ150 → tanque pulmón 316L → reactor (filtración al vacío) | IC-496 |
| ⇢ entra | Lodo de oro | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Bomba de titanio | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-214 |
| ⇢ entra | Lodo de oro | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | Tubería | 400-SL-003-040-P1 | Lodo de la bomba de titanio al reactor de titanio | IC-482 |
| ⇢ entra | Ácido | PC-E12-06-U02 · Bombas resistentes a ácido [P-AC-302-P] | Tubería | — | P-AC-302-P → RG-302-P | IC-481 |
| ⇢ entra | Ácido | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Tubería | 400-AC-005-025-P1 + 400-AC-006-025-P1 | Alimentación por gravedad del tanque elevado N.° 1 al reactor · Geme… | IC-492 |
| sale ⇢ | Gases y venteos | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | 400-GV-004-200-P2 | Gases ácidos del reactor de titanio al conducto del lavador | IC-486 |
| sale ⇢ | Lodo de oro | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Tubería | 400-SL-004-040-P1 | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-484 |
| sale ⇢ | Ácido | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Tubería | — | RG-302-P (descarga) → TKS-302-P | IC-485 |

**PC-E12-06-U06 · Tanque pulmón de gas** · T-GAS-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Gas | PC-E12-06-U01 · Equipo auxiliar de oxicorte [OXA-302-P] | Tubería | — | T-GAS-302-P → OXA-302-P | IC-487 |

**PC-E12-06-U07 · Tanques para ácido** · TK-AC-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Tubería | — | TKE-302-P → TK-AC-302-P (agua de dilución a HCl 10 %) | IC-491 |
| sale ⇢ | Ácido | PC-E12-06-U02 · Bombas resistentes a ácido [P-AC-302-P] | Tubería | — | TK-AC-302-P → P-AC-302-P | IC-488 |
| sale ⇢ | Ácido | PC-E12-06-U08 · Tanques elevados PPR [TKE-302-P] | Tubería | 400-AC-003-025-P1 + 400-AC-004-025-P1 | HNO₃ del tanque de 10 t al tanque elevado PPR 2 000 L (norte) · Geme… | IC-489 |

**PC-E12-06-U08 · Tanques elevados PPR** · TKE-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Ácido | PC-E12-06-U07 · Tanques para ácido [TK-AC-302-P] | Tubería | 400-AC-003-025-P1 + 400-AC-004-025-P1 | HNO₃ del tanque de 10 t al tanque elevado PPR 2 000 L (norte) · Geme… | IC-489 |
| sale ⇢ | Agua de proceso | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Tubería | — | TKE-302-P → FT-101 (agua de lavado por gravedad) | IC-490 |
| sale ⇢ | Agua de proceso | PC-E12-06-U07 · Tanques para ácido [TK-AC-302-P] | Tubería | — | TKE-302-P → TK-AC-302-P (agua de dilución a HCl 10 %) | IC-491 |
| sale ⇢ | Ácido | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | 400-AC-005-025-P1 + 400-AC-006-025-P1 | Alimentación por gravedad del tanque elevado N.° 1 al reactor · Geme… | IC-492 |

**PC-E12-06-U09 · Tanque inclinado PPR** · TKS-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Agua de proceso | PC-E12-06-U10 · Grupo de inyección de agua para vacío [VAC-302-P] | Tubería | — | VAC-302-P → TKS-302-P (filtrado y agua motriz) | IC-495 |
| ⇢ entra | Condensado y purga | PC-E12-02-U06 · Depurador de gases [SC-102] | Tubería | — | SC-102 → TKS-302-P | IC-475 |
| ⇢ entra | Lodo de oro | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | 400-SL-004-040-P1 | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-484 |
| ⇢ entra | Ácido | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | — | RG-302-P (descarga) → TKS-302-P | IC-485 |
| sale ⇢ | Lodo de oro | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Bomba de titanio | — | Ruta del producto catódico a doré (2,38 kg Au/d) con custodia en cad… | IC-493 |
| sale ⇢ | Ácido | PC-E12-06-U04 · Bomba de titanio [PTI-302-P] | Tubería | — | TKS-302-P → PTI-302-P | IC-494 |

**PC-E12-06-U10 · Grupo de inyección de agua para vacío** · VAC-302-P

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| ⇢ entra | Filtrado | PC-E08-05-U01 · Tanque filtro PPR de lodos [FT-101] | Tubería | — | FT-101 (filtrado) → VAC-302-P (vacío) | IC-215 |
| sale ⇢ | Agua de proceso | PC-E12-06-U09 · Tanque inclinado PPR [TKS-302-P] | Tubería | — | VAC-302-P → TKS-302-P (filtrado y agua motriz) | IC-495 |
| sale ⇢ | Gases y venteos | PC-E12-06-U05 · Reactor revestido en titanio [RG-302-P] | Tubería | 400-VC-001-050-P1 | Vacío: grupo φ150 → tanque pulmón 316L → reactor (filtración al vacío) | IC-496 |

**PC-E12-06-U11 · Utillaje y placas eléctricas de Etapa 06** · HER-302-P

Sin interconexión propia. Herramienta, edificio o utillaje: sin corriente de proceso.

**PC-E12-06-U12 · Destiladores eléctricos** · DST-101

| | Medio | Desde / hacia | Vía | Corriente o línea | Servicio | ID |
|---|---|---|---|---|---|---|
| sale ⇢ | Gases y venteos | PC-E12-02-U01 · Captación y extracción localizada [EV-06-602] | Tubería | — | DST-101 (tras carbón azufrado) → EV-06-602 | IC-497 |

## Unidades sin interconexión propia

| Unidad | Equipo | Motivo |
|---|---|---|
| PC-E02-04-U04 | Faja de retorno de sobretamaño a cónica (nueva) | Equivalente del gemelo CIL de un equipo que ya está en B-1; sus conexiones son las del equipo base. |
| PC-E02-04-U05 | Faja de alimentación al molino | Equivalente del gemelo CIL de un equipo que ya está en B-1; sus conexiones son las del equipo base. |
| PC-E02-04-U06 | Alimentador de faja (rechazo del trommel) | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E02-04-U07 | Faja de retorno de rechazo al molino | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E02-06-U02 | Colector de polvo de mangas (criba) | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E05-07-U06 | Paquete de transferencia y mallas | Herramienta, edificio o utillaje: sin corriente de proceso. |
| PC-E07-01-U03 | Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento | Disposición, soportes y aislamiento: sin corriente propia. |
| PC-E07-01-U04 | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución | Disposición, soportes y aislamiento: sin corriente propia. |
| PC-E10-02-U03 | Hidrociclón de variante | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E10-02-U04 | Criba de desaguado de variante | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E11-05-U01 | Taller y mantenimiento | Herramienta, edificio o utillaje: sin corriente de proceso. |
| PC-E11-09-U01 | Preparación y distribución de reactivos | Paquete o agrupación: sus conexiones están en las unidades que agrupa. |
| PC-E11-11-U01 | Compresor central, secador y pulmón de aire | Paquete o agrupación: sus conexiones están en las unidades que agrupa. |
| PC-E11-11-U11 | Aire de servicio del filtro | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E12-01-U02 | Paquete de fundición | Paquete o agrupación: sus conexiones están en las unidades que agrupa. |
| PC-E12-01-U03 | Recipientes inoxidables de manejo | Herramienta, edificio o utillaje: sin corriente de proceso. |
| PC-E12-01-U09 | Horno de inducción para doré | Alternativa fuera del caso base B-1; no tiene conexiones en B-1. |
| PC-E12-03-U02 | Pinzas de crisol | Herramienta, edificio o utillaje: sin corriente de proceso. |
| PC-E12-06-U03 | Placas eléctricas | Herramienta, edificio o utillaje: sin corriente de proceso. |
| PC-E12-06-U11 | Utillaje y placas eléctricas de Etapa 06 | Herramienta, edificio o utillaje: sin corriente de proceso. |

## Líneas del gemelo CIL que no entran en la lista

| Línea | Motivo |
|---|---|
| `300-SL-002-150-A1` | Retirada (D-02): iba al espesador de cabeza. En B-1 el pasante de la criba va a TK-03-300. |
| `300-SL-003-100-B1` | Retirada (D-02): descarga del espesador de cabeza. |
| `300-SL-004-080-B1` | Retirada (D-02): bombas 220 del espesador. En B-1 PRE-04 alimenta a CIL-01 por gravedad (P-304). |
| `300-OF-001-150-A1` | Retirada (D-02): rebose del espesador de cabeza. |
| `300-FL-001-025-E1` | Retirada (D-02): floculante al espesador de cabeza. El floculante de B-1 va al espesador de relaves 700-TH-001. |
| `300-GW-001-025-A1` | Retirada (D-02): agua de sello de las bombas 220 del espesador. |
| `300-SL-011-050-A1` | Retirada (D-02): iba al pozo del espesador. En B-1 el agua escurrida del contenedor de astillas va al sumidero de PRE → BX-301. |
| `300-SL-010-150-A1` | Retirada (D-02): bypass de la criba al pozo del espesador. |
| `1"-FW-711-A1` | Retirada (D-02): dilución secundaria del floculante en la línea 300-FL-001, que ya no existe. |

## Cómo se regenera

```
python3 tecnologia-prelix-cil/cierre/interconexiones/construir_interconexiones.py
python3 tecnologia-prelix-cil/cierre/interconexiones/escribir_documento.py
```

Las fuentes están en [`cierre/interconexiones/fuente/`](cierre/interconexiones/fuente/): la topología B-1 revisada (`topologia_b1.json`), los enlaces y etiquetas del PBO-500, las líneas del gemelo CIL, los alias de componentes y los extremos fijados a mano (`cil_extremos.json`). Una corrección se hace en esas fuentes, no en el CSV.

