# Unidades del gemelo digital por posición de activo PC

**Código:** PC-GD-UNI-001 · **Revisión:** R04 · 11-12-2026 · Prediseño, no apto para construcción.

**R04** aplica la revisión de interconexiones ([PC_INTERCONEXIONES_R00](PC_INTERCONEXIONES_R00.md)): (1) la tolva PC-E01-02 pasa a ser la tolva de recepción ROM FC-E01-001 (U01); la tolva de finos TF-001 queda como U02, dibujada dentro de FDR-201; (2) las fajas 110 y 202 del gemelo CIL quedan como equivalencias de CV-01-107 y de la correa de FDR-201 y no se dibujan; 205, 206 y DC-102 pasan a alternativa (ruta CIL); (3) PC-E04-06-U02 pasa a ser el contenedor de rechazo FC-E03-001 (≡ SK-301); (4) se agregan 7 unidades que completan el lazo de 8 tanques CIL (AGT-CIL-07/08, SCR-CIL-06/07, TR-CIL-06/07/08); (5) se corrige el modelo del pesómetro WIT-02-203; (6) 227B queda como PMP-404. R03 queda sustituida y se conserva.

**312 unidades.** Vínculos: 221 directa, 48 directa (confirmada a-09), 25 propuesta d-09, 9 directa (a-40), 7 directa (completa el lazo de 8 tanques), 2 directa (corregida en la revisión de interconexiones). CSV: [PC_GD_UNIDADES_R04.csv](PC_GD_UNIDADES_R04.csv).

| Etapa | Nombre | Posiciones PC | Unidades |
|---|---|---|---|
| PC-E01 | Recepción y alimentación | 5 | 8 |
| PC-E02 | Trituración y cribado | 6 | 14 |
| PC-E03 | Molienda y clasificación | 6 | 14 |
| PC-E04 | Prelixiviación PRELIX | 5 (+1 propuesta) | 14 |
| PC-E05 | Lixiviación y adsorción CIL | 8 | 41 |
| PC-E06 | Separación y preparación de carbón cargado | 5 | 17 |
| PC-E07 | Elución Zadra a presión controlada | 8 | 20 |
| PC-E08 | Electroobtención | 6 | 9 |
| PC-E09 | Regeneración y retorno de carbón | 7 | 14 |
| PC-E10 | Acondicionamiento de relaves y recuperación de agua | 8 | 35 |
| PC-E11 | Servicios transversales | 10 (+1 propuesta) | 91 |
| PC-E12 | Acondicionamiento final y despacho (interfaz opcional) | 5 (+1 propuesta) | 35 |
| | **Total** | **79** (+3 propuestas) | **312** |

## PC-E01 — Recepción y alimentación

### PC-E01-01 · Patio ROM (T27-E01-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-01-U01 | `cb70236d…` | Directa (A-40) | Pilas ROM por lote y acopio de emergencia (registro funcional del PBO-500) | TeleStacker 110' + 3 pilas ROM a 37° | 1 | ND | Registro funcional | FC-E01-002 / AU500-ACT-009 | ND |

### PC-E01-02 · tolva (T27-E01-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-02-U01 | `3daf4bc2…` | Directa (corregida en la revisión de interconexiones) | Tolva de recepción ROM con parrilla y rompedor de rocas | Fabricación local · boca 5,2 × 5,2 m, salida 1,25 × 1,25 m, ≈ 42 m³ (≈ 67 t), parrilla fija abertura 300 mm, revestimiento AR400 | 1 | 0 | Base B-1 | FC-E01-001 / AU500-ACT-008 | ND |
| PC-E01-02-U02 | `f06ef0e9…` | Directa (corregida en la revisión de interconexiones) | Tolva de finos de acero (forma parte del conjunto FDR-201) | Ø7 m · ~270 m³ (~430 t) | 1 | 0 | Base B-1 (parte de FDR-201) | FDR-201 / AU500-ACT-027 | TF-001 |

### PC-E01-03 · alimentador (T27-E01-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-03-U01 | `f8e277ac…` | Directa | Alimentador primario | CG980×1240 | 1 | 7,5 | Base B-1 | FE-01-101 / AU500-ACT-013 | 101 |
| PC-E01-03-U02 | `0390353f…` | Directa (confirmada A-09) | Alimentador de molienda y báscula de banda | Xinhai Belt Feeder 500 × 1000 | 1 + correa existente | 0,75 kW | Ampliado | FDR-201 / AU500-ACT-027 | 201 |

### PC-E01-04 · báscula (T27-E01-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-04-U01 | `10d8c12a…` | Directa | Báscula ROM | VTC221 · 21,3 × 3,35 m (70 × 11 ft) | 1 · 3 módulos · 8 celdas PDX | PV / NA | Base B-1 | WIT-01-001 / AU500-ACT-017 | ND |
| PC-E01-04-U02 | `cb7addce…` | Directa (confirmada A-09) | Pesómetro de alimentación | Siemens Milltronics MSI 7MH7122 (pesómetro de un rodillo) + integrador BW500 | 1 báscula + 1 integrador + 1 sensor de velocidad | 26 W (24 V DC) | Base B-1 | WIT-02-203 / AU500-ACT-035 | 203 |

### PC-E01-05 · Muestreador de alimentación (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-05-U01 | `4880f064…` | Directa | Muestreador de mineral | PV · modelo de suministro | 1 propuesta | PV / NA | Ampliado | SP-101 / AU500-ACT-016 | ND |

## PC-E02 — Trituración y cribado

### PC-E02-01 · Trituradora primaria (T27-E02-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-01-U01 | `1093875d…` | Directa | Trituradora primaria | PE400×600 | 1 | 30 | Base B-1 | CR-01-102 / AU500-ACT-001 | 102 |

### PC-E02-02 · trituradora secundaria (T27-E02-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-02-U01 | `342e4e19…` | Directa | Trituradora secundaria | PEX200×1000 | PV · alcance físico | 22 | Base B-1 | CR-01-103 / AU500-ACT-002 | 103 |
| PC-E02-02-U02 | `8bfe22f3…` | Directa (confirmada A-09) | Trituradora final con retorno | PYY100 · cámara C | 1 propuesta | 90 | Base B-1 | CR-01-104 / AU500-ACT-003 | 104 |

### PC-E02-03 · criba (T27-E02-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-03-U01 | `374e10cb…` | Directa | Criba vibratoria | 2YA1542 | 1 | 15 | Base B-1 | SC-01-105 / AU500-ACT-015 | 105 |

### PC-E02-04 · transportador (T27-E02-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-04-U01 | `89e6b557…` | Directa | Correa 106, tramo fresco SIM | TD75-6550 · expediente L = 40 m (C) · gemelo L ≈  | 1 posición · alcance por confirmar | 15 | Base B-1 | CV-01-106 / AU500-ACT-004 | 106 |
| PC-E02-04-U02 | `bffceeb5…` | Directa | Correa 107, retorno SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 45 m | 2,2 | Base B-1 | CV-01-107 / AU500-ACT-005 | 107 |
| PC-E02-04-U03 | `010c6720…` | Directa | Correa 108, producto SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 58 m | 4 | Base B-1 | CV-01-108 / AU500-ACT-006 | 108 |
| PC-E02-04-U04 | `820f2348…` | Directa | Faja de retorno de sobretamaño a cónica (nueva) | TD75-6550 (P) · L ≈ 34,5 m, 1,7° | 1 | 11 | Equivalente CIL de CV-01-107 (no se dibuja) | ND / ND | 110 |
| PC-E02-04-U05 | `4ea34c18…` | Directa (confirmada A-09) | Faja de alimentación al molino | TD75-6550 · L = 15 m | 1 | 5.5 | Equivalente CIL de la correa B500 de FDR-201 (no se dibuja) | ND / ND | 202 |
| PC-E02-04-U06 | `23dbb161…` | Directa (confirmada A-09) | Alimentador de faja (rechazo del trommel) | PG500×2500 | 1 | 2.2 | Alternativa (ruta CIL) | ND / ND | 205 |
| PC-E02-04-U07 | `183596f6…` | Directa (confirmada A-09) | Faja de retorno de rechazo al molino | TD75-5050 · L = 12 m | 1 | 3 | Alternativa (ruta CIL) | ND / ND | 206 |

### PC-E02-05 · detector de metales (T27-E02-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-05-U01 | `f268d74c…` | Directa | Separador magnético | RCDB-6 | 1 conjunto | 1,6 | Base B-1 | MG-01-109 / AU500-ACT-014 | 109 |

### PC-E02-06 · Colector de polvo (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-06-U01 | `da90e916…` | Directa | Captación de polvo | Propuesto · ~12 000 m³/h | 1 paquete | 15 | Ampliado | DC-101 / AU500-ACT-007 | DC-101 |
| PC-E02-06-U02 | `6dbf2393…` | Directa | Colector de polvo de mangas (criba) | Propuesto · ~8 000 m³/h | 1 | 11 | Alternativa (ruta CIL) | ND / ND | DC-102 |

## PC-E03 — Molienda y clasificación

### PC-E03-01 · Molino (T27-E03-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-01-U01 | `ee1016ec…` | Directa | Molino 1 húmedo de rejilla | MQGg2430 | 1 base, número por simulación | 280 | Base B-1 | ML-02-204 / AU500-ACT-028 | 204 |
| PC-E03-01-U02 | `27cbb726…` | Directa | Molino 2 húmedo de rebose | MQYg2430 | PV · alcance físico | 280 | Base B-1 | ML-02-210 / AU500-ACT-029 | 210 |

### PC-E03-02 · hidrociclones (T27-E03-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-02-U01 | `6c3094d7…` | Directa | Hidrociclón 1 | XCII Φ450 | 1 conjunto | PV / NA | Base B-1 | CY-02-209 / AU500-ACT-020 | 209 |
| PC-E03-02-U02 | `37c42df0…` | Directa | Hidrociclón 2 | XCII Φ450 | PV · alcance físico | PV / NA | Base B-1 | CY-02-213 / AU500-ACT-021 | 213 |
| PC-E03-02-U03 | `d41eb010…` | Directa | Cajón colector del rebose de ciclones 213 (inicio de S11) | Acero revestido · 0,6 × 1,0 m | 1 | 0 | Solo gemelo CIL | ND / ND | OB-213 |

### PC-E03-03 · bomba de pulpa (T27-E03-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-03-U01 | `3b449e58…` | Directa | Bomba de clasificación 1 | XPA100/100 · 95 m³/h · 1+1 | PV · alcance físico | 30 | Base B-1 | PU-02-207 / AU500-ACT-032 | 207 |
| PC-E03-03-U02 | `4c941d64…` | Directa | Bomba de clasificación 2 | XPA150/125 · 130 m³/h · 1+1 | PV · alcance físico | 37 | Base B-1 | PU-02-211 / AU500-ACT-033 | 211 |
| PC-E03-03-U03 | `643a210d…` | Directa | Bombas de alimentación a ciclones · PMP-201A | Xinhai XPA 50/50 · 725 × 482 × 491 mm · 156 kg | 1 (reserva instalada) | 7,5 kW | Ampliado | PMP-201A / AU500-ACT-030 | ND |
| PC-E03-03-U04 | `292f5b11…` | Directa | Bombas de alimentación a ciclones · PMP-201B | Xinhai XPA 80/80 · 915 × 590 × 595 mm · 326 kg | 1 (reserva instalada) | 15 kW | Ampliado | PMP-201B / AU500-ACT-031 | ND |

### PC-E03-04 · sumidero (T27-E03-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-04-U01 | `6487f5a7…` | Directa (confirmada A-09) | Cajón y acondicionamiento 1 | PV · modelo de suministro | 1 | PV / NA | Base B-1 | BX-02-201 / AU500-ACT-018 | ND |
| PC-E03-04-U02 | `f945d477…` | Directa (confirmada A-09) | Cajón y acondicionamiento 2 | PV · modelo de suministro | 1 | PV / NA | Base B-1 | BX-02-202 / AU500-ACT-019 | ND |
| PC-E03-04-U03 | `d875c06d…` | Directa | Bomba sumergible de sumidero (nave de molienda) | 40PV-SP · 1+1 | 2 | 5.5 | Solo gemelo CIL | ND / ND | 227A |

### PC-E03-05 · instrumentación de densidad (T27-E03-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-05-U01 | `e9a04f6f…` | Directa (A-40) | Medición de caudal y densidad de clasificación (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E02-003 / AU500-ACT-024 | ND |

### PC-E03-06 · Muestreador de rebose (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-06-U01 | `5351b79e…` | Directa | Muestreador de rebose fino | PV · modelo de suministro | 1 punto | PV / NA | Ampliado | SP-201 / AU500-ACT-034 | ND |

## PC-E04 — Prelixiviación PRELIX

### PC-E04-01 · Reactores de acondicionamiento (T27-E04-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-01-U01 | `505a5290…` | Directa | Reactor de cabecera | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-01 / AU500-ACT-045 | PL-1 |
| PC-E04-01-U02 | `4d7db1c2…` | Directa | Segundo reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-02 / AU500-ACT-046 | PL-2 |
| PC-E04-01-U03 | `29349733…` | Directa | Tercer reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-03 / AU500-ACT-047 | ND |
| PC-E04-01-U04 | `87cdbd8c…` | Directa | Entrega del tren PRE a CIL | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-04 / AU500-ACT-048 | ND |
| PC-E04-01-U05 | `2e1fcae1…` | Directa | Pulmón y acondicionamiento | Xinhai GBJ-3500×3500 · tanque de agitación de alta eficiencia (conjunto: tanque + tubo de aspiración + deflectores) · 31 m³ | 1 propuesto | — (los 22 kW del conjunto son de AGT-301) | Base B-1 | TK-03-300 / AU500-ACT-052 | ND |
| PC-E04-01-U06 | `194183b8…` | Directa | Agitador de acondicionamiento | Xinhai GBJ-3500×3500 (accionamiento del conjunto TK-03-300) | 1 (mismo conjunto que TK-03-300) | 22 kW (Y225M-8) | Ampliado | AGT-301 / AU500-ACT-036 | ND |
| PC-E04-01-U07 | `3ba49f14…` | Directa (confirmada A-09) | Cajón de transferencia | Cajón a medida 1,2 × 1,2 × 2,03 m con forro de caucho (referencia Metso Sala VT200/VT250) | 1 | NA | Ampliado | BX-301 / AU500-ACT-037 | ND |

### PC-E04-02 · instrumentación (T27-E04-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-02-U01 | `2023197e…` | Directa (A-40) | Densimetría y alimentación A-301 de PRELIX (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E03-002 / AU500-ACT-039 | ND |
| PC-E04-02-U02 | `f85a178b…` | Directa (A-40) | Instrumentación y protecciones de PRELIX (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E03-005 / AU500-ACT-042 | ND |

### PC-E04-03 · contención (T27-E04-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-03-U01 | `c23117ce…` | Directa (A-40) | Contención secundaria del tren PRELIX (muro y losa con pendiente a sumidero) | Diseño paramétrico PC · dimensiones por ingeniería | 1 | ND | Diseño PC | ND / ND | ND |

### PC-E04-04 · Sistema de monitoreo ambiental (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-04-U01 | `9f7d82fe…` | Directa (A-40) | Estación de monitoreo ambiental de PRELIX (HCN, viento, polvo) | Diseño paramétrico PC · instrumentos por especificar | 1 | ND | Diseño PC | ND / ND | ND |

### PC-E04-05 · muestreador de pulpa (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-05-U01 | `b65f83fc…` | Directa | Puntos de muestreo de rechazo y alimentación CIL | Multotec · muestreador primario de canaleta de corte transversal (linear cross-cut) sobre P-304 · abertura 30 mm · 0,40 m/s | 2 puntos | 0,37 kW (motorreductor del carro, V con Multotec) | Ampliado | SP-301 / AU500-ACT-050 | SP-301 |

### PC-E04-06 · Criba de desbaste y manejo de rechazo (propuesta D-09) (Propuesta D-09)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-06-U01 | `0425d6e7…` | Propuesta D-09 | Criba de desbaste | Xinhai DZS1225 · criba vibratoria lineal 1,25 × 2,5 m, paño 0,8 mm (se descarta la DZS0918 de la ficha por carga, TQ-03) | 1 | 1,1 kW (YZU-16-6, catálogo; por motor o total: V) | Base B-1 | SC-03-301 / AU500-ACT-049 | 216-1 |
| PC-E04-06-U02 | `3cc2d97d…` | Propuesta D-09 | Rechazo, captación y manejo de desbaste (contenedor de astillas) | Contenedor basculante 3 m³ ×2 (1 en uso, 1 de recambio) · celdas de carga | 2 | 1.5 | Base B-1 | FC-E03-001 / AU500-ACT-038 | SK-301 |

## PC-E05 — Lixiviación y adsorción CIL

### PC-E05-01 · Reactores CIL (T27-E05-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-01-U01 | `3d655326…` | Directa | Reactor CIL-01 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-01) | Base B-1 | CIL-01 / AU500-ACT-061 | 221-1 |
| PC-E05-01-U02 | `14dce00a…` | Directa | Reactor CIL-02 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-02) | Base B-1 | CIL-02 / AU500-ACT-062 | 221-2 |
| PC-E05-01-U03 | `036561af…` | Directa | Reactor CIL-03 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-03) | Base B-1 | CIL-03 / AU500-ACT-063 | 221-3 |
| PC-E05-01-U04 | `17695e56…` | Directa | Reactor CIL-04 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-04) | Base B-1 | CIL-04 / AU500-ACT-064 | 221-4 |
| PC-E05-01-U05 | `86141df3…` | Directa | Reactor CIL-05 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-05) | Base B-1 | CIL-05 / AU500-ACT-065 | 221-5 |
| PC-E05-01-U06 | `0155af52…` | Directa | Reactor CIL-06 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-06) | Base B-1 | CIL-06 / AU500-ACT-066 | ND |
| PC-E05-01-U07 | `07665c33…` | Directa | Reactor CIL-07 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-07) | Base B-1 | CIL-07 / AU500-ACT-067 | ND |
| PC-E05-01-U08 | `4d51d7b1…` | Directa | Reactor CIL-08 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-08) | Base B-1 | CIL-08 / AU500-ACT-068 | ND |

### PC-E05-02 · agitadores (T27-E05-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-02-U01 | `6b7a6c3e…` | Directa | Agitadores de reactores · AGT-CIL-01 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-01 / AU500-ACT-053 | ND |
| PC-E05-02-U02 | `f40a1d32…` | Directa | Agitadores de reactores · AGT-CIL-02 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-02 / AU500-ACT-054 | ND |
| PC-E05-02-U03 | `857e0fa3…` | Directa | Agitadores de reactores · AGT-CIL-03 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-03 / AU500-ACT-055 | ND |
| PC-E05-02-U04 | `33025832…` | Directa | Agitadores de reactores · AGT-CIL-04 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-04 / AU500-ACT-056 | ND |
| PC-E05-02-U05 | `78007aef…` | Directa | Agitadores de reactores · AGT-CIL-05 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-05 / AU500-ACT-057 | ND |
| PC-E05-02-U06 | `f148a127…` | Directa | Agitadores de reactores · AGT-CIL-06 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-06 / AU500-ACT-058 | ND |
| PC-E05-02-U07 | `d07741cc…` | Directa (completa el lazo de 8 tanques) | Agitadores de reactores · AGT-CIL-07 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 (sin registro AU500) | AGT-CIL-07 / ND | ND |
| PC-E05-02-U08 | `8b69f5d8…` | Directa (completa el lazo de 8 tanques) | Agitadores de reactores · AGT-CIL-08 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 (sin registro AU500) | AGT-CIL-08 / ND | ND |

### PC-E05-03 · cribas interetapa (T27-E05-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-03-U01 | `f540dbd5…` | Directa | Cribas de transferencia interetapa · SCR-CIL-01 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-01 / AU500-ACT-085 | 223 |
| PC-E05-03-U02 | `a44730ca…` | Directa | Cribas de transferencia interetapa · SCR-CIL-02 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-02 / AU500-ACT-086 | ND |
| PC-E05-03-U03 | `2542e769…` | Directa | Cribas de transferencia interetapa · SCR-CIL-03 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-03 / AU500-ACT-087 | ND |
| PC-E05-03-U04 | `dae93e28…` | Directa | Cribas de transferencia interetapa · SCR-CIL-04 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-04 / AU500-ACT-088 | ND |
| PC-E05-03-U05 | `07c82957…` | Directa | Cribas de transferencia interetapa · SCR-CIL-05 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-05 / AU500-ACT-089 | ND |
| PC-E05-03-U06 | `1b4f1bc1…` | Directa (completa el lazo de 8 tanques) | Cribas de transferencia interetapa · SCR-CIL-06 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 (sin registro AU500) | SCR-CIL-06 / ND | ND |
| PC-E05-03-U07 | `348eea2d…` | Directa (completa el lazo de 8 tanques) | Cribas de transferencia interetapa · SCR-CIL-07 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 (sin registro AU500) | SCR-CIL-07 / ND | ND |

### PC-E05-04 · bombas (T27-E05-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-04-U01 | `6da44255…` | Directa (confirmada A-09) | Bombas de transferencia o bajo flujo · PMP-301A | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · servicio de P-300 | 1 posición · alcance por confirmar | 7,5 kW con VFD (3,1 kW al eje) | Ampliado | PMP-301A / AU500-ACT-043 | ND |
| PC-E05-04-U02 | `cdeebb04…` | Directa (confirmada A-09) | Bombas de transferencia o bajo flujo · PMP-301B | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · reserva idéntica de PMP-301A | 1 posición · alcance por confirmar | 7,5 kW con VFD (reserva, 3,1 kW al eje en servicio) | Ampliado | PMP-301B / AU500-ACT-044 | ND |
| PC-E05-04-U03 | `d3fa0b2d…` | Directa | Bomba sumergible de sumidero (muro de contención CIL) | 40PV-SP | 1 | 5.5 | Solo gemelo CIL | PMP-404 / ND | 227B |

### PC-E05-05 · instrumentación (T27-E05-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-05-U01 | `45b53ee7…` | Directa | Caseta de analizadores del tanque CIL 1 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | ND / ND | AP-301 |
| PC-E05-05-U02 | `7a24bb42…` | Directa | Caseta de analizadores del tanque CIL 3 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | ND / ND | AP-303 |
| PC-E05-05-U03 | `c99c851a…` | Directa | Caseta de analizadores del tanque CIL 5 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | ND / ND | AP-305 |
| PC-E05-05-U04 | `1024cafe…` | Directa | Paneles de válvulas y rotámetros de aire en la pasarela (5 un., uno por tanque) | Montaje en obra · rotámetro de vidrio DN50 (0–300 Nm³/h) y DN25 (0–100 Nm³/h) · FCV-341…345 y FIT-351…355 para el lazo de O₂ (R-119) | 5 | 0 | Solo gemelo CIL | ND / ND | PA-301 |

### PC-E05-06 · Criba de seguridad de carbón (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-06-U01 | `aa6fd287…` | Directa | Criba de seguridad de colas | DZS0918 · big-bag 1 m³ · pórtico 1 t | 1 | 0.75 | Base B-1 | SC-04-402 / AU500-ACT-083 | 216-2 |

### PC-E05-07 · sistema de transferencia de carbón (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-07-U01 | `fa943845…` | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-01 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-01 / AU500-ACT-097 | 224 |
| PC-E05-07-U02 | `7747988e…` | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-02 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-02 / AU500-ACT-098 | ND |
| PC-E05-07-U03 | `0d7a8693…` | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-03 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-03 / AU500-ACT-099 | ND |
| PC-E05-07-U04 | `ecc0d6f7…` | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-04 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-04 / AU500-ACT-100 | ND |
| PC-E05-07-U05 | `20d11abc…` | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-05 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-05 / AU500-ACT-101 | ND |
| PC-E05-07-U06 | `aea1599c…` | Directa | Paquete de transferencia y mallas | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | CT-04-403 / AU500-ACT-069 | ND |
| PC-E05-07-U07 | `7c1f0a1e…` | Directa (completa el lazo de 8 tanques) | Air-lift, eductores o bombas de carbón · TR-CIL-06 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 (sin registro AU500) | TR-CIL-06 / ND | ND |
| PC-E05-07-U08 | `4187a233…` | Directa (completa el lazo de 8 tanques) | Air-lift, eductores o bombas de carbón · TR-CIL-07 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 (sin registro AU500) | TR-CIL-07 / ND | ND |
| PC-E05-07-U09 | `d3fc66fd…` | Directa (completa el lazo de 8 tanques) | Air-lift, eductores o bombas de carbón · TR-CIL-08 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 (sin registro AU500) | TR-CIL-08 / ND | ND |

### PC-E05-08 · muestreador de pulpa (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-08-U01 | `c5e633cf…` | Directa (A-40) | Muestreo de pulpa y finos del tren CIL (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E04-002 / AU500-ACT-078 | ND |

## PC-E06 — Separación y preparación de carbón cargado

### PC-E06-01 · Criba de recuperación (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-01-U01 | `7416016c…` | Directa | Criba de carbón cargado | DZS0918 | 2 servicios | 0.75 | Base B-1 | SC-04-401 / AU500-ACT-082 | 216-3 |

### PC-E06-02 · recipiente de carbón cargado (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-02-U01 | `92f803d5…` | Directa | Tanque recepción/amortiguación | Incluido en XH-1000 · plano AU500-400-PRO-DTI-001 | PV · alcance físico | 1.5 | Corresp. histórica | TK-CAR-101 / AU500-ACT-144 | TK-001 |
| PC-E06-02-U02 | `4769c452…` | Directa (confirmada A-09) | Pesaje de lote | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | WIT-CAR-101 / AU500-ACT-152 | ND |

### PC-E06-03 · sistema de transferencia (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-03-U01 | `9ea8c24d…` | Directa | Transferencia carbón cargado | Propuesto · 80 mm paso libre · 25 m³/h · H ≈ 12 m · 4 kW con variador | PV · alcance físico | 4 | Corresp. histórica | P-CAR-101 / AU500-ACT-127 | P-216 |
| PC-E06-03-U02 | `e0b3f3a5…` | Directa (confirmada A-09) | Bomba de agua clarificada | Propuesto · centrífugas 20 m³/h · 30 m · 5,5 kW c/u · DTI-001 | PV · alcance físico | 5.5 | Corresp. histórica | P-RW-P / AU500-ACT-130 | P-001 |

### PC-E06-04 · módulo de lavado de carbón segregado (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-04-U01 | `b1758cb0…` | Directa | Lavado y enjuague segregados | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | WS-05-501 / AU500-ACT-153 | ND |
| PC-E06-04-U02 | `2bb55a81…` | Directa | Bomba dosificadora de HCl 32 % | Propuesto · diafragma PTFE · cabezal PVDF · 200 L/h · 6 bar · 0,37 kW | 1 | 0.37 | Solo gemelo CIL | ND / ND | 400-P-003 |
| PC-E06-04-U03 | `bb2e9490…` | Directa | Bomba dosificadora de NaOH para la neutralización | Propuesto · diafragma · cabezal PP · 300 L/h · 0,37 kW (R-116) | 1 | 0.37 | Solo gemelo CIL | ND / ND | 400-P-004 |
| PC-E06-04-U04 | `fabb93b0…` | Directa | Bomba vertical de descarga del agua neutralizada | Propuesto · vertical en voladizo, sin cojinete sumergido · PP · 10 m³/h · 20 m · 3 kW | 1 | 3 | Solo gemelo CIL | ND / ND | 400-P-005 |
| PC-E06-04-U05 | `f711baad…` | Directa | Tanque de neutralización del lavado ácido con agitador | Propuesto · Ø2,2 × 2,4 m · 9,1 m³ brutos / 8 m³ útiles · PP-H · agitador 2,2 kW · en fosa | 1 | 2.2 | Solo gemelo CIL | ND / ND | 400-TK-003 |
| PC-E06-04-U06 | `1fc0084f…` | Directa | Instrumentación y control del lavado ácido (E/S remotas) | Propuesto · tablero de E/S remotas en el PLC del XH-1000 (RT-001) · 24 V CC · aire de instrumentos | 1 | 0.5 | Solo gemelo CIL | ND / ND | RIO-401 |
| PC-E06-04-U07 | `e1c9a748…` | Directa | Transferencia de servicio de lavado | Propuesto · PVDF · 6 m³/h · 15 m · 1,5 kW c/u (R-116) | PV · alcance físico | 1.5 | Corresp. histórica | P-AW-101 / AU500-ACT-126 | 400-P-002 |
| PC-E06-04-U08 | `930d91b1…` | Directa | Lavado/acondicionamiento segregado | Propuesto · Ø1,2 × 3,5 m T/T · 4 m³ · PRFV viniléster · ≈ 1 t de carbón por lote | PV · alcance físico | ND | Corresp. histórica | TK-AW-101 / AU500-ACT-141 | C-002 |
| PC-E06-04-U09 | `40a2c512…` | Directa | Almacenamiento segregado de servicio de lavado de carbón | Propuesto · Ø1,7 × 2,8 m · 6,4 m³ brutos (6 m³ nominales) · PP-H | PV · alcance físico | ND | Corresp. histórica | TK-AW-ST-P / AU500-ACT-142 | TK-002 |
| PC-E06-04-U10 | `90bf9b19…` | Directa (confirmada A-09) | Agua de enjuague | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | TK-RW-101 / AU500-ACT-150 | ND |

### PC-E06-05 · contención (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-05-U01 | `f4c430f9…` | Directa | Pisos antiácidos, canaletas y sumideros del lavado ácido y de la sala química | Propuesto · viniléster (dique) y epoxi-novolac (salas) · canaleta G29 de PRFV con rejilla | 1 | 0 | Solo gemelo CIL | ND / ND | PA-401 |
| PC-E06-05-U02 | `ee770680…` | Directa | Sumidero contenido | Propuesto · fosa 0,45 × 0,45 × 0,8 m · bomba vertical de PP 0,75 kW · ≈ 3 m³/h a 12 m | 1 conjunto | 0.75 | Corresp. histórica | SMP-P0-01 / AU500-ACT-140 | SU-402 |

## PC-E07 — Elución Zadra a presión controlada

### PC-E07-01 · Módulo de elución (T18-E01-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-01-U01 | `3a16049f…` | Directa (confirmada A-09) | Bomba y recirculación | Incluidas en XH-1000 · 1+1 · 4,2 m³/h · 0,6 MPa | 1 servicio; redundancia a evaluar | ND | Base B-1 | PU-05-505 / AU500-ACT-135 | P-401 |
| PC-E07-01-U02 | `8d2f5284…` | Directa | Paquete de recuperación | XH-1000 | 1 registro funcional | 120 | Paquete | PK-05-301 / AU500-ACT-132 | ND |
| PC-E07-01-U03 | `11f09bf9…` | Directa | Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento | Propuesta del gemelo · 4 módulos + tanques y tableros sueltos · confirmar con el plano general de Xinhai (lista 100 · 116) | 1 | 0 | Solo gemelo CIL | ND / ND | SK-401 |
| PC-E07-01-U04 | `6f864e1a…` | Directa (confirmada A-09) | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución | Propuesto · 18 soportes (zapatas PTFE, guías, 2 anclajes, colgantes rígidos y 2 de resorte) · aislamiento 50 mm + Al | 1 | 0 | Solo gemelo CIL | ND / ND | SP-401 |
| PC-E07-01-U05 | `f8af9b52…` | Directa (confirmada A-09) | Filtro de protección | Incluido en XH-1000 | PV · alcance físico | ND | Corresp. histórica | FL-EL-101 / AU500-ACT-119 | F-001 |

### PC-E07-02 · columnas (T18-E01-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-02-U01 | `fc702358…` | Directa | Columna Zadra a presión controlada | XH-1000 · 1 t carbón/lote · 145 °C · 0,40 MPa (diseño 180 °C / 0,80 MPa) · ID 1000 × 3 600 mm T/T · ápice +1,00 · TL +1,87 / +5,47 (R-051) | 1 paquete a cotizar | 120 | Base B-1 | CL-05-502 / AU500-ACT-109 | 301 |

### PC-E07-03 · intercambiador (T18-E01-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-03-U01 | `649ad42e…` | Directa (confirmada A-09) | Calentador del lazo | Incluidos en XH-1000 · 3 × 30 kW · 145 °C | 1 | 120 | Base B-1 | HT-05-504 / AU500-ACT-123 | E-001 |
| PC-E07-03-U02 | `6b09a9fb…` | Directa | Recuperador térmico | Incluido en XH-1000 | 1 si seleccionado | ND | Base B-1 | HX-05-503 / AU500-ACT-124 | HE-001 |
| PC-E07-03-U03 | `80eb2bcc…` | Directa (confirmada A-09) | Condensador según sistema OEM | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CD-101 / AU500-ACT-107 | ND |
| PC-E07-03-U04 | `3bc4dc00…` | Directa | Enfriador de eluato | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CL-01 / AU500-ACT-108 | ND |
| PC-E07-03-U05 | `75269333…` | Directa (confirmada A-09) | Sistema agua enfriamiento | PV · modelo de suministro | 1 paquete | PV / NA | Corresp. histórica | CWS-101 / AU500-ACT-111 | ND |

### PC-E07-04 · instrumentación (T18-E01-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-04-U01 | `2cc6be59…` | Directa (A-40) | Instrumentación de los pares térmico e hidráulico de elución (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E05-004 / AU500-ACT-116 | ND |

### PC-E07-05 · Sistema de protección de presión (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-05-U01 | `56ac173b…` | Directa | Alivio y descarga confinada | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | PSV-EL-P / AU500-ACT-134 | ND |

### PC-E07-06 · sistema de control independiente (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-06-U01 | `67957f80…` | Directa | Tablero control | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | CP-301 / AU500-ACT-110 | ND |
| PC-E07-06-U02 | `7ad953f9…` | Directa | HMI local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | HMI-101 / AU500-ACT-121 | ND |
| PC-E07-06-U03 | `36b2154e…` | Directa | PLC local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | PLC-101 / AU500-ACT-133 | ND |

### PC-E07-07 · recipiente de solución (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-07-U01 | `9d0e831c…` | Directa | Tanque solución pobre | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-BR-101 / AU500-ACT-143 | ND |
| PC-E07-07-U02 | `09a74235…` | Directa | Tanque de solución eluyente | Incluido en XH-1000 · Ø1,8 × 2,0 m · ≈ 5 m³ · inoxidable 304 · pH > 13,5 | PV · alcance físico | 0.75 | Corresp. histórica | TK-EL-101 / AU500-ACT-146 | 400-TK-005 |
| PC-E07-07-U03 | `cd00a590…` | Directa | Tanque solución rica | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-PR-101 / AU500-ACT-149 | ND |

### PC-E07-08 · contención (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-08-U01 | `8cfc6a52…` | Directa | Bomba sumidero | Propuesto · fosa 1,2 × 1,2 × 1,5 m (2,2 m³) · bomba vertical 3 kW · 15 m³/h | 1 conjunto | 3 | Corresp. histórica | P-SMP-101 / AU500-ACT-131 | SU-401 |

## PC-E08 — Electroobtención

### PC-E08-01 · Celdas (T18-E02-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-01-U01 | `a63f24bc…` | Directa | Celda de electroobtención | Incluida en XH-1000 · vertical ID 800 × 1 600 LT-LT · tapa bridada DN800 · 350–1 250 A · 2–4 V | 1 paquete; número por ensayo | ND | Base B-1 | EW-05-506 / AU500-ACT-112 | EW-001 |
| PC-E08-01-U02 | `749e8c25…` | Directa | Conjunto de ánodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | ANO-101 / AU500-ACT-102 | ND |
| PC-E08-01-U03 | `7c308b28…` | Directa | Conjunto de cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CAT-101 / AU500-ACT-105 | ND |

### PC-E08-02 · rectificador (T18-E02-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-02-U01 | `dd1d2706…` | Directa | Rectificador y medición eléctrica | Incluido en XH-1000 · 0–1 250 A / 0–8 V DC · ≈ 12 kVA 380 V | 1 paquete asociado | 120 | Base B-1 | RC-05-507 / AU500-ACT-137 | RT-001 |

### PC-E08-03 · tanque (T18-E02-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-03-U01 | `d59b45df…` | Directa (confirmada A-09) | Bomba alimentación EW | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | P-EW-101 / AU500-ACT-129 | ND |

### PC-E08-04 · ventilación (T18-E02-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-04-U01 | `07154576…` | Directa | Extracción localizada EW | Propuesto · campana + EF-401 (1 500 m³/h) y 2 extractores de cumbrera EF-402A/B (2 × 6 000 m³/h) · Ex d IIC T1 | PV · alcance físico | 3 | Corresp. histórica | CAB-EW-101 / AU500-ACT-104 | EF-401 |
| PC-E08-04-U02 | `e857d8ad…` | Directa (confirmada A-09) | Detección fija y aviso | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | GD-EL-P / AU500-ACT-120 | ND |

### PC-E08-05 · filtros (T18-E02-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-05-U01 | `2d386603…` | Directa (confirmada A-09) | Tanque filtro PPR de lodos | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | FT-101 / AU500-ACT-169 | ND |

### PC-E08-06 · Sistema de recolección de producto (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-06-U01 | `0206d920…` | Directa | Estación recuperación cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | WSH-EW-101 / AU500-ACT-154 | ND |

## PC-E09 — Regeneración y retorno de carbón

### PC-E09-01 · Horno de regeneración (T18-E03-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-01-U01 | `32b62302…` | Directa | Regeneración térmica de carbón | Propuesto · Ø0,76 × 8,2 m · 3 zonas × 30 kW · 650–750 °C · 100 kg/h (10–11 h/d) · 2 rpm | 1 paquete | 90 | Base B-1 | KL-05-508 / AU500-ACT-125 | K-501 |
| PC-E09-01-U02 | `d92ccca7…` | Directa | Tablero de control y fuerza del horno | Propuesto · PLC + HMI · 3 controladores de potencia a tiristores de 30 kW · VFD del tubo y del tornillo · UPS del motor auxiliar | 1 | 0 | Solo gemelo CIL | ND / ND | CP-501 |
| PC-E09-01-U03 | `ca4d733f…` | Directa (confirmada A-09) | Generador eléctrico de vapor para la activación en el horno (reserva) | Propuesto · ~50 kg/h · 0,4 MPa · 36 kW · en reserva | 1 | 36 | Solo gemelo CIL | ND / ND | SG-501 |

### PC-E09-02 · enfriador (T18-E03-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-02-U01 | `3a5d220f…` | Directa | Tanque temple/enfriamiento | Propuesto · Ø1,2 × 1,3 m · 1,4 m³ · inox 304 | 1 | ND | Corresp. histórica | QUENCH-101 / AU500-ACT-136 | QT-501 |

### PC-E09-03 · criba (T18-E03-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-03-U01 | `f4cb092c…` | Directa | Clasificador carbón regenerado | Propuesto · vibratoria lineal 0,8 × 1,6 m · corte 0,8 mm · 2 × 0,37 kW | PV · alcance físico | 0.75 | Corresp. histórica | SCR-CAR-201 / AU500-ACT-139 | FS-501 |
| PC-E09-03-U02 | `e4dafcad…` | Directa (confirmada A-09) | Contención finos carbón | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-FIN-101 / AU500-ACT-147 | ND |

### PC-E09-04 · transportador (T18-E03-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-04-U01 | `faa30b0c…` | Directa (confirmada A-09) | Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t | Propuesto · IPE300 · 4,5 m · gancho a +5,60 | 1 | 3.4 | Solo gemelo CIL | ND / ND | MR-901 |
| PC-E09-04-U02 | `1de7ab9c…` | Directa | Eductor/transferencia retorno | PV · modelo de suministro | 1 servicio | PV / NA | Corresp. histórica | P-CAR-201 / AU500-ACT-128 | ND |

### PC-E09-05 · Sistema de desaguado (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-05-U01 | `c5b21bf4…` | Directa | Sumidero y bomba sumergible del área de regeneración | Propuesto · 40PV-SP equivalente · 8 m³/h · 15 m | 1 | 5.5 | Solo gemelo CIL | ND / ND | SU-501 |
| PC-E09-05-U02 | `9f71a95d…` | Directa | Tolva carbón | Propuesto · carbón eluido 1 t/d (1 lote) · criba 0,9 × 1,8 m · tolva 3,0 m³ · tornillo Ø200 con VFD · 3 kW | 1 | 3 | Corresp. histórica | HOP-101 / AU500-ACT-122 | DS-501 |
| PC-E09-05-U03 | `2f478326…` | Directa | Criba desaguadora carbón | Incluido en XH-1000 | 2 servicios | 0.75 | Corresp. histórica | SCR-102 / AU500-ACT-138 | TK-004 |

### PC-E09-06 · recipiente de carbón regenerado (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-06-U01 | `f60a1d32…` | Directa | Tanque carbón regenerado | Propuesto · Ø1,6 × 1,8 m (3,6 m³) · agitador 1,5 kW · bomba de impulsor retraído 10 m³/h · 2,2 kW | PV · alcance físico | 4 | Corresp. histórica | TK-CAR-201 / AU500-ACT-145 | RC-501 |
| PC-E09-06-U02 | `92145302…` | Directa (confirmada A-09) | Acondicionamiento carbón fresco | Propuesto · Ø1,8 × 1,8 m (4,6 m³) · agitador 4 kW · bomba 1,5 kW | 2 servicios | 5.5 | Corresp. histórica | TK-FRESH-101 / AU500-ACT-148 | AT-901 |

### PC-E09-07 · control de emisiones (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-07-U01 | `7fb94474…` | Directa (A-40) | Control de finos, actividad y emisiones de regeneración (registro funcional del PBO-500) | Registro funcional · modelo PV | 1 | ND | Registro funcional | FC-E05-006 / AU500-ACT-118 | ND |

## PC-E10 — Acondicionamiento de relaves y recuperación de agua

### PC-E10-01 · Espesador (T27-E06-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-01-U01 | `9cc93a28…` | Directa (confirmada A-09) | Clarificación y separación de finos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-SC-001 / AU500-ACT-203 | ND |
| PC-E10-01-U02 | `d4472cd9…` | Directa | Espesador de relaves | PV · modelo de suministro | PV · alcance físico | 11 | Especializado / interfaz | 700-TH-001 / AU500-ACT-204 | ND |

### PC-E10-02 · filtro (T27-E06-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-02-U01 | `43289319…` | Directa | Prensa A B-1 | XMZ-500/2000 | 1 | 5.5 | Base B-1 | FP-07-404A / AU500-ACT-220 | 404-1 |
| PC-E10-02-U02 | `f52018f7…` | Directa | Prensa B B-1 | XMZ-500/2000 | 1 | 5.5 | Base B-1 | FP-07-404B / AU500-ACT-221 | 404-2 |
| PC-E10-02-U03 | `31db5550…` | Directa (confirmada A-09) | Hidrociclón de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | HC-726-P / AU500-ACT-224 | ND |
| PC-E10-02-U04 | `db04c8c0…` | Directa (confirmada A-09) | Criba de desaguado de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | SCR-727-P / AU500-ACT-228 | ND |

### PC-E10-03 · bombas (T27-E06-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-03-U01 | `2567cfbf…` | Directa | Bombas de transferencia de relaves · 700-BR-001 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-001 / AU500-ACT-199 | ND |
| PC-E10-03-U02 | `bba5c801…` | Directa | Bombas de transferencia de relaves · 700-BR-002 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-002 / AU500-ACT-200 | ND |
| PC-E10-03-U03 | `3500c4cf…` | Directa | Bomba de alimentación del filtro | XPB4/3E-HH · 2+1 | 1 por arreglo a definir | 55 | Especializado / interfaz | 700-PP-001 / AU500-ACT-202 | 402 |
| PC-E10-03-U04 | `1c00c14f…` | Directa | Bombas de retorno de agua | IS65-40-200 · 1+1 | Servicio con reserva a evaluar | 7.5 | Especializado / interfaz | 700-WP-001 / AU500-ACT-205 | 503 |
| PC-E10-03-U05 | `05ba1e2a…` | Directa (confirmada A-09) | Sumidero y bombeo de contingencia | SJ4,5×5,0 / SJ4,5×5,0 / XPA100/100 · 80 m³/h · 30 m · 1+1 | PV · alcance físico | 7.5 / 7.5 / 15 | Especializado / interfaz | SMP-720-P / AU500-ACT-229 | 501-1 · 501-2 · 502 |

### PC-E10-04 · tanque de agua recuperada (T27-E06-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-04-U01 | `5b6dae3a…` | Directa | Recepción de filtrado | Configuración y potencia PV | 1 función | PV / NA | Base B-1 | TK-08-801 / AU500-ACT-271 | ND |
| PC-E10-04-U02 | `6e12bffe…` | Directa | Tanques de agua recuperada | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-WT-001 / AU500-ACT-206 | ND |
| PC-E10-04-U03 | `58a07a9c…` | Directa (confirmada A-09) | Colector y manejo de filtrado | 65QV-SP · 1+1 | PV · alcance físico | 15 | Especializado / interfaz | FTK-716-P / AU500-ACT-222 | 406 |

### PC-E10-05 · instalación de relaves (T27-E06-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-05-U01 | `e6ea124e…` | Directa (confirmada A-09) | Bandas de torta | TD75-8063 · L = 18 m / TD75-8063 · L = 18 m | 1 sistema | 15 | Especializado / interfaz | CV-717-P / AU500-ACT-209 | 405-1 · 405-2 |
| PC-E10-05-U02 | `3dbe69ab…` | Directa | Instalación de relaves filtrados | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | TSF-718-P / AU500-ACT-235 | ND |

### PC-E10-06 · Módulo de tratamiento de efluentes (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-06-U01 | `2280d4dc…` | Directa | Tratamiento B-1 | Propuesto · Ø3,6 × 4,3 m · acero revestido · agitador 5,5 kW · difusor de aire / Propuesto · Ø3,6 × 4,3 m · acero revestido · agitador 5,5 kW · difusor de aire | Número según prueba | 5.5 / 5.5 | Base B-1 | DT-07-701 / AU500-ACT-211 | DTX-1 · DTX-2 |
| PC-E10-06-U02 | `ead8b784…` | Directa | Pulmón B-1 | Propuesto · Ø5,0 × 4,0 m · 57 m³ activos · agitador 7,5 kW | PV · alcance físico | 7.5 | Base B-1 | TK-07-702 / AU500-ACT-234 | TK-601 |
| PC-E10-06-U03 | `ff08f5d3…` | Directa | Tratamiento y segregación | Tecnología y potencia PV | 1 función | PV / NA | Base B-1 | WT-08-803 / AU500-ACT-275 | ND |
| PC-E10-06-U04 | `edf75fa1…` | Directa | Agitador del reactor | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-AG-001 / AU500-ACT-197 | ND |
| PC-E10-06-U05 | `7ff1f005…` | Directa | Sopladores de tratamiento | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-BL-001 / AU500-ACT-198 | ND |
| PC-E10-06-U06 | `6084f052…` | Directa | Distribución y difusores | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | 700-DIF-001 / AU500-ACT-201 | ND |
| PC-E10-06-U07 | `7747c33e…` | Directa | Sistema reactivos detox | Selección especializada; interfaz 07 | 1 sistema | PV / NA | Especializado / interfaz | 800-SO2-001 / AU500-ACT-253 | ND |
| PC-E10-06-U08 | `c6366d71…` | Directa (confirmada A-09) | Drenajes de contacto y no contacto | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | DRN-719-P / AU500-ACT-210 | ND |
| PC-E10-06-U09 | `1be6201c…` | Directa | Sistema de reactivos de tratamiento | Propuesto · TK-602 SMBS Ø2,0 × 2,2 · TK-603 CuSO₄ Ø1,4 × 1,6 · TK-604 cal Ø1,8 × 2,0 · 5 bombas dosificadoras · B-601A/B 450 Nm³/h · 60 kPa · 11 kW (1+1) | 1 paquete | 22 | Especializado / interfaz | DT-RQ-715-P / AU500-ACT-212 | RS-601 |
| PC-E10-06-U10 | `afd803b9…` | Directa | Recepción y ecualización | SJ4,5×5,0 · nivel fijo por rebose N7 (+4,80) | 1 paquete | 7.5 | Especializado / interfaz | EQ-712-P / AU500-ACT-213 | 401 |
| PC-E10-06-U11 | `592d0bd7…` | Directa | Retención de corrientes no conformes | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RET-721-P / AU500-ACT-227 | ND |
| PC-E10-06-U12 | `9b4f0eff…` | Directa | Retención no conforme | Interfaz RET-721-P, no duplicar | PV | PV / NA | Especializado / interfaz | SV-815-P / AU500-ACT-266 | ND |

### PC-E10-07 · muestreador de descarga (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-07-U01 | `42feba6d…` | Directa | Muestreo colas, tratadas, filtrado y torta · SP-701 | Propuesto · cortador lineal inox · ranura 15 mm · 0,37 kW · carrusel de 8 frascos | 4 puntos | 0.37 | Ampliado | SP-701 / AU500-ACT-230 | SP-382 |
| PC-E10-07-U02 | `d01cf6b3…` | Directa | Muestreo colas, tratadas, filtrado y torta · SP-702 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-702 / AU500-ACT-231 | ND |
| PC-E10-07-U03 | `f672478f…` | Directa | Muestreo colas, tratadas, filtrado y torta · SP-703 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-703 / AU500-ACT-232 | ND |
| PC-E10-07-U04 | `bf9a2ebd…` | Directa | Muestreo colas, tratadas, filtrado y torta · SP-704 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-704 / AU500-ACT-233 | ND |
| PC-E10-07-U05 | `10573f78…` | Directa | Puntos de muestreo y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-722-P / AU500-ACT-226 | ND |
| PC-E10-07-U06 | `aedc97cb…` | Directa (confirmada A-09) | Control de calidad del agua | Interfaz LAB-722-P y 700-SC | 1 sistema | PV / NA | Especializado / interfaz | QW-813-P / AU500-ACT-262 | ND |

### PC-E10-08 · monitoreo ambiental (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-08-U01 | `65efbba7…` | Directa | Monitoreo geotécnico y ambiental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GEO-724-P / AU500-ACT-223 | ND |

## PC-E11 — Servicios transversales

### PC-E11-01 · Subestación (T27-E07-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-01-U01 | `804c9553…` | Directa | Puesta a tierra y equipotencialidad | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-ER-001 / AU500-ACT-289 | ND |
| PC-E11-01-U02 | `ab26d5e1…` | Directa | Medición eléctrica y servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-MET-001 / AU500-ACT-298 | ND |
| PC-E11-01-U03 | `228b3944…` | Directa | Compensación reactiva / filtros | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-PF-001 / AU500-ACT-300 | ND |
| PC-E11-01-U04 | `8d58cccc…` | Directa | Celdas de media tensión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SG-001 / AU500-ACT-306 | ND |
| PC-E11-01-U05 | `928113d2…` | Directa | Protección transitoria / rayos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SPD-001 / AU500-ACT-307 | ND |
| PC-E11-01-U06 | `a101cf91…` | Directa | Subestación / acometida | 2 × 1 250 kVA (estimado) | 1 sistema, capacidad por demanda | ND | Especializado / interfaz | 900-SS-001 / AU500-ACT-308 | SE-001 |
| PC-E11-01-U07 | `aa643b88…` | Directa | Transformador de potencia | PV · modelo de suministro | 1 sistema, capacidad por demanda | PV / NA | Especializado / interfaz | 900-TR-001 / AU500-ACT-310 | ND |

### PC-E11-02 · MCC (T27-E07-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-02-U01 | `49427125…` | Directa (confirmada A-09) | Tablero general del edificio de elución y tablero de calentadores CP-E001 | Propuesto · DB-401 400 A 380 V · CP-E001 3 × 30 kW con tiristores · IP54 · ventilación forzada | 1 | 0 | Solo gemelo CIL | ND / ND | DB-401 |
| PC-E11-02-U02 | `ef28c18f…` | Directa | Alimentadores y bandejas | Propuesto · escalera galvanizada en caliente · 400 / 300 / 200 mm · +4,30 | PV · alcance físico | ND | Especializado / interfaz | 900-CAB-001 / AU500-ACT-285 | BC-401 |
| PC-E11-02-U03 | `3abffecd…` | Directa | Tablero general BT | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 900-MDB-001 / AU500-ACT-297 | ND |
| PC-E11-02-U04 | `b38c5dea…` | Directa | Variadores de frecuencia | 30 kW / 37 kW / 55 kW | Según servicios | ND | Especializado / interfaz | 900-VFD-001 / AU500-ACT-313 | 208 · 212 · 403 |
| PC-E11-02-U05 | `5923c1fb…` | Directa | CCM, PLC/HMI y servicios | PV · modelo de suministro | PV · alcance físico | 55 | Especializado / interfaz | CCM-725-P / AU500-ACT-208 | ND |
| PC-E11-02-U06 | `d2c044ec…` | Directa | Centro de control de motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Especializado / interfaz | MCC-09-901 / AU500-ACT-320 | ND |
| PC-E11-02-U07 | `0a1a785a…` | Directa | Centro control motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Corresp. histórica | CCM-EL-101 / AU500-ACT-106 | ND |

### PC-E11-03 · PLC/SCADA (T27-E07-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-03-U01 | `c1220596…` | Directa | Historiador y enlace al balance | PV · modelo de suministro | 1 arquitectura | PV / NA | Base B-1 | HIS-09-904 / AU500-ACT-317 | ND |
| PC-E11-03-U02 | `43f35220…` | Directa | Gemelo digital | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Ampliado | DT-901 / AU500-ACT-316 | ND |
| PC-E11-03-U03 | `71815c65…` | Directa | Instrumentación y control | Interfaz INS-723-P / 900-IC | 1 sistema | PV / NA | Especializado / interfaz | IA-817-P / AU500-ACT-258 | ND |
| PC-E11-03-U04 | `154d7b7d…` | Directa | Instrumentación y automatización | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | INS-723-P / AU500-ACT-225 | ND |
| PC-E11-03-U05 | `43ec31d9…` | Directa | PLC/SCADA servicios | PV · modelo de suministro | 1 arquitectura | PV / NA | Especializado / interfaz | PLC-09-902 / AU500-ACT-321 | ND |

### PC-E11-04 · laboratorio (T27-E07-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-04-U01 | `61c18221…` | Directa | Gestión de laboratorio y custodia | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Base B-1 | LIMS-09-903 / AU500-ACT-319 | ND |
| PC-E11-04-U02 | `a0ba2bff…` | Directa | Laboratorio central (interfaz) | Propuesto · 3 salas · AA + 2 hornos de fusión + mufla | PV · alcance físico | 42 | Especializado / interfaz | LAB-09-905 / AU500-ACT-318 | LAB-01 |
| PC-E11-04-U03 | `69150a5c…` | Directa (confirmada A-09) | Estación de control y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-608 / AU500-ACT-174 | ND |
| PC-E11-04-U04 | `4ed90984…` | Directa | Puntos de muestreo | Laboratorio central | 1 sistema | PV / NA | Especializado / interfaz | LB-818-P / AU500-ACT-259 | ND |

### PC-E11-05 · taller (T27-E07-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-05-U01 | `f9e49e28…` | Directa | Taller y mantenimiento | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-WS-001 / AU500-ACT-314 | ND |

### PC-E11-06 · sistemas de emergencia (T27-E07-06)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-06-U01 | `05c8696e…` | Directa | Transferencia de emergencia | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-ATS-001 / AU500-ACT-281 | ND |
| PC-E11-06-U02 | `c7ee3989…` | Directa | Banco de baterías | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-BAT-001 / AU500-ACT-282 | ND |
| PC-E11-06-U03 | `56d2396a…` | Directa | Red incendio y detección | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FH-001 / AU500-ACT-290 | ND |
| PC-E11-06-U04 | `53fd0a5f…` | Directa | Grupo bombeo incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-001 / AU500-ACT-291 | ND |
| PC-E11-06-U05 | `b16ea8ba…` | Directa (confirmada A-09) | Transferencia combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-002 / AU500-ACT-292 | ND |
| PC-E11-06-U06 | `64c0d76a…` | Directa (confirmada A-09) | Almacenamiento combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FU-001 / AU500-ACT-293 | ND |
| PC-E11-06-U07 | `c5254726…` | Directa | Reserva agua contra incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FW-001 / AU500-ACT-294 | ND |
| PC-E11-06-U08 | `c302fb16…` | Directa | Generador de emergencia | ~300 kVA · cargas críticas | 0/1 según estudio | ND | Especializado / interfaz | 900-GEN-001 / AU500-ACT-295 | GE-001 |
| PC-E11-06-U09 | `e4600056…` | Directa | Iluminación normal y emergencia | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-LT-001 / AU500-ACT-296 | ND |
| PC-E11-06-U10 | `0f56e12c…` | Directa | UPS cargas críticas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-UPS-001 / AU500-ACT-311 | ND |
| PC-E11-06-U11 | `e1cd8014…` | Directa | Protecciones, detección, ventilación | Diseño de seguridad especializado | 1 sistema | PV / NA | Especializado / interfaz | SF-816-P / AU500-ACT-265 | SIS-701 · SIS-702 · SIS-703 · AP-701 |
| PC-E11-06-U12 | `d1309b95…` | Directa (confirmada A-09) | Respaldo cargas críticas | PV · modelo de suministro | 1 fuente crítica o arreglo a definir | PV / NA | Corresp. histórica | UPS-101 / AU500-ACT-151 | ND |

### PC-E11-07 · Red de agua industrial (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-07-U01 | `db7a2212…` | Directa | Aporte y distribución | Capacidad y potencia PV | 1 función | PV / NA | Base B-1 | TK-08-802 / AU500-ACT-272 | ND |
| PC-E11-07-U02 | `dec954ac…` | Directa | Medición y totalización por ramal | PV · modelo de suministro | Según número de servicios | PV / NA | Ampliado | FIT-801 / AU500-ACT-256 | ND |
| PC-E11-07-U03 | `dcd55bde…` | Directa | Bombeo de agua de proceso · PMP-801A | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801A / AU500-ACT-260 | ND |
| PC-E11-07-U04 | `fda6e909…` | Directa | Bombeo de agua de proceso · PMP-801B | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801B / AU500-ACT-261 | ND |
| PC-E11-07-U05 | `d301392b…` | Directa (confirmada A-09) | Refrigeración común | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-CW-001 / AU500-ACT-286 | ND |
| PC-E11-07-U06 | `d9321362…` | Directa (confirmada A-09) | Drenajes servicios / condensados | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DRN-001 / AU500-ACT-288 | ND |
| PC-E11-07-U07 | `6db81e10…` | Directa | Bombas agua proceso · 900-PW-001 | IS65-40-200 | 1 | 7.5 | Especializado / interfaz | 900-PW-001 / AU500-ACT-301 | ND |
| PC-E11-07-U08 | `714c2047…` | Directa | Bombas agua proceso · 900-PW-002 | IS65-40-200 | 1 | 7.5 | Especializado / interfaz | 900-PW-002 / AU500-ACT-302 | ND |
| PC-E11-07-U09 | `f8a84a03…` | Directa | Bombas agua servicio PV · 900-PW-003 | ISG50-250A | 1 | 7.5 | Especializado / interfaz | 900-PW-003 / AU500-ACT-303 | ND |
| PC-E11-07-U10 | `8971c183…` | Directa | Bombas agua servicio PV · 900-PW-004 | ISG50-250A | 1 | 7.5 | Especializado / interfaz | 900-PW-004 / AU500-ACT-304 | ND |
| PC-E11-07-U11 | `15a4982b…` | Directa (confirmada A-09) | Agua sanitaria y efluente doméstico | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SAN-001 / AU500-ACT-305 | ND |
| PC-E11-07-U12 | `f01c628c…` | Directa | Red de agua de servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SW-001 / AU500-ACT-309 | ND |
| PC-E11-07-U13 | `3548a398…` | Directa | Colectores y ramales | Diámetros, válvulas y medición PV | 1 sistema | PV / NA | Especializado / interfaz | HD-812-P / AU500-ACT-257 | ND |
| PC-E11-07-U14 | `c5f55fda…` | Directa | Recepción agua de aporte | Medición/filtración según fuente | PV | PV / NA | Especializado / interfaz | RW-808-P / AU500-ACT-264 | ND |
| PC-E11-07-U15 | `76444e44…` | Directa | Depósito agua de aporte | Balance dinámico | PV | PV / NA | Especializado / interfaz | TK-809-P / AU500-ACT-273 | TK-FW |
| PC-E11-07-U16 | `56d2b00b…` | Directa | Bombas de red de proceso | Interfaz 900-PW; selección única | PV | PV / NA | Especializado / interfaz | WP-811-P / AU500-ACT-274 | 504 |
| PC-E11-07-U17 | `cda73ee1…` | Directa | Depósito de distribución | Reconciliar 700-WT; no duplicar | PV | PV / NA | Especializado / interfaz | WT-810-P / AU500-ACT-276 | TK-PW |

### PC-E11-08 · ventilación (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-08-U01 | `6391369d…` | Directa | Ventilación servicios | PV · modelo de suministro | Según áreas | PV / NA | Especializado / interfaz | 900-VE-001 / AU500-ACT-312 | ND |

### PC-E11-09 · gestión de reactivos segregada (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-09-U01 | `57e8b102…` | Directa | Preparación y distribución de reactivos | Paquete y potencia PV | 1 registro funcional | PV / NA | Paquete | RD-08-804 / AU500-ACT-263 | ND |
| PC-E11-09-U02 | `ac383078…` | Directa | Distribución y dosificación a CIL | Definido · no cotizado · tanque Ø1,5 × 1,8 m + 2 bombas peristálticas DN25 | 1 interfaz con Etapa 08 | 4.2 | Ampliado | DOS-401 / AU500-ACT-076 | LS-301 |
| PC-E11-09-U03 | `8ef7be3a…` | Directa | Recepción, almacenamiento y dosificación segregada de NaCN | Propuesto · 200 L | 1 sistema | 0.37 | Ampliado | SYS-804 / AU500-ACT-267 | NA-701 |
| PC-E11-09-U04 | `c5375166…` | Directa | Preparación y dosificación de cal | Φ1,5 × 1,5 m · reubicada a E 133 · N 109 / GX150×3000 | 1 sistema | 2.2 | Ampliado | SYS-805 / AU500-ACT-268 | 214 · 215 |
| PC-E11-09-U05 | `9749a78b…` | Directa | Preparación y dosificación de floculante | PV · modelo de suministro | 1 sistema si requiere | PV / NA | Ampliado | SYS-806 / AU500-ACT-269 | ND |
| PC-E11-09-U06 | `6024e99a…` | Directa | Reactivos de elución y acondicionamiento | Propuesto · IBC de 1 m³ en bandeja · diafragma PVDF 0–150 L/h · 0,37 kW | 1 interfaz segregada | 0.37 | Ampliado | SYS-807 / AU500-ACT-270 | NA-401 |
| PC-E11-09-U07 | `b7968f2d…` | Directa | Tanque preparación NaCN | SJ3.0×3.0, 3 kW ref. | 1 | 3 | Especializado / interfaz | 800-CN-001 / AU500-ACT-236 | 225 |
| PC-E11-09-U08 | `40e8d932…` | Directa | Bomba dosificadora 01 | 32CQ-15 · 1+1 | 1 | 0.75 | Especializado / interfaz | 800-DB-001 / AU500-ACT-237 | 226 |
| PC-E11-09-U09 | `164f0cf7…` | Directa | Bomba dosificadora 02 | IH50-32-125 · 1+1 | 1 | 0.75 | Especializado / interfaz | 800-DB-002 / AU500-ACT-238 | 219 |
| PC-E11-09-U10 | `178b9000…` | Directa | Bomba dosificadora 03 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-003 / AU500-ACT-239 | ND |
| PC-E11-09-U11 | `f96a8eda…` | Directa | Bomba dosificadora 04 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-004 / AU500-ACT-240 | ND |
| PC-E11-09-U12 | `8ba2d8cc…` | Directa | Bomba dosificadora 05 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-005 / AU500-ACT-241 | ND |
| PC-E11-09-U13 | `41ff5a4f…` | Directa | Bomba dosificadora 06 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-006 / AU500-ACT-242 | ND |
| PC-E11-09-U14 | `ddbdc383…` | Directa | Bomba dosificadora 07 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-007 / AU500-ACT-243 | ND |
| PC-E11-09-U15 | `be8bdace…` | Directa | Bomba dosificadora 08 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-008 / AU500-ACT-244 | ND |
| PC-E11-09-U16 | `f534382c…` | Directa | Bomba dosificadora 09 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-009 / AU500-ACT-245 | ND |
| PC-E11-09-U17 | `fc1c361c…` | Directa | Bomba dosificadora 10 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-010 / AU500-ACT-246 | ND |
| PC-E11-09-U18 | `c4d16262…` | Directa | Bomba dosificadora 11 | PV · modelo de la dosificadora | 1 | 0.75 | Especializado / interfaz | 800-DB-011 / AU500-ACT-247 | ND |
| PC-E11-09-U19 | `b58167db…` | Directa | Tanque floculante A | SJ1.0×1.0, 1,1 kW ref. | 1 | 1.1 | Especializado / interfaz | 800-FL-001 / AU500-ACT-248 | 218 |
| PC-E11-09-U20 | `bbef9d22…` | Directa | Tanque floculante B | SJ1.0×1.0, 1,1 kW ref. | 1 | 1.1 | Especializado / interfaz | 800-FL-002 / AU500-ACT-249 | ND |
| PC-E11-09-U21 | `17ed5f38…` | Directa | Tanque preparación cal A | SJ1.5×1.5, 1,5 kW ref. | 1 | 1.5 | Especializado / interfaz | 800-LM-001 / AU500-ACT-250 | ND |
| PC-E11-09-U22 | `43f96282…` | Directa | Tanque preparación cal B | SJ1.5×1.5, 1,5 kW ref. | 1 | 1.5 | Especializado / interfaz | 800-LM-002 / AU500-ACT-251 | ND |
| PC-E11-09-U23 | `40f5aced…` | Directa | Almacenamiento seguro reactivos | Por sustancia, segregado | PV | PV / NA | Especializado / interfaz | 800-ST-001 / AU500-ACT-254 | ST-701 |
| PC-E11-09-U24 | `60990da1…` | Directa | Cubetos y drenajes químicos | Segregación, capacidad PV | PV | PV / NA | Especializado / interfaz | CT-814-P / AU500-ACT-255 | SU-701 |
| PC-E11-09-U25 | `82a9a1af…` | Directa | Ramal de floculante | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | FL-714-P / AU500-ACT-219 | ND |

### PC-E11-10 · sistema de comunicaciones (Nuevo conceptual)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-10-U01 | `e67194a8…` | Directa | Red industrial y comunicaciones | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-NET-001 / AU500-ACT-299 | ND |

### PC-E11-11 · Aire de proceso, aire comprimido y O₂ (propuesta D-09) (Propuesta D-09)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-11-U01 | `bfacaed7…` | Propuesta D-09 | Compresor central, secador y pulmón de aire | PV · modelo de suministro | 1 paquete | PV / NA | Ampliado | AIR-901 / AU500-ACT-315 | ND |
| PC-E11-11-U02 | `e51591c0…` | Propuesta D-09 | Sistema aire/O₂ | Según demanda, interfaz 09 | 1 sistema | PV / NA | Especializado / interfaz | 800-O2-001 / AU500-ACT-252 | ND |
| PC-E11-11-U03 | `dee19272…` | Propuesta D-09 | Compresor de aire instrumental | Propuesto · 7,5 kW · ≈ 1,2 Nm³/min a 0,8 MPa · pulmón 0,5 m³ | PV · alcance físico | 7.5 | Especializado / interfaz | 900-AC-001 / AU500-ACT-277 | CA-801 |
| PC-E11-11-U04 | `e4a04a07…` | Propuesta D-09 | Filtros, separadores y drenaje | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AF-001 / AU500-ACT-278 | ND |
| PC-E11-11-U05 | `ef766742…` | Propuesta D-09 | Colector aire instrumental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AH-001 / AU500-ACT-279 | ND |
| PC-E11-11-U06 | `559f6909…` | Propuesta D-09 | Recipiente aire comprimido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AR-001 / AU500-ACT-280 | ND |
| PC-E11-11-U07 | `aabbbef3…` | Propuesta D-09 | Sopladores aire proceso · 900-BL-001 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-001 / AU500-ACT-283 | 222 |
| PC-E11-11-U08 | `ef368c4e…` | Propuesta D-09 | Sopladores aire proceso · 900-BL-002 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-002 / AU500-ACT-284 | ND |
| PC-E11-11-U09 | `1c955621…` | Propuesta D-09 | Secador de aire | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DR-001 / AU500-ACT-287 | ND |
| PC-E11-11-U10 | `130f78ca…` | Propuesta D-09 | Compresor aire instrumentos | PV · modelo de suministro | 1 servicio | PV / NA | Corresp. histórica | CA-101 / AU500-ACT-103 | ND |
| PC-E11-11-U11 | `25156f4c…` | Propuesta D-09 | Aire de servicio del filtro | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | AIR-728-P / AU500-ACT-207 | ND |

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)

### PC-E12-01 · Horno (T18-E04-01)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-01-U01 | `5f524480…` | Directa | Horno de fusión y colada | PV · modelo de suministro | 1 registro funcional | Ver condición en Parámetros | Paquete | FN-06-601 / AU500-ACT-168 | ND |
| PC-E12-01-U02 | `721706a3…` | Directa | Paquete de fundición | Mufla SX2-25-13S · reactor Ti 1 000 L · tanques PPR 2 000 L ×2 · ácidos 10 t ×2 | 1 registro funcional | 25 | Paquete | PK-06-302 / AU500-ACT-180 | 302 |
| PC-E12-01-U03 | `25708875…` | Directa (confirmada A-09) | Recipientes inoxidables de manejo | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAS-302-P / AU500-ACT-156 | ND |
| PC-E12-01-U04 | `d68140c2…` | Directa | Crisol de fusión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | CRU-604 / AU500-ACT-158 | ND |
| PC-E12-01-U05 | `74e9e4a7…` | Directa (confirmada A-09) | Acondicionamiento y secado | PV · modelo de suministro | 1 opción | PV / NA | Especializado / interfaz | DRY-601 / AU500-ACT-159 | ND |
| PC-E12-01-U06 | `49329566…` | Directa (confirmada A-09) | Estación de preparación de carga | PV · modelo de suministro | 1 | PV / NA | Especializado / interfaz | MIX-603 / AU500-ACT-175 | ND |
| PC-E12-01-U07 | `6d48fa1f…` | Directa | Mufla SX2-25-13S | SX2-25-13S | PV · alcance físico | 25 | Especializado / interfaz | MUF-302-P / AU500-ACT-177 | ND |
| PC-E12-01-U08 | `6a22211e…` | Directa (confirmada A-09) | Recipientes para oro de mufla | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | POT-302-P / AU500-ACT-182 | ND |
| PC-E12-01-U09 | `a36f9842…` | Directa | Horno de inducción para doré | PV · modelo de suministro | 1 servicio | 5 | Alternativa | IND-101 / AU500-ACT-173 | ND |

### PC-E12-02 · extracción localizada (T18-E04-02)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-02-U01 | `d03b617f…` | Directa | Captación y extracción localizada | PV · modelo de suministro | 1 registro funcional | 2.2 | Paquete | EV-06-602 / AU500-ACT-161 | ND |
| PC-E12-02-U02 | `87e4ab44…` | Directa (confirmada A-09) | Recipientes segregados de residuos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BIN-606 / AU500-ACT-157 | ND |
| PC-E12-02-U03 | `2eff4500…` | Directa | Ventilador del tren de extracción | PV · modelo de suministro | 1 conjunto | 1.042 | Especializado / interfaz | FAN-103 / AU500-ACT-162 | ND |
| PC-E12-02-U04 | `89ceef07…` | Directa | Instrumentación de emisiones y exposición | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GAS-609-P / AU500-ACT-170 | ND |
| PC-E12-02-U05 | `c3460847…` | Directa | Campana de captación localizada | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | HOOD-607 / AU500-ACT-172 | ND |
| PC-E12-02-U06 | `dc96d308…` | Directa | Depurador de gases | Propuesto · torre de FRP con relleno | 1 conjunto | 5.5 | Especializado / interfaz | SC-102 / AU500-ACT-185 | SCR-401 |
| PC-E12-02-U07 | `2098a2ae…` | Directa | Extractor axial de mufla | PV · modelo de suministro | PV · alcance físico | 2.2 | Especializado / interfaz | VENT-AX-302-P / AU500-ACT-193 | ND |
| PC-E12-02-U08 | `a5378ebd…` | Directa | Extractor de titanio 4-72 | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VENT-TI-302-P / AU500-ACT-194 | ND |

### PC-E12-03 · moldes (T18-E04-03)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-03-U01 | `7d5f248d…` | Directa | Moldes de lingote | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | MOL-605 / AU500-ACT-176 | ND |
| PC-E12-03-U02 | `95b7bfb6…` | Directa | Pinzas de crisol | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TONG-302-P / AU500-ACT-191 | ND |

### PC-E12-04 · báscula (T18-E04-04)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-04-U01 | `b1518854…` | Directa | Balanza de doré | PV · modelo de suministro | 1 conjunto | PV / NA | Base B-1 | WIT-06-603 / AU500-ACT-196 | ND |
| PC-E12-04-U02 | `bb3c2353…` | Directa | Balanza de preparación | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAL-602 / AU500-ACT-155 | ND |

### PC-E12-05 · bóveda (T18-E04-05)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-05-U01 | `d5119bdc…` | Directa | Sistema de trazabilidad y registro audiovisual | Propuesto | 1 sistema | ND | Especializado / interfaz | SEC-101 / AU500-ACT-186 | SEC-401 |
| PC-E12-05-U02 | `25fd1435…` | Directa | Interfaz de custodia de producto | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | VLT-101 / AU500-ACT-195 | ND |

### PC-E12-06 · Refinación química (propuesta D-09) (Propuesta D-09)

| Unidad | EQ-UUID | Vínculo | Unidad | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-06-U01 | `daaad745…` | Propuesta D-09 | Equipo auxiliar de oxicorte | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | OXA-302-P / AU500-ACT-178 | ND |
| PC-E12-06-U02 | `047d4c7f…` | Propuesta D-09 | Bombas resistentes a ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | P-AC-302-P / AU500-ACT-179 | ND |
| PC-E12-06-U03 | `d3ab7b0f…` | Propuesta D-09 | Placas eléctricas | PV · modelo de suministro | PV · alcance físico | Ver condición en Parámetros | Especializado / interfaz | PLT-302-P / AU500-ACT-181 | ND |
| PC-E12-06-U04 | `062cee88…` | Propuesta D-09 | Bomba de titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | PTI-302-P / AU500-ACT-183 | ND |
| PC-E12-06-U05 | `15acf904…` | Propuesta D-09 | Reactor revestido en titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RG-302-P / AU500-ACT-184 | ND |
| PC-E12-06-U06 | `7438768c…` | Propuesta D-09 | Tanque pulmón de gas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | T-GAS-302-P / AU500-ACT-187 | ND |
| PC-E12-06-U07 | `649eafd5…` | Propuesta D-09 | Tanques para ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TK-AC-302-P / AU500-ACT-188 | ND |
| PC-E12-06-U08 | `311cfb37…` | Propuesta D-09 | Tanques elevados PPR | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TKE-302-P / AU500-ACT-189 | ND |
| PC-E12-06-U09 | `c3223807…` | Propuesta D-09 | Tanque inclinado PPR | PV · modelo de suministro | 1 propuesto | PV / NA | Especializado / interfaz | TKS-302-P / AU500-ACT-190 | ND |
| PC-E12-06-U10 | `d87fbbdf…` | Propuesta D-09 | Grupo de inyección de agua para vacío | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VAC-302-P / AU500-ACT-192 | ND |
| PC-E12-06-U11 | `3162176a…` | Propuesta D-09 | Utillaje y placas eléctricas de Etapa 06 | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | HER-302-P / AU500-ACT-171 | ND |
| PC-E12-06-U12 | `190b3e9c…` | Propuesta D-09 | Destiladores eléctricos | PV · modelo de suministro | 0 en caso base | 15 | Alternativa | DST-101 / AU500-ACT-160 | ND |

