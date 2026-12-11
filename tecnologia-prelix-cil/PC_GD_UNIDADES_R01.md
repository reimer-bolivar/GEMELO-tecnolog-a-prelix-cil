# Unidades del gemelo digital por posición de activo PC

**Código:** PC-GD-UNI-001 · **Revisión:** R01 · 11-12-2026 · Prediseño, no apto para construcción.

**R01 corrige R00** después de extraer la geometría real del gemelo CIL: ese gemelo tiene 5 tanques CIL, no 6 (se elimina «221-6»); la faja 405 y el tanque 501 son dobles (405-1/405-2, 501-1/501-2); las casetas de analizadores son AP-301/303/305; y se agregan los reactores de detox DTX-1 y DTX-2, vinculados a DT-07-701. R00 se conserva sin cambios.

El registro que manda es [PC_ACT_R00](expediente-PC/PC_ACT_R00.md): 79 posiciones PC-E##-## en 12 etapas. Este documento no crea ni cambia posiciones. Lo que hace es colgar de cada posición las **unidades** que modelan los gemelos base (PBO-500 R05 y CIL 500 t/d). Así lo prevé ECO-PC-MASTER-001: una posición puede tener muchas unidades instaladas (EQ-UUID).

**297 unidades**: 270 cuelgan de 71 de las 79 posiciones y 27 no tienen posición PC, por lo que se proponen a la gobernanza (secciones «Sin posición PC»). Aparte van 36 registros funcionales y 16 posiciones de contraste CIL-6, que no se suman.

Versión para importar al gemelo: [PC_GD_UNIDADES_R01.csv](PC_GD_UNIDADES_R01.csv) (separador `;`, UTF-8).

## Convenciones

- **Unidad:** `PC-E##-##-Unn` es un código provisional y legible hasta que el sistema asigne el EQ-UUID. No sustituye al TAG PC ni a los TAG históricos.
- **Vínculo:** *Directa*, si la unidad corresponde claramente al activo PC. *Por analogía*, si es la posición más cercana pero conviene confirmarla. *Sin posición PC*, si ninguna de las 79 posiciones la cubre; se codifica `PC-E##-ND` y queda pendiente de que la gobernanza PC decida.
- **Trazabilidad:** se conservan el TAG y el UID `AU500-ACT-nnn` de PBO-500 y el TAG del gemelo CIL.
- **Cantidad y precio:** son los de las fuentes base y no equivalen a cantidades instaladas ni a presupuesto. Los precios EXW vienen de la cotización Xinhai XHHW20210304.

## Resumen por etapa

| Etapa | Nombre | Posiciones PC | Unidades |
|---|---|---|---|
| PC-E01 | Recepción y alimentación | 5 | 6 |
| PC-E02 | Trituración y cribado | 6 | 14 |
| PC-E03 | Molienda y clasificación | 6 | 13 |
| PC-E04 | Prelixiviación PRELIX | 5 | 12 |
| PC-E05 | Lixiviación y adsorción CIL | 8 | 33 |
| PC-E06 | Separación y preparación de carbón cargado | 5 | 17 |
| PC-E07 | Elución Zadra a presión controlada | 8 | 19 |
| PC-E08 | Electroobtención | 6 | 9 |
| PC-E09 | Regeneración y retorno de carbón | 7 | 13 |
| PC-E10 | Acondicionamiento de relaves y recuperación de agua | 8 | 35 |
| PC-E11 | Servicios transversales | 10 | 91 |
| PC-E12 | Acondicionamiento final y despacho (interfaz opcional) | 5 | 35 |
| | **Total** | **79** | **297** |

Vínculos: 221 directos, 49 por analogía y 27 sin posición PC.

Hay 8 posiciones PC sin unidad física en los gemelos base. PC-E01-01 (Patio ROM), PC-E03-05 (instrumentación de densidad), PC-E04-02 (instrumentación), PC-E05-08 (muestreador de pulpa), PC-E07-04 (instrumentación), PC-E09-07 (control de emisiones) solo aparecen en los registros funcionales o de contraste (anexos). **PC-E04-03** (contención), **PC-E04-04** (Sistema de monitoreo ambiental) no aparecen en ninguna fuente base. Todas hay que modelarlas en el gemelo.

## PC-E01 — Recepción y alimentación

### PC-E01-02 · tolva (origen T27-E01-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-02-U01 | Por analogía | Tolva de finos de acero | Ø7 m · ~270 m³ (~430 t) | 1 | 0 | Solo gemelo CIL | — | TF-001 (Incluido en instalación) | Tolva de finos (pulmón chancado–molienda); en PBO no hay registro propio |

### PC-E01-03 · alimentador (origen T27-E01-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-03-U01 | Directa | Alimentador primario | CG980×1240 | 1 | 7,5 | Base B-1 | FE-01-101 / AU500-ACT-013 | 101 (Cotizado Xinhai) |  |
| PC-E01-03-U02 | Por analogía | Alimentador de molienda y báscula de banda | Xinhai Belt Feeder 500 × 1000 | 1 + correa existente | 0,75 kW | Ampliado | FDR-201 / AU500-ACT-027 | 201 (Cotizado Xinhai) | GZ3 ×2 (gemelo CIL) frente a Belt Feeder 500×1000 (PBO): conciliar |

### PC-E01-04 · báscula (origen T27-E01-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-04-U01 | Directa | Báscula ROM | VTC221 · 21,3 × 3,35 m (70 × 11 ft) | 1 · 3 módulos · 8 celdas PDX | PV / NA | Base B-1 | WIT-01-001 / AU500-ACT-017 | — |  |
| PC-E01-04-U02 | Por analogía | Pesómetro de alimentación | Xinhai GBJ-3500×3500 (accionamiento del conjunto TK-03-300) | 1 báscula + 1 integrador + 1 sensor de velocidad | 26 W (24 V DC) | Base B-1 | WIT-02-203 / AU500-ACT-035 | 203 (Cotizado Xinhai) |  |

### PC-E01-05 · Muestreador de alimentación (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E01-05-U01 | Directa | Muestreador de mineral | PV · modelo de suministro | 1 propuesta | PV / NA | Ampliado | SP-101 / AU500-ACT-016 | — |  |

Posiciones sin unidad en los gemelos base: PC-E01-01 (Patio ROM).

## PC-E02 — Trituración y cribado

### PC-E02-01 · Trituradora primaria (origen T27-E02-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-01-U01 | Directa | Trituradora primaria | PE400×600 | 1 | 30 | Base B-1 | CR-01-102 / AU500-ACT-001 | 102 (Cotizado Xinhai) |  |

### PC-E02-02 · trituradora secundaria (origen T27-E02-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-02-U01 | Directa | Trituradora secundaria | PEX200×1000 | PV · alcance físico | 22 | Base B-1 | CR-01-103 / AU500-ACT-002 | 103 (Cotizado Xinhai) |  |
| PC-E02-02-U02 | Por analogía | Trituradora final con retorno | PYY100 · cámara C | 1 propuesta | 90 | Base B-1 | CR-01-104 / AU500-ACT-003 | 104 (Cotizado Xinhai) | Tipo de cono (hidráulico/resortes) pendiente: decisión D-08 del gemelo CIL |

### PC-E02-03 · criba (origen T27-E02-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-03-U01 | Directa | Criba vibratoria | 2YA1542 | 1 | 15 | Base B-1 | SC-01-105 / AU500-ACT-015 | 105 (Cotizado Xinhai) |  |

### PC-E02-04 · transportador (origen T27-E02-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-04-U01 | Directa | Correa 106, tramo fresco SIM | TD75-6550 · expediente L = 40 m (C) · gemelo L ≈ | 1 posición · alcance por confirmar | 15 | Base B-1 | CV-01-106 / AU500-ACT-004 | 106 (Cotizado Xinhai) |  |
| PC-E02-04-U02 | Directa | Correa 107, retorno SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 45 m | 2,2 | Base B-1 | CV-01-107 / AU500-ACT-005 | 107 (Cotizado Xinhai) | Función difiere: en gemelo CIL la 107 es cónica→criba; en PBO es retorno |
| PC-E02-04-U03 | Directa | Correa 108, producto SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 58 m | 4 | Base B-1 | CV-01-108 / AU500-ACT-006 | 108 (Cotizado Xinhai) |  |
| PC-E02-04-U04 | Directa | Faja de retorno de sobretamaño a cónica (nueva) | TD75-6550 (P) · L ≈ 34,5 m, 1,7° | 1 | 11 | Solo gemelo CIL | — | 110 (No cotizado / propuesto) | Faja nueva de retorno de sobretamaño (Rev. CR del gemelo CIL), fuera de cotización |
| PC-E02-04-U05 | Por analogía | Faja de alimentación al molino | TD75-6550 · L = 15 m | 1 | 5,5 | Solo gemelo CIL | — | 202 (Cotizado Xinhai) | Faja de alimentación al molino; PBO la cita como «correa existente» dentro de FDR-201 |
| PC-E02-04-U06 | Por analogía | Alimentador de faja (rechazo del trommel) | PG500×2500 | 1 | 2,2 | Solo gemelo CIL | — | 205 (Cotizado Xinhai) | Rechazo del trommel |
| PC-E02-04-U07 | Por analogía | Faja de retorno de rechazo al molino | TD75-5050 · L = 12 m | 1 | 3 | Solo gemelo CIL | — | 206 (Cotizado Xinhai) | Rechazo del trommel |

### PC-E02-05 · detector de metales (origen T27-E02-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-05-U01 | Directa | Separador magnético | RCDB-6 | 1 conjunto | 1,6 | Base B-1 | MG-01-109 / AU500-ACT-014 | 109 (Cotizado Xinhai) |  |

### PC-E02-06 · Colector de polvo (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E02-06-U01 | Directa | Captación de polvo | Propuesto · ~12 000 m³/h | 1 paquete | 15 | Ampliado | DC-101 / AU500-ACT-007 | DC-101 (No cotizado / propuesto) |  |
| PC-E02-06-U02 | Directa | Colector de polvo de mangas (criba) | Propuesto · ~8 000 m³/h | 1 | 11 | Solo gemelo CIL | — | DC-102 (No cotizado / propuesto) | Colector de polvo de la criba |

## PC-E03 — Molienda y clasificación

### PC-E03-01 · Molino (origen T27-E03-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-01-U01 | Directa | Molino 1 húmedo de rejilla | MQGg2430 | 1 base, número por simulación | 280 | Base B-1 | ML-02-204 / AU500-ACT-028 | 204 (Cotizado Xinhai) |  |
| PC-E03-01-U02 | Directa | Molino 2 húmedo de rebose | MQYg2430 | PV · alcance físico | 280 | Base B-1 | ML-02-210 / AU500-ACT-029 | 210 (Cotizado Xinhai) |  |

### PC-E03-02 · hidrociclones (origen T27-E03-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-02-U01 | Directa | Hidrociclón 1 | XCII Φ450 | 1 conjunto | PV / NA | Base B-1 | CY-02-209 / AU500-ACT-020 | 209 (Cotizado Xinhai) |  |
| PC-E03-02-U02 | Directa | Hidrociclón 2 | XCII Φ450 | PV · alcance físico | PV / NA | Base B-1 | CY-02-213 / AU500-ACT-021 | 213 (Cotizado Xinhai) |  |
| PC-E03-02-U03 | Directa | Cajón colector del rebose de ciclones 213 (inicio de S11) | Acero revestido · 0,6 × 1,0 m | 1 | 0 | Solo gemelo CIL | — | OB-213 (Incluido en instalación) | Cajón de rebose de ciclones 213 |

### PC-E03-03 · bomba de pulpa (origen T27-E03-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-03-U01 | Directa | Bomba de clasificación 1 | XPA100/100 · 95 m³/h · 1+1 | PV · alcance físico | 30 | Base B-1 | PU-02-207 / AU500-ACT-032 | 207 (Cotizado Xinhai) |  |
| PC-E03-03-U02 | Directa | Bomba de clasificación 2 | XPA150/125 · 130 m³/h · 1+1 | PV · alcance físico | 37 | Base B-1 | PU-02-211 / AU500-ACT-033 | 211 (Cotizado Xinhai) |  |
| PC-E03-03-U03 | Directa | Bombas de alimentación a ciclones · PMP-201A | Xinhai XPA 50/50 · 725 × 482 × 491 mm · 156 kg | 1 (reserva instalada) | 7,5 kW | Ampliado | PMP-201A / AU500-ACT-030 | — |  |
| PC-E03-03-U04 | Directa | Bombas de alimentación a ciclones · PMP-201B | Xinhai XPA 80/80 · 915 × 590 × 595 mm · 326 kg | 1 (reserva instalada) | 15 kW | Ampliado | PMP-201B / AU500-ACT-031 | — |  |

### PC-E03-04 · sumidero (origen T27-E03-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-04-U01 | Por analogía | Cajón y acondicionamiento 1 | PV · modelo de suministro | 1 | PV / NA | Base B-1 | BX-02-201 / AU500-ACT-018 | — |  |
| PC-E03-04-U02 | Por analogía | Cajón y acondicionamiento 2 | PV · modelo de suministro | 1 | PV / NA | Base B-1 | BX-02-202 / AU500-ACT-019 | — |  |
| PC-E03-04-U03 | Directa | Bomba sumergible de sumidero (nave de molienda) | 40PV-SP · 1+1 | 2 | 5,5 | Solo gemelo CIL | — | 227A (Cotizado Xinhai) | Sumidero de nave de molienda |

### PC-E03-06 · Muestreador de rebose (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E03-06-U01 | Directa | Muestreador de rebose fino | PV · modelo de suministro | 1 punto | PV / NA | Ampliado | SP-201 / AU500-ACT-034 | — |  |

Posiciones sin unidad en los gemelos base: PC-E03-05 (instrumentación de densidad).

## PC-E04 — Prelixiviación PRELIX

### PC-E04-01 · Reactores de acondicionamiento (origen T27-E04-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-01-U01 | Directa | Reactor de cabecera | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-01 / AU500-ACT-045 | PL-1 (No cotizado / propuesto) | Gemelo CIL: alternativa R-018 con 2 tanques |
| PC-E04-01-U02 | Directa | Segundo reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-02 / AU500-ACT-046 | PL-2 (No cotizado / propuesto) | Gemelo CIL: alternativa R-018 con 2 tanques |
| PC-E04-01-U03 | Directa | Tercer reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-03 / AU500-ACT-047 | — | Gemelo CIL solo modela 2 tanques PL (decisión D-01) |
| PC-E04-01-U04 | Directa | Entrega del tren PRE a CIL | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base B-1 | PRE-04 / AU500-ACT-048 | — | Gemelo CIL solo modela 2 tanques PL (decisión D-01) |
| PC-E04-01-U05 | Directa | Pulmón y acondicionamiento | Xinhai GBJ-3500×3500 · tanque de agitación de alta eficiencia (conjunto: tanque + tubo de aspiración + deflectores) · 31 m³ | 1 propuesto | — (los 22 kW del conjunto son de AGT-301) | Base B-1 | TK-03-300 / AU500-ACT-052 | — |  |
| PC-E04-01-U06 | Directa | Agitador de acondicionamiento | Xinhai GBJ-3500×3500 (accionamiento del conjunto TK-03-300) | 1 (mismo conjunto que TK-03-300) | 22 kW (Y225M-8) | Ampliado | AGT-301 / AU500-ACT-036 | — |  |
| PC-E04-01-U07 | Por analogía | Cajón de transferencia | Cajón a medida 1,2 × 1,2 × 2,03 m con forro de caucho (referencia Metso Sala VT200/VT250) | 1 | NA | Ampliado | BX-301 / AU500-ACT-037 | — |  |

### PC-E04-05 · muestreador de pulpa (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-05-U01 | Directa | Puntos de muestreo de rechazo y alimentación CIL | Multotec · muestreador primario de canaleta de corte transversal (linear cross-cut) sobre P-304 · abertura 30 mm · 0,40 m/s | 2 puntos | 0,37 kW (motorreductor del carro, V con Multotec) | Ampliado | SP-301 / AU500-ACT-050 | SP-301 (No cotizado / propuesto) |  |

### PC-E04-ND · **Sin posición PC — propuesta a la gobernanza**

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E04-ND-U01 | Sin posición PC | Criba de desbaste | Xinhai DZS1225 · criba vibratoria lineal 1,25 × 2,5 m, paño 0,8 mm (se descarta la DZS0918 de la ficha por carga, TQ-03) | 1 | 1,1 kW (YZU-16-6, catálogo; por motor o total: V) | Base B-1 | SC-03-301 / AU500-ACT-049 | 216-1 (Cotizado Xinhai) | DZS0918 (CIL) frente a DZS1225 (PBO): conciliar tamaño |
| PC-E04-ND-U02 | Sin posición PC | Bombas de descarga del espesador | XPA80/80 · 40 m³/h · 20 m · 1+1 | 2 | 7,5 | Solo gemelo CIL | — | 220 (Cotizado Xinhai) | Bombas de descarga del espesador |
| PC-E04-ND-U03 | Sin posición PC | Contenedor de astillas con losa, rampa de retiro y drenaje | Contenedor basculante 3 m³ ×2 (1 en uso, 1 de recambio) · celdas de carga | 2 | 1,5 | Solo gemelo CIL | — | SK-301 (No cotizado / propuesto) | Contenedores de astillas del desbaste |
| PC-E04-ND-U04 | Sin posición PC | Espesador de cabeza, opción | Xinhai NZSG-15 · espesador de alta eficiencia mejorado Ø15 × 3,6 m · opción (0 en B-1, fantasma) | 0 en B-1 / 1 opción | 5,5 kW (Y132S-4) · solo si se aprueba la opción | Alternativa | THK-301 / AU500-ACT-051 | 217 (Cotizado Xinhai) | En PBO es opción (ALT); en gemelo CIL es cotizado (C) |

Posiciones sin unidad en los gemelos base: PC-E04-02 (instrumentación), PC-E04-03 (contención), PC-E04-04 (Sistema de monitoreo ambiental).

## PC-E05 — Lixiviación y adsorción CIL

### PC-E05-01 · Reactores CIL (origen T27-E05-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-01-U01 | Directa | Reactor CIL-01 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-01) | Base B-1 | CIL-01 / AU500-ACT-061 | 221-1 (Cotizado Xinhai) |  |
| PC-E05-01-U02 | Directa | Reactor CIL-02 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-02) | Base B-1 | CIL-02 / AU500-ACT-062 | 221-2 (Cotizado Xinhai) |  |
| PC-E05-01-U03 | Directa | Reactor CIL-03 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-03) | Base B-1 | CIL-03 / AU500-ACT-063 | 221-3 (Cotizado Xinhai) |  |
| PC-E05-01-U04 | Directa | Reactor CIL-04 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-04) | Base B-1 | CIL-04 / AU500-ACT-064 | 221-4 (Cotizado Xinhai) |  |
| PC-E05-01-U05 | Directa | Reactor CIL-05 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-05) | Base B-1 | CIL-05 / AU500-ACT-065 | 221-5 (Cotizado Xinhai) |  |
| PC-E05-01-U06 | Directa | Reactor CIL-06 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-06) | Base B-1 | CIL-06 / AU500-ACT-066 | — | El gemelo CIL modela 5 tanques CIL (decisión D-01) |
| PC-E05-01-U07 | Directa | Reactor CIL-07 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-07) | Base B-1 | CIL-07 / AU500-ACT-067 | — | Base PBO con 8 CIL; el gemelo CIL modela 5 (decisión D-01) |
| PC-E05-01-U08 | Directa | Reactor CIL-08 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-08) | Base B-1 | CIL-08 / AU500-ACT-068 | — | Base PBO con 8 CIL; el gemelo CIL modela 5 (decisión D-01) |

### PC-E05-02 · agitadores (origen T27-E05-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-02-U01 | Directa | Agitadores de reactores · AGT-CIL-01 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-01 / AU500-ACT-053 | — |  |
| PC-E05-02-U02 | Directa | Agitadores de reactores · AGT-CIL-02 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-02 / AU500-ACT-054 | — |  |
| PC-E05-02-U03 | Directa | Agitadores de reactores · AGT-CIL-03 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-03 / AU500-ACT-055 | — |  |
| PC-E05-02-U04 | Directa | Agitadores de reactores · AGT-CIL-04 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-04 / AU500-ACT-056 | — |  |
| PC-E05-02-U05 | Directa | Agitadores de reactores · AGT-CIL-05 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-05 / AU500-ACT-057 | — |  |
| PC-E05-02-U06 | Directa | Agitadores de reactores · AGT-CIL-06 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base B-1 | AGT-CIL-06 / AU500-ACT-058 | — | Faltan AGT-CIL-07/08 para CIL-07/08 en PBO (brecha G-03) |

### PC-E05-03 · cribas interetapa (origen T27-E05-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-03-U01 | Directa | Cribas de transferencia interetapa · SCR-CIL-01 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-01 / AU500-ACT-085 | 223 (Cotizado Xinhai) | 5 mallas SY500 (mismo modelo) |
| PC-E05-03-U02 | Directa | Cribas de transferencia interetapa · SCR-CIL-02 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-02 / AU500-ACT-086 | — |  |
| PC-E05-03-U03 | Directa | Cribas de transferencia interetapa · SCR-CIL-03 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-03 / AU500-ACT-087 | — |  |
| PC-E05-03-U04 | Directa | Cribas de transferencia interetapa · SCR-CIL-04 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-04 / AU500-ACT-088 | — |  |
| PC-E05-03-U05 | Directa | Cribas de transferencia interetapa · SCR-CIL-05 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base B-1 | SCR-CIL-05 / AU500-ACT-089 | — |  |

### PC-E05-04 · bombas (origen T27-E05-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-04-U01 | Por analogía | Bombas de transferencia o bajo flujo · PMP-301A | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · servicio de P-300 | 1 posición · alcance por confirmar | 7,5 kW con VFD (3,1 kW al eje) | Ampliado | PMP-301A / AU500-ACT-043 | — |  |
| PC-E05-04-U02 | Por analogía | Bombas de transferencia o bajo flujo · PMP-301B | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · reserva idéntica de PMP-301A | 1 posición · alcance por confirmar | 7,5 kW con VFD (reserva, 3,1 kW al eje en servicio) | Ampliado | PMP-301B / AU500-ACT-044 | — |  |
| PC-E05-04-U03 | Directa | Bomba sumergible de sumidero (muro de contención CIL) | 40PV-SP | 1 | 5,5 | Solo gemelo CIL | — | 227B (Incluido en instalación) | Sumidero del muro de contención CIL |

### PC-E05-05 · instrumentación (origen T27-E05-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-05-U01 | Directa | Caseta de analizadores del tanque CIL 1 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | — | AP-301 (No cotizado / propuesto) | Caseta de analizadores |
| PC-E05-05-U02 | Directa | Caseta de analizadores del tanque CIL 3 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | — | AP-303 (No cotizado / propuesto) | Caseta de analizadores |
| PC-E05-05-U03 | Directa | Caseta de analizadores del tanque CIL 5 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Solo gemelo CIL | — | AP-305 (No cotizado / propuesto) | Caseta de analizadores |
| PC-E05-05-U04 | Directa | Paneles de válvulas y rotámetros de aire en la pasarela (5 un., uno por tanque) | Montaje en obra · rotámetro de vidrio DN50 (0–300 Nm³/h) y DN25 (0–100 Nm³/h) · FCV-341…345 y FIT-351…355 para el lazo de O₂ (R-119) | 5 | 0 | Solo gemelo CIL | — | PA-301 (Incluido en instalación) | Paneles de aire y rotámetros por tanque (lazo O₂ R-119) |

### PC-E05-06 · Criba de seguridad de carbón (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-06-U01 | Directa | Criba de seguridad de colas | DZS0918 · big-bag 1 m³ · pórtico 1 t | 1 | 0,75 | Base B-1 | SC-04-402 / AU500-ACT-083 | 216-2 (Cotizado Xinhai) |  |

### PC-E05-07 · sistema de transferencia de carbón (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E05-07-U01 | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-01 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-01 / AU500-ACT-097 | 224 (Cotizado Xinhai) | 5 airlifts KT-100 |
| PC-E05-07-U02 | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-02 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-02 / AU500-ACT-098 | — |  |
| PC-E05-07-U03 | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-03 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-03 / AU500-ACT-099 | — |  |
| PC-E05-07-U04 | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-04 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-04 / AU500-ACT-100 | — |  |
| PC-E05-07-U05 | Directa | Air-lift, eductores o bombas de carbón · TR-CIL-05 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base B-1 | TR-CIL-05 / AU500-ACT-101 | — |  |
| PC-E05-07-U06 | Directa | Paquete de transferencia y mallas | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | CT-04-403 / AU500-ACT-069 | — |  |

Posiciones sin unidad en los gemelos base: PC-E05-08 (muestreador de pulpa).

## PC-E06 — Separación y preparación de carbón cargado

### PC-E06-01 · Criba de recuperación (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-01-U01 | Directa | Criba de carbón cargado | DZS0918 | 2 servicios | 0,75 | Base B-1 | SC-04-401 / AU500-ACT-082 | 216-3 (Cotizado Xinhai) |  |

### PC-E06-02 · recipiente de carbón cargado (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-02-U01 | Directa | Tanque recepción/amortiguación | Incluido en XH-1000 · plano AU500-400-PRO-DTI-001 | PV · alcance físico | 1,5 | Corresp. histórica | TK-CAR-101 / AU500-ACT-144 | TK-001 (Incluido en instalación) |  |
| PC-E06-02-U02 | Por analogía | Pesaje de lote | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | WIT-CAR-101 / AU500-ACT-152 | — |  |

### PC-E06-03 · sistema de transferencia (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-03-U01 | Directa | Transferencia carbón cargado | Propuesto · 80 mm paso libre · 25 m³/h · H ≈ 12 m · 4 kW con variador | PV · alcance físico | 4 | Corresp. histórica | P-CAR-101 / AU500-ACT-127 | P-216 (No cotizado / propuesto) |  |
| PC-E06-03-U02 | Por analogía | Bomba de agua clarificada | Propuesto · centrífugas 20 m³/h · 30 m · 5,5 kW c/u · DTI-001 | PV · alcance físico | 5,5 | Corresp. histórica | P-RW-P / AU500-ACT-130 | P-001 (No cotizado / propuesto) |  |

### PC-E06-04 · módulo de lavado de carbón segregado (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-04-U01 | Directa | Lavado y enjuague segregados | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | WS-05-501 / AU500-ACT-153 | — |  |
| PC-E06-04-U02 | Directa | Bomba dosificadora de HCl 32 % | Propuesto · diafragma PTFE · cabezal PVDF · 200 L/h · 6 bar · 0,37 kW | 1 | 0,37 | Solo gemelo CIL | — | 400-P-003 (No cotizado / propuesto) | Dosificación HCl |
| PC-E06-04-U03 | Directa | Bomba dosificadora de NaOH para la neutralización | Propuesto · diafragma · cabezal PP · 300 L/h · 0,37 kW (R-116) | 1 | 0,37 | Solo gemelo CIL | — | 400-P-004 (No cotizado / propuesto) | Dosificación NaOH |
| PC-E06-04-U04 | Directa | Bomba vertical de descarga del agua neutralizada | Propuesto · vertical en voladizo, sin cojinete sumergido · PP · 10 m³/h · 20 m · 3 kW | 1 | 3 | Solo gemelo CIL | — | 400-P-005 (No cotizado / propuesto) | Descarga de agua neutralizada |
| PC-E06-04-U05 | Directa | Tanque de neutralización del lavado ácido con agitador | Propuesto · Ø2,2 × 2,4 m · 9,1 m³ brutos / 8 m³ útiles · PP-H · agitador 2,2 kW · en fosa | 1 | 2,2 | Solo gemelo CIL | — | 400-TK-003 (No cotizado / propuesto) | Neutralización del lavado ácido |
| PC-E06-04-U06 | Directa | Instrumentación y control del lavado ácido (E/S remotas) | Propuesto · tablero de E/S remotas en el PLC del XH-1000 (RT-001) · 24 V CC · aire de instrumentos | 1 | 0,5 | Solo gemelo CIL | — | RIO-401 (No cotizado / propuesto) | E/S remotas del lavado ácido |
| PC-E06-04-U07 | Directa | Transferencia de servicio de lavado | Propuesto · PVDF · 6 m³/h · 15 m · 1,5 kW c/u (R-116) | PV · alcance físico | 1,5 | Corresp. histórica | P-AW-101 / AU500-ACT-126 | 400-P-002 (No cotizado / propuesto) |  |
| PC-E06-04-U08 | Directa | Lavado/acondicionamiento segregado | Propuesto · Ø1,2 × 3,5 m T/T · 4 m³ · PRFV viniléster · ≈ 1 t de carbón por lote | PV · alcance físico | ND | Corresp. histórica | TK-AW-101 / AU500-ACT-141 | C-002 (No cotizado / propuesto) | Columna de lavado ácido |
| PC-E06-04-U09 | Directa | Almacenamiento segregado de servicio de lavado de carbón | Propuesto · Ø1,7 × 2,8 m · 6,4 m³ brutos (6 m³ nominales) · PP-H | PV · alcance físico | ND | Corresp. histórica | TK-AW-ST-P / AU500-ACT-142 | TK-002 (No cotizado / propuesto) |  |
| PC-E06-04-U10 | Por analogía | Agua de enjuague | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | TK-RW-101 / AU500-ACT-150 | — |  |

### PC-E06-05 · contención (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E06-05-U01 | Directa | Pisos antiácidos, canaletas y sumideros del lavado ácido y de la sala química | Propuesto · viniléster (dique) y epoxi-novolac (salas) · canaleta G29 de PRFV con rejilla | 1 | 0 | Solo gemelo CIL | — | PA-401 (No cotizado / propuesto) | Pisos antiácidos |
| PC-E06-05-U02 | Directa | Sumidero contenido | Propuesto · fosa 0,45 × 0,45 × 0,8 m · bomba vertical de PP 0,75 kW · ≈ 3 m³/h a 12 m | 1 conjunto | 0,75 | Corresp. histórica | SMP-P0-01 / AU500-ACT-140 | SU-402 (No cotizado / propuesto) |  |

## PC-E07 — Elución Zadra a presión controlada

### PC-E07-01 · Módulo de elución (origen T18-E01-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-01-U01 | Por analogía | Bomba y recirculación | Incluidas en XH-1000 · 1+1 · 4,2 m³/h · 0,6 MPa | 1 servicio; redundancia a evaluar | ND | Base B-1 | PU-05-505 / AU500-ACT-135 | P-401 (Incluido en instalación) |  |
| PC-E07-01-U02 | Directa | Paquete de recuperación | XH-1000 | 1 registro funcional | 120 | Paquete | PK-05-301 / AU500-ACT-132 | — |  |
| PC-E07-01-U03 | Directa | Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento | Propuesta del gemelo · 4 módulos + tanques y tableros sueltos · confirmar con el plano general de Xinhai (lista 100 · 116) | 1 | 0 | Solo gemelo CIL | — | SK-401 (Incluido en instalación) | Módulos (skids) del XH-1000 |
| PC-E07-01-U04 | Por analogía | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución | Propuesto · 18 soportes (zapatas PTFE, guías, 2 anclajes, colgantes rígidos y 2 de resorte) · aislamiento 50 mm + Al | 1 | 0 | Solo gemelo CIL | — | SP-401 (No cotizado / propuesto) | Soportes y aislamiento del lazo caliente |
| PC-E07-01-U05 | Por analogía | Filtro de protección | Incluido en XH-1000 | PV · alcance físico | ND | Corresp. histórica | FL-EL-101 / AU500-ACT-119 | F-001 (Incluido en instalación) |  |

### PC-E07-02 · columnas (origen T18-E01-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-02-U01 | Directa | Columna Zadra a presión controlada | XH-1000 · 1 t carbón/lote · 145 °C · 0,40 MPa (diseño 180 °C / 0,80 MPa) · ID 1000 × 3 600 mm T/T · ápice +1,00 · TL +1,87 / +5,47 (R-051) | 1 paquete a cotizar | 120 | Base B-1 | CL-05-502 / AU500-ACT-109 | 301 (Cotizado Xinhai) | Paquete XH-1000 (Zadra a presión) |

### PC-E07-03 · intercambiador (origen T18-E01-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-03-U01 | Por analogía | Calentador del lazo | Incluidos en XH-1000 · 3 × 30 kW · 145 °C | 1 | 120 | Base B-1 | HT-05-504 / AU500-ACT-123 | E-001 (Incluido en instalación) |  |
| PC-E07-03-U02 | Directa | Recuperador térmico | Incluido en XH-1000 | 1 si seleccionado | ND | Base B-1 | HX-05-503 / AU500-ACT-124 | HE-001 (Incluido en instalación) |  |
| PC-E07-03-U03 | Por analogía | Condensador según sistema OEM | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CD-101 / AU500-ACT-107 | — |  |
| PC-E07-03-U04 | Directa | Enfriador de eluato | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CL-01 / AU500-ACT-108 | — |  |
| PC-E07-03-U05 | Por analogía | Sistema agua enfriamiento | PV · modelo de suministro | 1 paquete | PV / NA | Corresp. histórica | CWS-101 / AU500-ACT-111 | — |  |

### PC-E07-05 · Sistema de protección de presión (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-05-U01 | Directa | Alivio y descarga confinada | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | PSV-EL-P / AU500-ACT-134 | — |  |

### PC-E07-06 · sistema de control independiente (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-06-U01 | Directa | Tablero control | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | CP-301 / AU500-ACT-110 | — |  |
| PC-E07-06-U02 | Directa | HMI local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | HMI-101 / AU500-ACT-121 | — |  |
| PC-E07-06-U03 | Directa | PLC local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Corresp. histórica | PLC-101 / AU500-ACT-133 | — |  |

### PC-E07-07 · recipiente de solución (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-07-U01 | Directa | Tanque solución pobre | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-BR-101 / AU500-ACT-143 | — |  |
| PC-E07-07-U02 | Directa | Tanque de solución eluyente | Incluido en XH-1000 · Ø1,8 × 2,0 m · ≈ 5 m³ · inoxidable 304 · pH > 13,5 | PV · alcance físico | 0,75 | Corresp. histórica | TK-EL-101 / AU500-ACT-146 | 400-TK-005 (Incluido en instalación) |  |
| PC-E07-07-U03 | Directa | Tanque solución rica | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-PR-101 / AU500-ACT-149 | — |  |

### PC-E07-08 · contención (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E07-08-U01 | Directa | Bomba sumidero | Propuesto · fosa 1,2 × 1,2 × 1,5 m (2,2 m³) · bomba vertical 3 kW · 15 m³/h | 1 conjunto | 3 | Corresp. histórica | P-SMP-101 / AU500-ACT-131 | SU-401 (No cotizado / propuesto) |  |

Posiciones sin unidad en los gemelos base: PC-E07-04 (instrumentación).

## PC-E08 — Electroobtención

### PC-E08-01 · Celdas (origen T18-E02-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-01-U01 | Directa | Celda de electroobtención | Incluida en XH-1000 · vertical ID 800 × 1 600 LT-LT · tapa bridada DN800 · 350–1 250 A · 2–4 V | 1 paquete; número por ensayo | ND | Base B-1 | EW-05-506 / AU500-ACT-112 | EW-001 (Incluido en instalación) |  |
| PC-E08-01-U02 | Directa | Conjunto de ánodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | ANO-101 / AU500-ACT-102 | — |  |
| PC-E08-01-U03 | Directa | Conjunto de cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | CAT-101 / AU500-ACT-105 | — |  |

### PC-E08-02 · rectificador (origen T18-E02-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-02-U01 | Directa | Rectificador y medición eléctrica | Incluido en XH-1000 · 0–1 250 A / 0–8 V DC · ≈ 12 kVA 380 V | 1 paquete asociado | 120 | Base B-1 | RC-05-507 / AU500-ACT-137 | RT-001 (Incluido en instalación) |  |

### PC-E08-03 · tanque (origen T18-E02-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-03-U01 | Por analogía | Bomba alimentación EW | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | P-EW-101 / AU500-ACT-129 | — |  |

### PC-E08-04 · ventilación (origen T18-E02-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-04-U01 | Directa | Extracción localizada EW | Propuesto · campana + EF-401 (1 500 m³/h) y 2 extractores de cumbrera EF-402A/B (2 × 6 000 m³/h) · Ex d IIC T1 | PV · alcance físico | 3 | Corresp. histórica | CAB-EW-101 / AU500-ACT-104 | EF-401 (No cotizado / propuesto) |  |
| PC-E08-04-U02 | Por analogía | Detección fija y aviso | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | GD-EL-P / AU500-ACT-120 | — |  |

### PC-E08-05 · filtros (origen T18-E02-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-05-U01 | Por analogía | Tanque filtro PPR de lodos | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | FT-101 / AU500-ACT-169 | — |  |

### PC-E08-06 · Sistema de recolección de producto (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E08-06-U01 | Directa | Estación recuperación cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | WSH-EW-101 / AU500-ACT-154 | — |  |

## PC-E09 — Regeneración y retorno de carbón

### PC-E09-01 · Horno de regeneración (origen T18-E03-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-01-U01 | Directa | Regeneración térmica de carbón | Propuesto · Ø0,76 × 8,2 m · 3 zonas × 30 kW · 650–750 °C · 100 kg/h (10–11 h/d) · 2 rpm | 1 paquete | 90 | Base B-1 | KL-05-508 / AU500-ACT-125 | K-501 (No cotizado / propuesto) |  |
| PC-E09-01-U02 | Directa | Tablero de control y fuerza del horno | Propuesto · PLC + HMI · 3 controladores de potencia a tiristores de 30 kW · VFD del tubo y del tornillo · UPS del motor auxiliar | 1 | 0 | Solo gemelo CIL | — | CP-501 (No cotizado / propuesto) | Tablero del horno de regeneración |
| PC-E09-01-U03 | Por analogía | Generador eléctrico de vapor para la activación en el horno (reserva) | Propuesto · ~50 kg/h · 0,4 MPa · 36 kW · en reserva | 1 | 36 | Solo gemelo CIL | — | SG-501 (No cotizado / propuesto) | Generador de vapor (reserva) |

### PC-E09-02 · enfriador (origen T18-E03-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-02-U01 | Directa | Tanque temple/enfriamiento | Propuesto · Ø1,2 × 1,3 m · 1,4 m³ · inox 304 | 1 | ND | Corresp. histórica | QUENCH-101 / AU500-ACT-136 | QT-501 (No cotizado / propuesto) |  |

### PC-E09-03 · criba (origen T18-E03-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-03-U01 | Directa | Clasificador carbón regenerado | Propuesto · vibratoria lineal 0,8 × 1,6 m · corte 0,8 mm · 2 × 0,37 kW | PV · alcance físico | 0,75 | Corresp. histórica | SCR-CAR-201 / AU500-ACT-139 | FS-501 (No cotizado / propuesto) |  |
| PC-E09-03-U02 | Por analogía | Contención finos carbón | PV · modelo de suministro | 2 servicios | PV / NA | Corresp. histórica | TK-FIN-101 / AU500-ACT-147 | — |  |

### PC-E09-04 · transportador (origen T18-E03-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-04-U01 | Por analogía | Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t | Propuesto · IPE300 · 4,5 m · gancho a +5,60 | 1 | 3,4 | Solo gemelo CIL | — | MR-901 (No cotizado / propuesto) | Monorriel de sacos de carbón |
| PC-E09-04-U02 | Directa | Eductor/transferencia retorno | PV · modelo de suministro | 1 servicio | PV / NA | Corresp. histórica | P-CAR-201 / AU500-ACT-128 | — |  |

### PC-E09-05 · Sistema de desaguado (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-05-U01 | Directa | Sumidero y bomba sumergible del área de regeneración | Propuesto · 40PV-SP equivalente · 8 m³/h · 15 m | 1 | 5,5 | Solo gemelo CIL | — | SU-501 (No cotizado / propuesto) | Sumidero de regeneración |
| PC-E09-05-U02 | Directa | Tolva carbón | Propuesto · carbón eluido 1 t/d (1 lote) · criba 0,9 × 1,8 m · tolva 3,0 m³ · tornillo Ø200 con VFD · 3 kW | 1 | 3 | Corresp. histórica | HOP-101 / AU500-ACT-122 | DS-501 (No cotizado / propuesto) |  |
| PC-E09-05-U03 | Directa | Criba desaguadora carbón | Incluido en XH-1000 | 2 servicios | 0,75 | Corresp. histórica | SCR-102 / AU500-ACT-138 | TK-004 (Incluido en instalación) |  |

### PC-E09-06 · recipiente de carbón regenerado (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E09-06-U01 | Directa | Tanque carbón regenerado | Propuesto · Ø1,6 × 1,8 m (3,6 m³) · agitador 1,5 kW · bomba de impulsor retraído 10 m³/h · 2,2 kW | PV · alcance físico | 4 | Corresp. histórica | TK-CAR-201 / AU500-ACT-145 | RC-501 (No cotizado / propuesto) |  |
| PC-E09-06-U02 | Por analogía | Acondicionamiento carbón fresco | Propuesto · Ø1,8 × 1,8 m (4,6 m³) · agitador 4 kW · bomba 1,5 kW | 2 servicios | 5,5 | Corresp. histórica | TK-FRESH-101 / AU500-ACT-148 | AT-901 (No cotizado / propuesto) |  |

Posiciones sin unidad en los gemelos base: PC-E09-07 (control de emisiones).

## PC-E10 — Acondicionamiento de relaves y recuperación de agua

### PC-E10-01 · Espesador (origen T27-E06-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-01-U01 | Por analogía | Clarificación y separación de finos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-SC-001 / AU500-ACT-203 | — |  |
| PC-E10-01-U02 | Directa | Espesador de relaves | PV · modelo de suministro | PV · alcance físico | 11 | Especializado / interfaz | 700-TH-001 / AU500-ACT-204 | — |  |

### PC-E10-02 · filtro (origen T27-E06-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-02-U01 | Directa | Prensa A B-1 | XMZ-500/2000 | 1 | 5,5 | Base B-1 | FP-07-404A / AU500-ACT-220 | 404-1 (Cotizado Xinhai) |  |
| PC-E10-02-U02 | Directa | Prensa B B-1 | XMZ-500/2000 | 1 | 5,5 | Base B-1 | FP-07-404B / AU500-ACT-221 | 404-2 (Cotizado Xinhai) |  |
| PC-E10-02-U03 | Por analogía | Hidrociclón de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | HC-726-P / AU500-ACT-224 | — |  |
| PC-E10-02-U04 | Por analogía | Criba de desaguado de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | SCR-727-P / AU500-ACT-228 | — |  |

### PC-E10-03 · bombas (origen T27-E06-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-03-U01 | Directa | Bombas de transferencia de relaves · 700-BR-001 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-001 / AU500-ACT-199 | — |  |
| PC-E10-03-U02 | Directa | Bombas de transferencia de relaves · 700-BR-002 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-002 / AU500-ACT-200 | — |  |
| PC-E10-03-U03 | Directa | Bomba de alimentación del filtro | XPB4/3E-HH · 2+1 | 1 por arreglo a definir | 55 | Especializado / interfaz | 700-PP-001 / AU500-ACT-202 | 402 (Cotizado Xinhai) |  |
| PC-E10-03-U04 | Directa | Bombas de retorno de agua | IS65-40-200 · 1+1 | Servicio con reserva a evaluar | 7,5 | Especializado / interfaz | 700-WP-001 / AU500-ACT-205 | 503 (Cotizado Xinhai) |  |
| PC-E10-03-U05 | Por analogía | Sumidero y bombeo de contingencia | SJ4,5×5,0 / SJ4,5×5,0 / XPA100/100 · 80 m³/h · 30 m · 1+1 | PV · alcance físico | 7.5 / 7.5 / 15 | Especializado / interfaz | SMP-720-P / AU500-ACT-229 | 501-1 · 501-2 · 502 (Cotizado Xinhai) | Bombas del tanque 501 Tanques pulmón de rebalses |

### PC-E10-04 · tanque de agua recuperada (origen T27-E06-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-04-U01 | Directa | Recepción de filtrado | Configuración y potencia PV | 1 función | PV / NA | Base B-1 | TK-08-801 / AU500-ACT-271 | — |  |
| PC-E10-04-U02 | Directa | Tanques de agua recuperada | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-WT-001 / AU500-ACT-206 | — |  |
| PC-E10-04-U03 | Por analogía | Colector y manejo de filtrado | 65QV-SP · 1+1 | PV · alcance físico | 15 | Especializado / interfaz | FTK-716-P / AU500-ACT-222 | 406 (Cotizado Xinhai) |  |

### PC-E10-05 · instalación de relaves (origen T27-E06-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-05-U01 | Por analogía | Bandas de torta | TD75-8063 · L = 18 m / TD75-8063 · L = 18 m | 1 sistema | 15 | Especializado / interfaz | CV-717-P / AU500-ACT-209 | 405-1 · 405-2 (Cotizado Xinhai) |  |
| PC-E10-05-U02 | Directa | Instalación de relaves filtrados | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | TSF-718-P / AU500-ACT-235 | — |  |

### PC-E10-06 · Módulo de tratamiento de efluentes (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-06-U01 | Directa | Tratamiento B-1 | Propuesto · Ø3,6 × 4,3 m · acero revestido · agitador 5,5 kW · difusor de aire / Propuesto · Ø3,6 × 4,3 m · acero revestido · agitador 5,5 kW · difusor de aire | Número según prueba | 5.5 / 5.5 | Base B-1 | DT-07-701 / AU500-ACT-211 | DTX-1 · DTX-2 (No cotizado / propuesto) | Detox INCO SO₂/aire en el gemelo CIL (R-118) |
| PC-E10-06-U02 | Directa | Pulmón B-1 | Propuesto · Ø5,0 × 4,0 m · 57 m³ activos · agitador 7,5 kW | PV · alcance físico | 7,5 | Base B-1 | TK-07-702 / AU500-ACT-234 | TK-601 (No cotizado / propuesto) |  |
| PC-E10-06-U03 | Directa | Tratamiento y segregación | Tecnología y potencia PV | 1 función | PV / NA | Base B-1 | WT-08-803 / AU500-ACT-275 | — |  |
| PC-E10-06-U04 | Directa | Agitador del reactor | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-AG-001 / AU500-ACT-197 | — |  |
| PC-E10-06-U05 | Directa | Sopladores de tratamiento | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-BL-001 / AU500-ACT-198 | — |  |
| PC-E10-06-U06 | Directa | Distribución y difusores | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | 700-DIF-001 / AU500-ACT-201 | — |  |
| PC-E10-06-U07 | Directa | Sistema reactivos detox | Selección especializada; interfaz 07 | 1 sistema | PV / NA | Especializado / interfaz | 800-SO2-001 / AU500-ACT-253 | — |  |
| PC-E10-06-U08 | Por analogía | Drenajes de contacto y no contacto | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | DRN-719-P / AU500-ACT-210 | — |  |
| PC-E10-06-U09 | Directa | Sistema de reactivos de tratamiento | Propuesto · TK-602 SMBS Ø2,0 × 2,2 · TK-603 CuSO₄ Ø1,4 × 1,6 · TK-604 cal Ø1,8 × 2,0 · 5 bombas dosificadoras · B-601A/B 450 Nm³/h · 60 kPa · 11 kW (1+1) | 1 paquete | 22 | Especializado / interfaz | DT-RQ-715-P / AU500-ACT-212 | RS-601 (No cotizado / propuesto) |  |
| PC-E10-06-U10 | Directa | Recepción y ecualización | SJ4,5×5,0 · nivel fijo por rebose N7 (+4,80) | 1 paquete | 7,5 | Especializado / interfaz | EQ-712-P / AU500-ACT-213 | 401 (Cotizado Xinhai) | Tanque de acondicionamiento previo a detox |
| PC-E10-06-U11 | Directa | Retención de corrientes no conformes | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RET-721-P / AU500-ACT-227 | — |  |
| PC-E10-06-U12 | Directa | Retención no conforme | Interfaz RET-721-P, no duplicar | PV | PV / NA | Especializado / interfaz | SV-815-P / AU500-ACT-266 | — |  |

### PC-E10-07 · muestreador de descarga (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-07-U01 | Directa | Muestreo colas, tratadas, filtrado y torta · SP-701 | Propuesto · cortador lineal inox · ranura 15 mm · 0,37 kW · carrusel de 8 frascos | 4 puntos | 0,37 | Ampliado | SP-701 / AU500-ACT-230 | SP-382 (No cotizado / propuesto) |  |
| PC-E10-07-U02 | Directa | Muestreo colas, tratadas, filtrado y torta · SP-702 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-702 / AU500-ACT-231 | — |  |
| PC-E10-07-U03 | Directa | Muestreo colas, tratadas, filtrado y torta · SP-703 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-703 / AU500-ACT-232 | — |  |
| PC-E10-07-U04 | Directa | Muestreo colas, tratadas, filtrado y torta · SP-704 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-704 / AU500-ACT-233 | — |  |
| PC-E10-07-U05 | Directa | Puntos de muestreo y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-722-P / AU500-ACT-226 | — |  |
| PC-E10-07-U06 | Por analogía | Control de calidad del agua | Interfaz LAB-722-P y 700-SC | 1 sistema | PV / NA | Especializado / interfaz | QW-813-P / AU500-ACT-262 | — |  |

### PC-E10-08 · monitoreo ambiental (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E10-08-U01 | Directa | Monitoreo geotécnico y ambiental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GEO-724-P / AU500-ACT-223 | — |  |

## PC-E11 — Servicios transversales

### PC-E11-01 · Subestación (origen T27-E07-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-01-U01 | Directa | Puesta a tierra y equipotencialidad | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-ER-001 / AU500-ACT-289 | — |  |
| PC-E11-01-U02 | Directa | Medición eléctrica y servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-MET-001 / AU500-ACT-298 | — |  |
| PC-E11-01-U03 | Directa | Compensación reactiva / filtros | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-PF-001 / AU500-ACT-300 | — |  |
| PC-E11-01-U04 | Directa | Celdas de media tensión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SG-001 / AU500-ACT-306 | — |  |
| PC-E11-01-U05 | Directa | Protección transitoria / rayos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SPD-001 / AU500-ACT-307 | — |  |
| PC-E11-01-U06 | Directa | Subestación / acometida | 2 × 1 250 kVA (estimado) | 1 sistema, capacidad por demanda | ND | Especializado / interfaz | 900-SS-001 / AU500-ACT-308 | SE-001 (No cotizado / propuesto) |  |
| PC-E11-01-U07 | Directa | Transformador de potencia | PV · modelo de suministro | 1 sistema, capacidad por demanda | PV / NA | Especializado / interfaz | 900-TR-001 / AU500-ACT-310 | — |  |

### PC-E11-02 · MCC (origen T27-E07-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-02-U01 | Por analogía | Tablero general del edificio de elución y tablero de calentadores CP-E001 | Propuesto · DB-401 400 A 380 V · CP-E001 3 × 30 kW con tiristores · IP54 · ventilación forzada | 1 | 0 | Solo gemelo CIL | — | DB-401 (No cotizado / propuesto) | Tablero del edificio de elución |
| PC-E11-02-U02 | Directa | Alimentadores y bandejas | Propuesto · escalera galvanizada en caliente · 400 / 300 / 200 mm · +4,30 | PV · alcance físico | ND | Especializado / interfaz | 900-CAB-001 / AU500-ACT-285 | BC-401 (No cotizado / propuesto) |  |
| PC-E11-02-U03 | Directa | Tablero general BT | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 900-MDB-001 / AU500-ACT-297 | — |  |
| PC-E11-02-U04 | Directa | Variadores de frecuencia | 30 kW / 37 kW / 55 kW | Según servicios | ND | Especializado / interfaz | 900-VFD-001 / AU500-ACT-313 | 208 · 212 · 403 (Cotizado Xinhai) |  |
| PC-E11-02-U05 | Directa | CCM, PLC/HMI y servicios | PV · modelo de suministro | PV · alcance físico | 55 | Especializado / interfaz | CCM-725-P / AU500-ACT-208 | — |  |
| PC-E11-02-U06 | Directa | Centro de control de motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Especializado / interfaz | MCC-09-901 / AU500-ACT-320 | — |  |
| PC-E11-02-U07 | Directa | Centro control motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Corresp. histórica | CCM-EL-101 / AU500-ACT-106 | — |  |

### PC-E11-03 · PLC/SCADA (origen T27-E07-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-03-U01 | Directa | Historiador y enlace al balance | PV · modelo de suministro | 1 arquitectura | PV / NA | Base B-1 | HIS-09-904 / AU500-ACT-317 | — |  |
| PC-E11-03-U02 | Directa | Gemelo digital | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Ampliado | DT-901 / AU500-ACT-316 | — |  |
| PC-E11-03-U03 | Directa | Instrumentación y control | Interfaz INS-723-P / 900-IC | 1 sistema | PV / NA | Especializado / interfaz | IA-817-P / AU500-ACT-258 | — |  |
| PC-E11-03-U04 | Directa | Instrumentación y automatización | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | INS-723-P / AU500-ACT-225 | — |  |
| PC-E11-03-U05 | Directa | PLC/SCADA servicios | PV · modelo de suministro | 1 arquitectura | PV / NA | Especializado / interfaz | PLC-09-902 / AU500-ACT-321 | — |  |

### PC-E11-04 · laboratorio (origen T27-E07-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-04-U01 | Directa | Gestión de laboratorio y custodia | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Base B-1 | LIMS-09-903 / AU500-ACT-319 | — |  |
| PC-E11-04-U02 | Directa | Laboratorio central (interfaz) | Propuesto · 3 salas · AA + 2 hornos de fusión + mufla | PV · alcance físico | 42 | Especializado / interfaz | LAB-09-905 / AU500-ACT-318 | LAB-01 (No cotizado / propuesto) |  |
| PC-E11-04-U03 | Por analogía | Estación de control y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-608 / AU500-ACT-174 | — |  |
| PC-E11-04-U04 | Directa | Puntos de muestreo | Laboratorio central | 1 sistema | PV / NA | Especializado / interfaz | LB-818-P / AU500-ACT-259 | — |  |

### PC-E11-05 · taller (origen T27-E07-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-05-U01 | Directa | Taller y mantenimiento | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-WS-001 / AU500-ACT-314 | — |  |

### PC-E11-06 · sistemas de emergencia (origen T27-E07-06)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-06-U01 | Directa | Transferencia de emergencia | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-ATS-001 / AU500-ACT-281 | — |  |
| PC-E11-06-U02 | Directa | Banco de baterías | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-BAT-001 / AU500-ACT-282 | — |  |
| PC-E11-06-U03 | Directa | Red incendio y detección | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FH-001 / AU500-ACT-290 | — |  |
| PC-E11-06-U04 | Directa | Grupo bombeo incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-001 / AU500-ACT-291 | — |  |
| PC-E11-06-U05 | Por analogía | Transferencia combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-002 / AU500-ACT-292 | — |  |
| PC-E11-06-U06 | Por analogía | Almacenamiento combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FU-001 / AU500-ACT-293 | — |  |
| PC-E11-06-U07 | Directa | Reserva agua contra incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FW-001 / AU500-ACT-294 | — |  |
| PC-E11-06-U08 | Directa | Generador de emergencia | ~300 kVA · cargas críticas | 0/1 según estudio | ND | Especializado / interfaz | 900-GEN-001 / AU500-ACT-295 | GE-001 (No cotizado / propuesto) |  |
| PC-E11-06-U09 | Directa | Iluminación normal y emergencia | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-LT-001 / AU500-ACT-296 | — |  |
| PC-E11-06-U10 | Directa | UPS cargas críticas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-UPS-001 / AU500-ACT-311 | — |  |
| PC-E11-06-U11 | Directa | Protecciones, detección, ventilación | Diseño de seguridad especializado | 1 sistema | PV / NA | Especializado / interfaz | SF-816-P / AU500-ACT-265 | SIS-701 · SIS-702 · SIS-703 · AP-701 (No cotizado / propuesto) | Detección fija de HCN |
| PC-E11-06-U12 | Por analogía | Respaldo cargas críticas | PV · modelo de suministro | 1 fuente crítica o arreglo a definir | PV / NA | Corresp. histórica | UPS-101 / AU500-ACT-151 | — |  |

### PC-E11-07 · Red de agua industrial (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-07-U01 | Directa | Aporte y distribución | Capacidad y potencia PV | 1 función | PV / NA | Base B-1 | TK-08-802 / AU500-ACT-272 | — |  |
| PC-E11-07-U02 | Directa | Medición y totalización por ramal | PV · modelo de suministro | Según número de servicios | PV / NA | Ampliado | FIT-801 / AU500-ACT-256 | — |  |
| PC-E11-07-U03 | Directa | Bombeo de agua de proceso · PMP-801A | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801A / AU500-ACT-260 | — |  |
| PC-E11-07-U04 | Directa | Bombeo de agua de proceso · PMP-801B | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801B / AU500-ACT-261 | — |  |
| PC-E11-07-U05 | Por analogía | Refrigeración común | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-CW-001 / AU500-ACT-286 | — |  |
| PC-E11-07-U06 | Por analogía | Drenajes servicios / condensados | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DRN-001 / AU500-ACT-288 | — |  |
| PC-E11-07-U07 | Directa | Bombas agua proceso · 900-PW-001 | IS65-40-200 | 1 | 7,5 | Especializado / interfaz | 900-PW-001 / AU500-ACT-301 | — |  |
| PC-E11-07-U08 | Directa | Bombas agua proceso · 900-PW-002 | IS65-40-200 | 1 | 7,5 | Especializado / interfaz | 900-PW-002 / AU500-ACT-302 | — |  |
| PC-E11-07-U09 | Directa | Bombas agua servicio PV · 900-PW-003 | ISG50-250A | 1 | 7,5 | Especializado / interfaz | 900-PW-003 / AU500-ACT-303 | — |  |
| PC-E11-07-U10 | Directa | Bombas agua servicio PV · 900-PW-004 | ISG50-250A | 1 | 7,5 | Especializado / interfaz | 900-PW-004 / AU500-ACT-304 | — |  |
| PC-E11-07-U11 | Por analogía | Agua sanitaria y efluente doméstico | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SAN-001 / AU500-ACT-305 | — |  |
| PC-E11-07-U12 | Directa | Red de agua de servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SW-001 / AU500-ACT-309 | — |  |
| PC-E11-07-U13 | Directa | Colectores y ramales | Diámetros, válvulas y medición PV | 1 sistema | PV / NA | Especializado / interfaz | HD-812-P / AU500-ACT-257 | — |  |
| PC-E11-07-U14 | Directa | Recepción agua de aporte | Medición/filtración según fuente | PV | PV / NA | Especializado / interfaz | RW-808-P / AU500-ACT-264 | — |  |
| PC-E11-07-U15 | Directa | Depósito agua de aporte | Balance dinámico | PV | PV / NA | Especializado / interfaz | TK-809-P / AU500-ACT-273 | TK-FW (Incluido en instalación) |  |
| PC-E11-07-U16 | Directa | Bombas de red de proceso | Interfaz 900-PW; selección única | PV | PV / NA | Especializado / interfaz | WP-811-P / AU500-ACT-274 | 504 (Cotizado Xinhai) |  |
| PC-E11-07-U17 | Directa | Depósito de distribución | Reconciliar 700-WT; no duplicar | PV | PV / NA | Especializado / interfaz | WT-810-P / AU500-ACT-276 | TK-PW (Incluido en instalación) |  |

### PC-E11-08 · ventilación (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-08-U01 | Directa | Ventilación servicios | PV · modelo de suministro | Según áreas | PV / NA | Especializado / interfaz | 900-VE-001 / AU500-ACT-312 | — |  |

### PC-E11-09 · gestión de reactivos segregada (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-09-U01 | Directa | Preparación y distribución de reactivos | Paquete y potencia PV | 1 registro funcional | PV / NA | Paquete | RD-08-804 / AU500-ACT-263 | — |  |
| PC-E11-09-U02 | Directa | Distribución y dosificación a CIL | Definido · no cotizado · tanque Ø1,5 × 1,8 m + 2 bombas peristálticas DN25 | 1 interfaz con Etapa 08 | 4,2 | Ampliado | DOS-401 / AU500-ACT-076 | LS-301 (No cotizado / propuesto) |  |
| PC-E11-09-U03 | Directa | Recepción, almacenamiento y dosificación segregada de NaCN | Propuesto · 200 L | 1 sistema | 0,37 | Ampliado | SYS-804 / AU500-ACT-267 | NA-701 (No cotizado / propuesto) |  |
| PC-E11-09-U04 | Directa | Preparación y dosificación de cal | Φ1,5 × 1,5 m · reubicada a E 133 · N 109 / GX150×3000 | 1 sistema | 2,2 | Ampliado | SYS-805 / AU500-ACT-268 | 214 · 215 (Cotizado Xinhai) | Tolva de cal en molienda Tornillo de cal |
| PC-E11-09-U05 | Directa | Preparación y dosificación de floculante | PV · modelo de suministro | 1 sistema si requiere | PV / NA | Ampliado | SYS-806 / AU500-ACT-269 | — |  |
| PC-E11-09-U06 | Directa | Reactivos de elución y acondicionamiento | Propuesto · IBC de 1 m³ en bandeja · diafragma PVDF 0–150 L/h · 0,37 kW | 1 interfaz segregada | 0,37 | Ampliado | SYS-807 / AU500-ACT-270 | NA-401 (No cotizado / propuesto) |  |
| PC-E11-09-U07 | Directa | Tanque preparación NaCN | SJ3.0×3.0, 3 kW ref. | 1 | 3 | Especializado / interfaz | 800-CN-001 / AU500-ACT-236 | 225 (Cotizado Xinhai) |  |
| PC-E11-09-U08 | Directa | Bomba dosificadora 01 | 32CQ-15 · 1+1 | 1 | 0,75 | Especializado / interfaz | 800-DB-001 / AU500-ACT-237 | 226 (Cotizado Xinhai) | Dosificación NaCN |
| PC-E11-09-U09 | Directa | Bomba dosificadora 02 | IH50-32-125 · 1+1 | 1 | 0,75 | Especializado / interfaz | 800-DB-002 / AU500-ACT-238 | 219 (Cotizado Xinhai) | Dosificación de floculante |
| PC-E11-09-U10 | Directa | Bomba dosificadora 03 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-003 / AU500-ACT-239 | — |  |
| PC-E11-09-U11 | Directa | Bomba dosificadora 04 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-004 / AU500-ACT-240 | — |  |
| PC-E11-09-U12 | Directa | Bomba dosificadora 05 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-005 / AU500-ACT-241 | — |  |
| PC-E11-09-U13 | Directa | Bomba dosificadora 06 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-006 / AU500-ACT-242 | — |  |
| PC-E11-09-U14 | Directa | Bomba dosificadora 07 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-007 / AU500-ACT-243 | — |  |
| PC-E11-09-U15 | Directa | Bomba dosificadora 08 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-008 / AU500-ACT-244 | — |  |
| PC-E11-09-U16 | Directa | Bomba dosificadora 09 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-009 / AU500-ACT-245 | — |  |
| PC-E11-09-U17 | Directa | Bomba dosificadora 10 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-010 / AU500-ACT-246 | — |  |
| PC-E11-09-U18 | Directa | Bomba dosificadora 11 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-011 / AU500-ACT-247 | — |  |
| PC-E11-09-U19 | Directa | Tanque floculante A | SJ1.0×1.0, 1,1 kW ref. | 1 | 1,1 | Especializado / interfaz | 800-FL-001 / AU500-ACT-248 | 218 (Cotizado Xinhai) |  |
| PC-E11-09-U20 | Directa | Tanque floculante B | SJ1.0×1.0, 1,1 kW ref. | 1 | 1,1 | Especializado / interfaz | 800-FL-002 / AU500-ACT-249 | — |  |
| PC-E11-09-U21 | Directa | Tanque preparación cal A | SJ1.5×1.5, 1,5 kW ref. | 1 | 1,5 | Especializado / interfaz | 800-LM-001 / AU500-ACT-250 | — |  |
| PC-E11-09-U22 | Directa | Tanque preparación cal B | SJ1.5×1.5, 1,5 kW ref. | 1 | 1,5 | Especializado / interfaz | 800-LM-002 / AU500-ACT-251 | — |  |
| PC-E11-09-U23 | Directa | Almacenamiento seguro reactivos | Por sustancia, segregado | PV | PV / NA | Especializado / interfaz | 800-ST-001 / AU500-ACT-254 | ST-701 (No cotizado / propuesto) |  |
| PC-E11-09-U24 | Directa | Cubetos y drenajes químicos | Segregación, capacidad PV | PV | PV / NA | Especializado / interfaz | CT-814-P / AU500-ACT-255 | SU-701 (No cotizado / propuesto) |  |
| PC-E11-09-U25 | Directa | Ramal de floculante | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | FL-714-P / AU500-ACT-219 | — |  |

### PC-E11-10 · sistema de comunicaciones (origen Nuevo conceptual)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-10-U01 | Directa | Red industrial y comunicaciones | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-NET-001 / AU500-ACT-299 | — |  |

### PC-E11-ND · **Sin posición PC — propuesta a la gobernanza**

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E11-ND-U01 | Sin posición PC | Compresor central, secador y pulmón de aire | PV · modelo de suministro | 1 paquete | PV / NA | Ampliado | AIR-901 / AU500-ACT-315 | — |  |
| PC-E11-ND-U02 | Sin posición PC | Sistema aire/O₂ | Según demanda, interfaz 09 | 1 sistema | PV / NA | Especializado / interfaz | 800-O2-001 / AU500-ACT-252 | — |  |
| PC-E11-ND-U03 | Sin posición PC | Compresor de aire instrumental | Propuesto · 7,5 kW · ≈ 1,2 Nm³/min a 0,8 MPa · pulmón 0,5 m³ | PV · alcance físico | 7,5 | Especializado / interfaz | 900-AC-001 / AU500-ACT-277 | CA-801 (No cotizado / propuesto) |  |
| PC-E11-ND-U04 | Sin posición PC | Filtros, separadores y drenaje | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AF-001 / AU500-ACT-278 | — |  |
| PC-E11-ND-U05 | Sin posición PC | Colector aire instrumental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AH-001 / AU500-ACT-279 | — |  |
| PC-E11-ND-U06 | Sin posición PC | Recipiente aire comprimido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AR-001 / AU500-ACT-280 | — |  |
| PC-E11-ND-U07 | Sin posición PC | Sopladores aire proceso · 900-BL-001 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-001 / AU500-ACT-283 | 222 (Cotizado Xinhai) | ZG-125 1+1 |
| PC-E11-ND-U08 | Sin posición PC | Sopladores aire proceso · 900-BL-002 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-002 / AU500-ACT-284 | — |  |
| PC-E11-ND-U09 | Sin posición PC | Secador de aire | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DR-001 / AU500-ACT-287 | — |  |
| PC-E11-ND-U10 | Sin posición PC | Compresor aire instrumentos | PV · modelo de suministro | 1 servicio | PV / NA | Corresp. histórica | CA-101 / AU500-ACT-103 | — |  |
| PC-E11-ND-U11 | Sin posición PC | Aire de servicio del filtro | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | AIR-728-P / AU500-ACT-207 | — |  |

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)

### PC-E12-01 · Horno (origen T18-E04-01)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-01-U01 | Directa | Horno de fusión y colada | PV · modelo de suministro | 1 registro funcional | Ver condición en Parámetros | Paquete | FN-06-601 / AU500-ACT-168 | — |  |
| PC-E12-01-U02 | Directa | Paquete de fundición | Mufla SX2-25-13S · reactor Ti 1 000 L · tanques PPR 2 000 L ×2 · ácidos 10 t ×2 | 1 registro funcional | 25 | Paquete | PK-06-302 / AU500-ACT-180 | 302 (Cotizado Xinhai) |  |
| PC-E12-01-U03 | Por analogía | Recipientes inoxidables de manejo | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAS-302-P / AU500-ACT-156 | — |  |
| PC-E12-01-U04 | Directa | Crisol de fusión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | CRU-604 / AU500-ACT-158 | — |  |
| PC-E12-01-U05 | Por analogía | Acondicionamiento y secado | PV · modelo de suministro | 1 opción | PV / NA | Especializado / interfaz | DRY-601 / AU500-ACT-159 | — |  |
| PC-E12-01-U06 | Por analogía | Estación de preparación de carga | PV · modelo de suministro | 1 | PV / NA | Especializado / interfaz | MIX-603 / AU500-ACT-175 | — |  |
| PC-E12-01-U07 | Directa | Mufla SX2-25-13S | SX2-25-13S | PV · alcance físico | 25 | Especializado / interfaz | MUF-302-P / AU500-ACT-177 | — |  |
| PC-E12-01-U08 | Por analogía | Recipientes para oro de mufla | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | POT-302-P / AU500-ACT-182 | — |  |
| PC-E12-01-U09 | Directa | Horno de inducción para doré | PV · modelo de suministro | 1 servicio | 5 | Alternativa | IND-101 / AU500-ACT-173 | — |  |

### PC-E12-02 · extracción localizada (origen T18-E04-02)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-02-U01 | Directa | Captación y extracción localizada | PV · modelo de suministro | 1 registro funcional | 2,2 | Paquete | EV-06-602 / AU500-ACT-161 | — |  |
| PC-E12-02-U02 | Por analogía | Recipientes segregados de residuos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BIN-606 / AU500-ACT-157 | — |  |
| PC-E12-02-U03 | Directa | Ventilador del tren de extracción | PV · modelo de suministro | 1 conjunto | 1,042 | Especializado / interfaz | FAN-103 / AU500-ACT-162 | — |  |
| PC-E12-02-U04 | Directa | Instrumentación de emisiones y exposición | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GAS-609-P / AU500-ACT-170 | — |  |
| PC-E12-02-U05 | Directa | Campana de captación localizada | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | HOOD-607 / AU500-ACT-172 | — |  |
| PC-E12-02-U06 | Directa | Depurador de gases | Propuesto · torre de FRP con relleno | 1 conjunto | 5,5 | Especializado / interfaz | SC-102 / AU500-ACT-185 | SCR-401 (No cotizado / propuesto) |  |
| PC-E12-02-U07 | Directa | Extractor axial de mufla | PV · modelo de suministro | PV · alcance físico | 2,2 | Especializado / interfaz | VENT-AX-302-P / AU500-ACT-193 | — |  |
| PC-E12-02-U08 | Directa | Extractor de titanio 4-72 | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VENT-TI-302-P / AU500-ACT-194 | — |  |

### PC-E12-03 · moldes (origen T18-E04-03)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-03-U01 | Directa | Moldes de lingote | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | MOL-605 / AU500-ACT-176 | — |  |
| PC-E12-03-U02 | Directa | Pinzas de crisol | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TONG-302-P / AU500-ACT-191 | — |  |

### PC-E12-04 · báscula (origen T18-E04-04)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-04-U01 | Directa | Balanza de doré | PV · modelo de suministro | 1 conjunto | PV / NA | Base B-1 | WIT-06-603 / AU500-ACT-196 | — |  |
| PC-E12-04-U02 | Directa | Balanza de preparación | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAL-602 / AU500-ACT-155 | — |  |

### PC-E12-05 · bóveda (origen T18-E04-05)

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-05-U01 | Directa | Sistema de trazabilidad y registro audiovisual | Propuesto | 1 sistema | ND | Especializado / interfaz | SEC-101 / AU500-ACT-186 | SEC-401 (No cotizado / propuesto) |  |
| PC-E12-05-U02 | Directa | Interfaz de custodia de producto | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | VLT-101 / AU500-ACT-195 | — |  |

### PC-E12-ND · **Sin posición PC — propuesta a la gobernanza**

| Unidad | Vínculo | Unidad en gemelo base | Modelo / referencia | Cant. | kW | Condición | PBO / UID | Gemelo CIL | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PC-E12-ND-U01 | Sin posición PC | Equipo auxiliar de oxicorte | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | OXA-302-P / AU500-ACT-178 | — |  |
| PC-E12-ND-U02 | Sin posición PC | Bombas resistentes a ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | P-AC-302-P / AU500-ACT-179 | — |  |
| PC-E12-ND-U03 | Sin posición PC | Placas eléctricas | PV · modelo de suministro | PV · alcance físico | Ver condición en Parámetros | Especializado / interfaz | PLT-302-P / AU500-ACT-181 | — |  |
| PC-E12-ND-U04 | Sin posición PC | Bomba de titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | PTI-302-P / AU500-ACT-183 | — |  |
| PC-E12-ND-U05 | Sin posición PC | Reactor revestido en titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RG-302-P / AU500-ACT-184 | — |  |
| PC-E12-ND-U06 | Sin posición PC | Tanque pulmón de gas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | T-GAS-302-P / AU500-ACT-187 | — |  |
| PC-E12-ND-U07 | Sin posición PC | Tanques para ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TK-AC-302-P / AU500-ACT-188 | — |  |
| PC-E12-ND-U08 | Sin posición PC | Tanques elevados PPR | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TKE-302-P / AU500-ACT-189 | — |  |
| PC-E12-ND-U09 | Sin posición PC | Tanque inclinado PPR | PV · modelo de suministro | 1 propuesto | PV / NA | Especializado / interfaz | TKS-302-P / AU500-ACT-190 | — |  |
| PC-E12-ND-U10 | Sin posición PC | Grupo de inyección de agua para vacío | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VAC-302-P / AU500-ACT-192 | — |  |
| PC-E12-ND-U11 | Sin posición PC | Utillaje y placas eléctricas de Etapa 06 | PV · modelo de suministro | PV · alcance físico | PV / NA | Corresp. histórica | HER-302-P / AU500-ACT-171 | — |  |
| PC-E12-ND-U12 | Sin posición PC | Destiladores eléctricos | PV · modelo de suministro | 0 en caso base | 15 | Alternativa | DST-101 / AU500-ACT-160 | — |  |

## Anexo A — Registros funcionales de PBO-500 vinculados a posiciones PC (no se suman)

| Registro PBO | Descripción | Posición PC | Vínculo |
|---|---|---|---|
| FC-E01-001 / AU500-ACT-008 | Tolva, parrilla y chutes | PC-E01-02 | Directa |
| FC-E01-002 / AU500-ACT-009 | Acopios ROM y producto | PC-E01-01 | Directa |
| FC-E01-003 / AU500-ACT-010 | Aforo y corte de campaña | PC-E01-04 | Directa |
| FC-E01-004 / AU500-ACT-011 | Polvo, derrames, drenaje y rechazos | PC-E02-06 | Por analogía |
| FC-E01-005 / AU500-ACT-012 | Protecciones, señales y permisos | PC-E11-06 | Directa |
| FC-E02-001 / AU500-ACT-022 | Colectores, boquillas y tomas | PC-E03-03 | Directa |
| FC-E02-002 / AU500-ACT-023 | Red de agua y sellos | PC-E11-07 | Por analogía |
| FC-E02-003 / AU500-ACT-024 | Medición, caudal y densidad | PC-E03-05 | Directa |
| FC-E02-004 / AU500-ACT-025 | Muestreo de clasificación | PC-E03-06 | Directa |
| FC-E02-005 / AU500-ACT-026 | Lubricación, protecciones y mantenimiento | PC-E11-05 | Por analogía |
| FC-E03-001 / AU500-ACT-038 | Rechazo, captación y manejo de desbaste | PC-E04-ND | Sin posición PC |
| FC-E03-002 / AU500-ACT-039 | A-301 y densimetría | PC-E04-02 | Directa |
| FC-E03-003 / AU500-ACT-040 | Agitadores, aireación y RTD | PC-E04-01 | Directa |
| FC-E03-004 / AU500-ACT-041 | Tomas pareadas de sólido y líquido | PC-E04-05 | Directa |
| FC-E03-005 / AU500-ACT-042 | Instrumentación y protecciones | PC-E04-02 | Directa |
| FC-E04-001 / AU500-ACT-077 | Pesaje, humedad y actividad del carbón | PC-E06-02 | Directa |
| FC-E04-002 / AU500-ACT-078 | Muestreo de pulpa y finos | PC-E05-08 | Directa |
| FC-E04-003 / AU500-ACT-079 | Mallas y arrastre de transferencia | PC-E05-03 | Directa |
| FC-E04-004 / AU500-ACT-080 | Agitación, aireación y RTD | PC-E05-02 | Directa |
| FC-E04-005 / AU500-ACT-081 | Interfaces con lavado, regeneración y relaves | PC-E05-05 | Directa |
| FC-E05-001 / AU500-ACT-113 | Custodia y masa seca de carbón | PC-E06-02 | Directa |
| FC-E05-002 / AU500-ACT-114 | Soluciones y drenajes | PC-E07-08 | Directa |
| FC-E05-003 / AU500-ACT-115 | Presión, alivio e instrumentación | PC-E07-05 | Directa |
| FC-E05-004 / AU500-ACT-116 | Pares térmico e hidráulico | PC-E07-04 | Directa |
| FC-E05-005 / AU500-ACT-117 | Energía y contabilidad EW | PC-E08-02 | Directa |
| FC-E05-006 / AU500-ACT-118 | Finos, actividad y emisiones | PC-E09-07 | Directa |
| FC-E06-001 / AU500-ACT-163 | Recepción EW y preparación de carga | PC-E08-06 | Directa |
| FC-E06-002 / AU500-ACT-164 | Crisol, moldes y metal líquido | PC-E12-01 | Directa |
| FC-E06-003 / AU500-ACT-165 | Captación y gestión de residuos | PC-E12-02 | Directa |
| FC-E06-004 / AU500-ACT-166 | Pesaje y custodia de doré | PC-E12-04 | Directa |
| FC-E06-005 / AU500-ACT-167 | Energía, alarmas y registro de colada | PC-E11-03 | Por analogía |
| FC-E07-001 / AU500-ACT-214 | Licor retenido y filtrado | PC-E10-02 | Directa |
| FC-E07-002 / AU500-ACT-215 | Bombeo, distribución y pulmón | PC-E10-03 | Directa |
| FC-E07-003 / AU500-ACT-216 | Recepción y retorno | PC-E10-04 | Directa |
| FC-E07-004 / AU500-ACT-217 | Transporte y disposición | PC-E10-05 | Directa |
| FC-E07-005 / AU500-ACT-218 | Instrumentación y protecciones | PC-E11-03 | Por analogía |

## Anexo B — Contraste CIL-6 (alternativa; no se suma)

| Registro PBO | Descripción | Posición PC | Vínculo |
|---|---|---|---|
| BLW-401A / AU500-ACT-059 | Sopladores y cabezal de aire · BLW-401A | PC-E11-ND | Sin posición PC |
| BLW-401B / AU500-ACT-060 | Sopladores y cabezal de aire · BLW-401B | PC-E11-ND | Sin posición PC |
| DIF-CIL-01 / AU500-ACT-070 | Lanzas o difusores · DIF-CIL-01 | PC-E05-02 | Por analogía |
| DIF-CIL-02 / AU500-ACT-071 | Lanzas o difusores · DIF-CIL-02 | PC-E05-02 | Por analogía |
| DIF-CIL-03 / AU500-ACT-072 | Lanzas o difusores · DIF-CIL-03 | PC-E05-02 | Por analogía |
| DIF-CIL-04 / AU500-ACT-073 | Lanzas o difusores · DIF-CIL-04 | PC-E05-02 | Por analogía |
| DIF-CIL-05 / AU500-ACT-074 | Lanzas o difusores · DIF-CIL-05 | PC-E05-02 | Por analogía |
| DIF-CIL-06 / AU500-ACT-075 | Lanzas o difusores · DIF-CIL-06 | PC-E05-02 | Por analogía |
| SCR-406 / AU500-ACT-084 | Criba de retención de última etapa | PC-E05-06 | Directa |
| SP-CIL-00 / AU500-ACT-090 | Puntos de muestreo de alimentación y tanques · SP-CIL-00 | PC-E05-08 | Directa |
| SP-CIL-01 / AU500-ACT-091 | Puntos de muestreo de alimentación y tanques · SP-CIL-01 | PC-E05-08 | Directa |
| SP-CIL-02 / AU500-ACT-092 | Puntos de muestreo de alimentación y tanques · SP-CIL-02 | PC-E05-08 | Directa |
| SP-CIL-03 / AU500-ACT-093 | Puntos de muestreo de alimentación y tanques · SP-CIL-03 | PC-E05-08 | Directa |
| SP-CIL-04 / AU500-ACT-094 | Puntos de muestreo de alimentación y tanques · SP-CIL-04 | PC-E05-08 | Directa |
| SP-CIL-05 / AU500-ACT-095 | Puntos de muestreo de alimentación y tanques · SP-CIL-05 | PC-E05-08 | Directa |
| SP-CIL-06 / AU500-ACT-096 | Puntos de muestreo de alimentación y tanques · SP-CIL-06 | PC-E05-08 | Directa |

Fuentes: expediente PC (PC_TECNOLOGIA_R00, PC_ACT_R00, PC_MASTER_001_R00) y ECO-PC-MASTER-001_R00 (Google Drive, carpeta «tecnología prelix+cil»); GEMELO_DIGITAL_3D_PBO500_R05.html; Gemelo digital 3D · Planta CIL 500 t/d. Los vínculos entre unidades y posiciones son propuestas de esta revisión y deben confirmarse.
