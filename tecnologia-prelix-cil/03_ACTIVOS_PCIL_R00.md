# Listado maestro de activos físicos — Gemelo digital prelix + CIL (PCIL)

**Revisión:** R00 · 11-12-2026 · Prediseño conceptual, no apto para construcción.

297 activos físicos en 9 etapas, más 36 registros funcionales y 16 registros de contraste CIL-6, que se mantienen aparte para no duplicar cantidades. Son registros de inventario, no cantidades instaladas verificadas. Si un dato no está en ninguna fuente base, se marca ND o «PV» (por validar), como en el expediente de origen.

Versión para importar al gemelo: [03_ACTIVOS_PCIL_R00.csv](03_ACTIVOS_PCIL_R00.csv) (separador `;`, UTF-8).

## Convenciones

- **TAG:** `PCIL-E<etapa>-<nnn>`. Ficha técnica: `FT-PCIL-E<etapa>-<nnn>`. PCIL es un código provisional hasta que se asigne el capítulo de TES-AU-MASTER-001.
- **Trazabilidad:** cada activo conserva su TAG y UID del gemelo PBO-500 (`AU500-ACT-nnn`) y su TAG del gemelo CIL 500 t/d. Los gemelos son fuentes base y no gobiernan el registro.
- **Condición:** Base (caso B-1 de PBO), Paquete, Ampliado, Especializado / interfaz, Correspondencia histórica, Alternativa (no se suma al caso base) e «Incorporado del gemelo CIL» (activos del gemelo CIL sin equivalente en PBO).
- **Estado:** «Cotizado: confirmar plano certificado OEM» si la cotización Xinhai XHHW20210304 lo incluye; en otro caso, «Solicitar OEM / aplicabilidad pendiente».
- **USD EXW:** solo los precios de la cotización que figuran en el gemelo CIL. No son presupuesto verificado.

## Resumen

| Etapa | Nombre | Activos |
|---|---|---|
| E01 | Recepción ROM, trituración y cribado | 14 |
| E02 | Molienda húmeda y clasificación | 19 |
| E03 | Desbaste, espesamiento y prelixiviación (PRE) | 14 |
| E04 | Lixiviación y adsorción CIL | 33 |
| E05 | Lavado ácido, elución, electroobtención y regeneración | 60 |
| E06 | Sala de oro y fundición | 37 |
| E07 | Detoxificación, filtración y relaves | 34 |
| E08 | Agua de proceso y reactivos | 41 |
| E09 | Electricidad, control y servicios | 45 |
| | **Total** | **297** |

| Condición | Activos |
|---|---|
| Especializado / interfaz | 124 |
| Base | 68 |
| Correspondencia histórica | 39 |
| Incorporado del gemelo CIL | 28 |
| Ampliado | 25 |
| Paquete | 7 |
| Alternativa | 6 |

## E01 — Recepción ROM, trituración y cribado

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E01-001 | Trituradora primaria | PE400×600 | 1 | 30 | Base | CR-01-102 / AU500-ACT-001 | 102 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-002 | Trituradora secundaria | PEX200×1000 | PV · alcance físico | 22 | Base | CR-01-103 / AU500-ACT-002 | 103 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-003 | Trituradora final con retorno | PYY100 · cámara C | 1 propuesta | 90 | Base | CR-01-104 / AU500-ACT-003 | 104 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Tipo de cono (hidráulico/resortes) pendiente: decisión D-08 del gemelo CIL |
| PCIL-E01-004 | Correa 106, tramo fresco SIM | TD75-6550 · expediente L = 40 m (C) · gemelo L ≈ | 1 posición · alcance por confirmar | 15 | Base | CV-01-106 / AU500-ACT-004 | 106 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-005 | Correa 107, retorno SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 45 m | 2,2 | Base | CV-01-107 / AU500-ACT-005 | 107 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Función difiere: en gemelo CIL la 107 es cónica→criba; en PBO es retorno |
| PCIL-E01-006 | Correa 108, producto SIM | DT II 500 · 16° · antirretorno | 1 · ≈ 58 m | 4 | Base | CV-01-108 / AU500-ACT-006 | 108 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-007 | Alimentador primario | CG980×1240 | 1 | 7,5 | Base | FE-01-101 / AU500-ACT-013 | 101 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-008 | Separador magnético | RCDB-6 | 1 conjunto | 1,6 | Base | MG-01-109 / AU500-ACT-014 | 109 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-009 | Criba vibratoria | 2YA1542 | 1 | 15 | Base | SC-01-105 / AU500-ACT-015 | 105 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E01-010 | Báscula ROM | VTC221 · 21,3 × 3,35 m (70 × 11 ft) | 1 · 3 módulos · 8 celdas PDX | PV / NA | Base | WIT-01-001 / AU500-ACT-017 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E01-011 | Captación de polvo | Propuesto · ~12 000 m³/h | 1 paquete | 15 | Ampliado | DC-101 / AU500-ACT-007 | DC-101 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E01-012 | Muestreador de mineral | PV · modelo de suministro | 1 propuesta | PV / NA | Ampliado | SP-101 / AU500-ACT-016 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E01-013 | Faja de retorno de sobretamaño a cónica (nueva) | TD75-6550 (P) · L ≈ 34,5 m, 1,7° | 1 | 11 | Incorporado del gemelo CIL | — | 110 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Faja nueva de retorno de sobretamaño (Rev. CR del gemelo CIL), fuera de cotización |
| PCIL-E01-014 | Colector de polvo de mangas (criba) | Propuesto · ~8 000 m³/h | 1 | 11 | Incorporado del gemelo CIL | — | DC-102 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Colector de polvo de la criba |

## E02 — Molienda húmeda y clasificación

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E02-001 | Cajón y acondicionamiento 1 | PV · modelo de suministro | 1 | PV / NA | Base | BX-02-201 / AU500-ACT-018 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E02-002 | Cajón y acondicionamiento 2 | PV · modelo de suministro | 1 | PV / NA | Base | BX-02-202 / AU500-ACT-019 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E02-003 | Hidrociclón 1 | XCII Φ450 | 1 conjunto | PV / NA | Base | CY-02-209 / AU500-ACT-020 | 209 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-004 | Hidrociclón 2 | XCII Φ450 | PV · alcance físico | PV / NA | Base | CY-02-213 / AU500-ACT-021 | 213 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-005 | Molino 1 húmedo de rejilla | MQGg2430 | 1 base, número por simulación | 280 | Base | ML-02-204 / AU500-ACT-028 | 204 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-006 | Molino 2 húmedo de rebose | MQYg2430 | PV · alcance físico | 280 | Base | ML-02-210 / AU500-ACT-029 | 210 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-007 | Bomba de clasificación 1 | XPA100/100 · 95 m³/h · 1+1 | PV · alcance físico | 30 | Base | PU-02-207 / AU500-ACT-032 | 207 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-008 | Bomba de clasificación 2 | XPA150/125 · 130 m³/h · 1+1 | PV · alcance físico | 37 | Base | PU-02-211 / AU500-ACT-033 | 211 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-009 | Pesómetro de alimentación | Xinhai GBJ-3500×3500 (accionamiento del conjunto TK-03-300) | 1 báscula + 1 integrador + 1 sensor de velocidad | 26 W (24 V DC) | Base | WIT-02-203 / AU500-ACT-035 | 203 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E02-010 | Alimentador de molienda y báscula de banda | Xinhai Belt Feeder 500 × 1000 | 1 + correa existente | 0,75 kW | Ampliado | FDR-201 / AU500-ACT-027 | 201 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | GZ3 ×2 (gemelo CIL) frente a Belt Feeder 500×1000 (PBO): conciliar |
| PCIL-E02-011 | Bombas de alimentación a ciclones · PMP-201A | Xinhai XPA 50/50 · 725 × 482 × 491 mm · 156 kg | 1 (reserva instalada) | 7,5 kW | Ampliado | PMP-201A / AU500-ACT-030 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E02-012 | Bombas de alimentación a ciclones · PMP-201B | Xinhai XPA 80/80 · 915 × 590 × 595 mm · 326 kg | 1 (reserva instalada) | 15 kW | Ampliado | PMP-201B / AU500-ACT-031 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E02-013 | Muestreador de rebose fino | PV · modelo de suministro | 1 punto | PV / NA | Ampliado | SP-201 / AU500-ACT-034 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E02-014 | Faja de alimentación al molino | TD75-6550 · L = 15 m | 1 | 5,5 | Incorporado del gemelo CIL | — | 202 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Faja de alimentación al molino; PBO la cita como «correa existente» dentro de FDR-201 |
| PCIL-E02-015 | Alimentador de faja (rechazo del trommel) | PG500×2500 | 1 | 2,2 | Incorporado del gemelo CIL | — | 205 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Rechazo del trommel |
| PCIL-E02-016 | Faja de retorno de rechazo al molino | TD75-5050 · L = 12 m | 1 | 3 | Incorporado del gemelo CIL | — | 206 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Rechazo del trommel |
| PCIL-E02-017 | Bomba sumergible de sumidero (nave de molienda) | 40PV-SP · 1+1 | 2 | 5,5 | Incorporado del gemelo CIL | — | 227A (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Sumidero de nave de molienda |
| PCIL-E02-018 | Cajón colector del rebose de ciclones 213 (inicio de S11) | Acero revestido · 0,6 × 1,0 m | 1 | 0 | Incorporado del gemelo CIL | — | OB-213 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente | Cajón de rebose de ciclones 213 |
| PCIL-E02-019 | Tolva de finos de acero | Ø7 m · ~270 m³ (~430 t) | 1 | 0 | Incorporado del gemelo CIL | — | TF-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente | Tolva de finos (pulmón chancado–molienda); en PBO no hay registro propio |

## E03 — Desbaste, espesamiento y prelixiviación (PRE)

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E03-001 | Reactor de cabecera | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base | PRE-01 / AU500-ACT-045 | PL-1 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Gemelo CIL: alternativa R-018 con 2 tanques |
| PCIL-E03-002 | Segundo reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base | PRE-02 / AU500-ACT-046 | PL-2 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Gemelo CIL: alternativa R-018 con 2 tanques |
| PCIL-E03-003 | Tercer reactor | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base | PRE-03 / AU500-ACT-047 | — | Solicitar OEM / aplicabilidad pendiente | Gemelo CIL solo modela 2 tanques PL (decisión D-01) |
| PCIL-E03-004 | Entrega del tren PRE a CIL | Xinhai SJ6.5×7.0 · tanque de lixiviación con doble impulsor (215 m³, 22 kW, 21 r/min) | 1 | 22 kW (Y180L-4) | Base | PRE-04 / AU500-ACT-048 | — | Solicitar OEM / aplicabilidad pendiente | Gemelo CIL solo modela 2 tanques PL (decisión D-01) |
| PCIL-E03-005 | Criba de desbaste | Xinhai DZS1225 · criba vibratoria lineal 1,25 × 2,5 m, paño 0,8 mm (se descarta la DZS0918 de la ficha por carga, TQ-03) | 1 | 1,1 kW (YZU-16-6, catálogo; por motor o total: V) | Base | SC-03-301 / AU500-ACT-049 | 216-1 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | DZS0918 (CIL) frente a DZS1225 (PBO): conciliar tamaño |
| PCIL-E03-006 | Pulmón y acondicionamiento | Xinhai GBJ-3500×3500 · tanque de agitación de alta eficiencia (conjunto: tanque + tubo de aspiración + deflectores) · 31 m³ | 1 propuesto | — (los 22 kW del conjunto son de AGT-301) | Base | TK-03-300 / AU500-ACT-052 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-007 | Agitador de acondicionamiento | Xinhai GBJ-3500×3500 (accionamiento del conjunto TK-03-300) | 1 (mismo conjunto que TK-03-300) | 22 kW (Y225M-8) | Ampliado | AGT-301 / AU500-ACT-036 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-008 | Cajón de transferencia | Cajón a medida 1,2 × 1,2 × 2,03 m con forro de caucho (referencia Metso Sala VT200/VT250) | 1 | NA | Ampliado | BX-301 / AU500-ACT-037 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-009 | Bombas de transferencia o bajo flujo · PMP-301A | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · servicio de P-300 | 1 posición · alcance por confirmar | 7,5 kW con VFD (3,1 kW al eje) | Ampliado | PMP-301A / AU500-ACT-043 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-010 | Bombas de transferencia o bajo flujo · PMP-301B | Xinhai XPA 50/50 (bomba de pulpa horizontal con forro de caucho) · reserva idéntica de PMP-301A | 1 posición · alcance por confirmar | 7,5 kW con VFD (reserva, 3,1 kW al eje en servicio) | Ampliado | PMP-301B / AU500-ACT-044 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-011 | Puntos de muestreo de rechazo y alimentación CIL | Multotec · muestreador primario de canaleta de corte transversal (linear cross-cut) sobre P-304 · abertura 30 mm · 0,40 m/s | 2 puntos | 0,37 kW (motorreductor del carro, V con Multotec) | Ampliado | SP-301 / AU500-ACT-050 | SP-301 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E03-012 | Bombas de descarga del espesador | XPA80/80 · 40 m³/h · 20 m · 1+1 | 2 | 7,5 | Incorporado del gemelo CIL | — | 220 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Bombas de descarga del espesador |
| PCIL-E03-013 | Contenedor de astillas con losa, rampa de retiro y drenaje | Contenedor basculante 3 m³ ×2 (1 en uso, 1 de recambio) · celdas de carga | 2 | 1,5 | Incorporado del gemelo CIL | — | SK-301 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Contenedores de astillas del desbaste |
| PCIL-E03-014 | Espesador de cabeza, opción | Xinhai NZSG-15 · espesador de alta eficiencia mejorado Ø15 × 3,6 m · opción (0 en B-1, fantasma) | 0 en B-1 / 1 opción | 5,5 kW (Y132S-4) · solo si se aprueba la opción | Alternativa | THK-301 / AU500-ACT-051 | 217 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | En PBO es opción (ALT); en gemelo CIL es cotizado (C) |

## E04 — Lixiviación y adsorción CIL

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E04-001 | Agitadores de reactores · AGT-CIL-01 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-01 / AU500-ACT-053 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-002 | Agitadores de reactores · AGT-CIL-02 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-02 / AU500-ACT-054 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-003 | Agitadores de reactores · AGT-CIL-03 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-03 / AU500-ACT-055 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-004 | Agitadores de reactores · AGT-CIL-04 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-04 / AU500-ACT-056 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-005 | Agitadores de reactores · AGT-CIL-05 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-05 / AU500-ACT-057 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-006 | Agitadores de reactores · AGT-CIL-06 | Xinhai SJ6.5×7.0 · accionamiento del doble impulsor (eje hueco en dos tramos, 2 impulsores Ø2.400, tubo de gas y cojinete de fondo, reductor, motor) | 1 | 22 kW (Y180L-4) | Base | AGT-CIL-06 / AU500-ACT-058 | — | Solicitar OEM / aplicabilidad pendiente | Faltan AGT-CIL-07/08 para CIL-07/08 en PBO (brecha G-03) |
| PCIL-E04-007 | Reactor CIL-01 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-01) | Base | CIL-01 / AU500-ACT-061 | 221-1 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-008 | Reactor CIL-02 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-02) | Base | CIL-02 / AU500-ACT-062 | 221-2 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-009 | Reactor CIL-03 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-03) | Base | CIL-03 / AU500-ACT-063 | 221-3 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-010 | Reactor CIL-04 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-04) | Base | CIL-04 / AU500-ACT-064 | 221-4 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-011 | Reactor CIL-05 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-05) | Base | CIL-05 / AU500-ACT-065 | 221-5 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-012 | Reactor CIL-06 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-06) | Base | CIL-06 / AU500-ACT-066 | 221-6 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-013 | Reactor CIL-07 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-07) | Base | CIL-07 / AU500-ACT-067 | — | Solicitar OEM / aplicabilidad pendiente | Base PBO con 8 CIL; cotización Xinhai del gemelo CIL con 6 (decisión D-01) |
| PCIL-E04-014 | Reactor CIL-08 | Xinhai SJ6.5×7.0 · tanque de lixiviación-adsorción con doble impulsor · Ø6.500 × 7.000 mm · 215 m³ | 1 | — (22 kW en AGT-CIL-08) | Base | CIL-08 / AU500-ACT-068 | — | Solicitar OEM / aplicabilidad pendiente | Base PBO con 8 CIL; cotización Xinhai del gemelo CIL con 6 (decisión D-01) |
| PCIL-E04-015 | Criba de carbón cargado | DZS0918 | 2 servicios | 0,75 | Base | SC-04-401 / AU500-ACT-082 | 216-3 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-016 | Criba de seguridad de colas | DZS0918 · big-bag 1 m³ · pórtico 1 t | 1 | 0,75 | Base | SC-04-402 / AU500-ACT-083 | 216-2 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E04-017 | Cribas de transferencia interetapa · SCR-CIL-01 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base | SCR-CIL-01 / AU500-ACT-085 | 223 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | 5 mallas SY500 (mismo modelo) |
| PCIL-E04-018 | Cribas de transferencia interetapa · SCR-CIL-02 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base | SCR-CIL-02 / AU500-ACT-086 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-019 | Cribas de transferencia interetapa · SCR-CIL-03 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base | SCR-CIL-03 / AU500-ACT-087 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-020 | Cribas de transferencia interetapa · SCR-CIL-04 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base | SCR-CIL-04 / AU500-ACT-088 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-021 | Cribas de transferencia interetapa · SCR-CIL-05 | Xinhai SY500 · malla interetapa estática Ø500 × 1.000 mm, 32 mesh, 35 kg (alternativa Kemix MPS) | 1 | — (estática; limpieza con aire del cabezal de transferencia) | Base | SCR-CIL-05 / AU500-ACT-089 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-022 | Air-lift, eductores o bombas de carbón · TR-CIL-01 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base | TR-CIL-01 / AU500-ACT-097 | 224 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | 5 airlifts KT-100 |
| PCIL-E04-023 | Air-lift, eductores o bombas de carbón · TR-CIL-02 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base | TR-CIL-02 / AU500-ACT-098 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-024 | Air-lift, eductores o bombas de carbón · TR-CIL-03 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base | TR-CIL-03 / AU500-ACT-099 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-025 | Air-lift, eductores o bombas de carbón · TR-CIL-04 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base | TR-CIL-04 / AU500-ACT-100 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-026 | Air-lift, eductores o bombas de carbón · TR-CIL-05 | Xinhai KT100 · air-lift de carbón a contracorriente (tubo Φ108×4 forrado en caucho, aire DN25) | 1 | — (aire de transferencia de BLW-401A/B) | Base | TR-CIL-05 / AU500-ACT-101 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-027 | Paquete de transferencia y mallas | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | CT-04-403 / AU500-ACT-069 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-028 | Distribución y dosificación a CIL | Definido · no cotizado · tanque Ø1,5 × 1,8 m + 2 bombas peristálticas DN25 | 1 interfaz con Etapa 08 | 4,2 | Ampliado | DOS-401 / AU500-ACT-076 | LS-301 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E04-029 | Bomba sumergible de sumidero (muro de contención CIL) | 40PV-SP | 1 | 5,5 | Incorporado del gemelo CIL | — | 227B (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente | Sumidero del muro de contención CIL |
| PCIL-E04-030 | Caseta de analizadores del tanque CIL 1 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Incorporado del gemelo CIL | — | AT-301 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Caseta de analizadores |
| PCIL-E04-031 | Caseta de analizadores del tanque CIL 3 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Incorporado del gemelo CIL | — | AT-303 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Caseta de analizadores |
| PCIL-E04-032 | Caseta de analizadores del tanque CIL 5 | Propuesta del gemelo (función analyzerShelter) | 1 | ND | Incorporado del gemelo CIL | — | AT-305 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Caseta de analizadores |
| PCIL-E04-033 | Paneles de válvulas y rotámetros de aire en la pasarela (5 un., uno por tanque) | Montaje en obra · rotámetro de vidrio DN50 (0–300 Nm³/h) y DN25 (0–100 Nm³/h) · FCV-341…345 y FIT-351…355 para el lazo de O₂ (R-119) | 5 | 0 | Incorporado del gemelo CIL | — | PA-301 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente | Paneles de aire y rotámetros por tanque (lazo O₂ R-119) |

## E05 — Lavado ácido, elución, electroobtención y regeneración

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E05-001 | Columna Zadra a presión controlada | XH-1000 · 1 t carbón/lote · 145 °C · 0,40 MPa (diseño 180 °C / 0,80 MPa) · ID 1000 × 3 600 mm T/T · ápice +1,00 · TL +1,87 / +5,47 (R-051) | 1 paquete a cotizar | 120 | Base | CL-05-502 / AU500-ACT-109 | 301 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Paquete XH-1000 (Zadra a presión) |
| PCIL-E05-002 | Celda de electroobtención | Incluida en XH-1000 · vertical ID 800 × 1 600 LT-LT · tapa bridada DN800 · 350–1 250 A · 2–4 V | 1 paquete; número por ensayo | ND | Base | EW-05-506 / AU500-ACT-112 | EW-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-003 | Calentador del lazo | Incluidos en XH-1000 · 3 × 30 kW · 145 °C | 1 | 120 | Base | HT-05-504 / AU500-ACT-123 | E-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-004 | Recuperador térmico | Incluido en XH-1000 | 1 si seleccionado | ND | Base | HX-05-503 / AU500-ACT-124 | HE-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-005 | Regeneración térmica de carbón | Propuesto · Ø0,76 × 8,2 m · 3 zonas × 30 kW · 650–750 °C · 100 kg/h (10–11 h/d) · 2 rpm | 1 paquete | 90 | Base | KL-05-508 / AU500-ACT-125 | K-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-006 | Bomba y recirculación | Incluidas en XH-1000 · 1+1 · 4,2 m³/h · 0,6 MPa | 1 servicio; redundancia a evaluar | ND | Base | PU-05-505 / AU500-ACT-135 | P-401 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-007 | Rectificador y medición eléctrica | Incluido en XH-1000 · 0–1 250 A / 0–8 V DC · ≈ 12 kVA 380 V | 1 paquete asociado | 120 | Base | RC-05-507 / AU500-ACT-137 | RT-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-008 | Paquete de recuperación | XH-1000 | 1 registro funcional | 120 | Paquete | PK-05-301 / AU500-ACT-132 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-009 | Lavado y enjuague segregados | PV · modelo de suministro | 1 registro funcional | PV / NA | Paquete | WS-05-501 / AU500-ACT-153 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-010 | Bomba dosificadora de HCl 32 % | Propuesto · diafragma PTFE · cabezal PVDF · 200 L/h · 6 bar · 0,37 kW | 1 | 0,37 | Incorporado del gemelo CIL | — | 400-P-003 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Dosificación HCl |
| PCIL-E05-011 | Bomba dosificadora de NaOH para la neutralización | Propuesto · diafragma · cabezal PP · 300 L/h · 0,37 kW (R-116) | 1 | 0,37 | Incorporado del gemelo CIL | — | 400-P-004 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Dosificación NaOH |
| PCIL-E05-012 | Bomba vertical de descarga del agua neutralizada | Propuesto · vertical en voladizo, sin cojinete sumergido · PP · 10 m³/h · 20 m · 3 kW | 1 | 3 | Incorporado del gemelo CIL | — | 400-P-005 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Descarga de agua neutralizada |
| PCIL-E05-013 | Tanque de neutralización del lavado ácido con agitador | Propuesto · Ø2,2 × 2,4 m · 9,1 m³ brutos / 8 m³ útiles · PP-H · agitador 2,2 kW · en fosa | 1 | 2,2 | Incorporado del gemelo CIL | — | 400-TK-003 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Neutralización del lavado ácido |
| PCIL-E05-014 | Tablero de control y fuerza del horno | Propuesto · PLC + HMI · 3 controladores de potencia a tiristores de 30 kW · VFD del tubo y del tornillo · UPS del motor auxiliar | 1 | 0 | Incorporado del gemelo CIL | — | CP-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Tablero del horno de regeneración |
| PCIL-E05-015 | Tablero general del edificio de elución y tablero de calentadores CP-E001 | Propuesto · DB-401 400 A 380 V · CP-E001 3 × 30 kW con tiristores · IP54 · ventilación forzada | 1 | 0 | Incorporado del gemelo CIL | — | DB-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Tablero del edificio de elución |
| PCIL-E05-016 | Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t | Propuesto · IPE300 · 4,5 m · gancho a +5,60 | 1 | 3,4 | Incorporado del gemelo CIL | — | MR-901 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Monorriel de sacos de carbón |
| PCIL-E05-017 | Pisos antiácidos, canaletas y sumideros del lavado ácido y de la sala química | Propuesto · viniléster (dique) y epoxi-novolac (salas) · canaleta G29 de PRFV con rejilla | 1 | 0 | Incorporado del gemelo CIL | — | PA-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Pisos antiácidos |
| PCIL-E05-018 | Instrumentación y control del lavado ácido (E/S remotas) | Propuesto · tablero de E/S remotas en el PLC del XH-1000 (RT-001) · 24 V CC · aire de instrumentos | 1 | 0,5 | Incorporado del gemelo CIL | — | RIO-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | E/S remotas del lavado ácido |
| PCIL-E05-019 | Generador eléctrico de vapor para la activación en el horno (reserva) | Propuesto · ~50 kg/h · 0,4 MPa · 36 kW · en reserva | 1 | 36 | Incorporado del gemelo CIL | — | SG-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Generador de vapor (reserva) |
| PCIL-E05-020 | Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento | Propuesta del gemelo · 4 módulos + tanques y tableros sueltos · confirmar con el plano general de Xinhai (lista 100 · 116) | 1 | 0 | Incorporado del gemelo CIL | — | SK-401 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente | Módulos (skids) del XH-1000 |
| PCIL-E05-021 | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución | Propuesto · 18 soportes (zapatas PTFE, guías, 2 anclajes, colgantes rígidos y 2 de resorte) · aislamiento 50 mm + Al | 1 | 0 | Incorporado del gemelo CIL | — | SP-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Soportes y aislamiento del lazo caliente |
| PCIL-E05-022 | Sumidero y bomba sumergible del área de regeneración | Propuesto · 40PV-SP equivalente · 8 m³/h · 15 m | 1 | 5,5 | Incorporado del gemelo CIL | — | SU-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Sumidero de regeneración |
| PCIL-E05-023 | Conjunto de ánodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | ANO-101 / AU500-ACT-102 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-024 | Compresor aire instrumentos | PV · modelo de suministro | 1 servicio | PV / NA | Correspondencia histórica | CA-101 / AU500-ACT-103 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-025 | Extracción localizada EW | Propuesto · campana + EF-401 (1 500 m³/h) y 2 extractores de cumbrera EF-402A/B (2 × 6 000 m³/h) · Ex d IIC T1 | PV · alcance físico | 3 | Correspondencia histórica | CAB-EW-101 / AU500-ACT-104 | EF-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-026 | Conjunto de cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | CAT-101 / AU500-ACT-105 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-027 | Centro control motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Correspondencia histórica | CCM-EL-101 / AU500-ACT-106 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-028 | Condensador según sistema OEM | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | CD-101 / AU500-ACT-107 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-029 | Enfriador de eluato | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | CL-01 / AU500-ACT-108 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-030 | Tablero control | PV · modelo de suministro | 1 conjunto | PV / NA | Correspondencia histórica | CP-301 / AU500-ACT-110 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-031 | Sistema agua enfriamiento | PV · modelo de suministro | 1 paquete | PV / NA | Correspondencia histórica | CWS-101 / AU500-ACT-111 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-032 | Filtro de protección | Incluido en XH-1000 | PV · alcance físico | ND | Correspondencia histórica | FL-EL-101 / AU500-ACT-119 | F-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-033 | Detección fija y aviso | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | GD-EL-P / AU500-ACT-120 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-034 | HMI local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Correspondencia histórica | HMI-101 / AU500-ACT-121 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-035 | Tolva carbón | Propuesto · carbón eluido 1 t/d (1 lote) · criba 0,9 × 1,8 m · tolva 3,0 m³ · tornillo Ø200 con VFD · 3 kW | 1 | 3 | Correspondencia histórica | HOP-101 / AU500-ACT-122 | DS-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-036 | Transferencia de servicio de lavado | Propuesto · PVDF · 6 m³/h · 15 m · 1,5 kW c/u (R-116) | PV · alcance físico | 1,5 | Correspondencia histórica | P-AW-101 / AU500-ACT-126 | 400-P-002 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-037 | Transferencia carbón cargado | Propuesto · 80 mm paso libre · 25 m³/h · H ≈ 12 m · 4 kW con variador | PV · alcance físico | 4 | Correspondencia histórica | P-CAR-101 / AU500-ACT-127 | P-216 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-038 | Eductor/transferencia retorno | PV · modelo de suministro | 1 servicio | PV / NA | Correspondencia histórica | P-CAR-201 / AU500-ACT-128 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-039 | Bomba alimentación EW | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | P-EW-101 / AU500-ACT-129 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-040 | Bomba de agua clarificada | Propuesto · centrífugas 20 m³/h · 30 m · 5,5 kW c/u · DTI-001 | PV · alcance físico | 5,5 | Correspondencia histórica | P-RW-P / AU500-ACT-130 | P-001 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-041 | Bomba sumidero | Propuesto · fosa 1,2 × 1,2 × 1,5 m (2,2 m³) · bomba vertical 3 kW · 15 m³/h | 1 conjunto | 3 | Correspondencia histórica | P-SMP-101 / AU500-ACT-131 | SU-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-042 | PLC local de recuperación | PV · modelo de suministro | 1 conjunto | PV / NA | Correspondencia histórica | PLC-101 / AU500-ACT-133 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-043 | Alivio y descarga confinada | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | PSV-EL-P / AU500-ACT-134 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-044 | Tanque temple/enfriamiento | Propuesto · Ø1,2 × 1,3 m · 1,4 m³ · inox 304 | 1 | ND | Correspondencia histórica | QUENCH-101 / AU500-ACT-136 | QT-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-045 | Criba desaguadora carbón | Incluido en XH-1000 | 2 servicios | 0,75 | Correspondencia histórica | SCR-102 / AU500-ACT-138 | TK-004 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-046 | Clasificador carbón regenerado | Propuesto · vibratoria lineal 0,8 × 1,6 m · corte 0,8 mm · 2 × 0,37 kW | PV · alcance físico | 0,75 | Correspondencia histórica | SCR-CAR-201 / AU500-ACT-139 | FS-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-047 | Sumidero contenido | Propuesto · fosa 0,45 × 0,45 × 0,8 m · bomba vertical de PP 0,75 kW · ≈ 3 m³/h a 12 m | 1 conjunto | 0,75 | Correspondencia histórica | SMP-P0-01 / AU500-ACT-140 | SU-402 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-048 | Lavado/acondicionamiento segregado | Propuesto · Ø1,2 × 3,5 m T/T · 4 m³ · PRFV viniléster · ≈ 1 t de carbón por lote | PV · alcance físico | ND | Correspondencia histórica | TK-AW-101 / AU500-ACT-141 | C-002 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Columna de lavado ácido |
| PCIL-E05-049 | Almacenamiento segregado de servicio de lavado de carbón | Propuesto · Ø1,7 × 2,8 m · 6,4 m³ brutos (6 m³ nominales) · PP-H | PV · alcance físico | ND | Correspondencia histórica | TK-AW-ST-P / AU500-ACT-142 | TK-002 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-050 | Tanque solución pobre | PV · modelo de suministro | 2 servicios | PV / NA | Correspondencia histórica | TK-BR-101 / AU500-ACT-143 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-051 | Tanque recepción/amortiguación | Incluido en XH-1000 · plano AU500-400-PRO-DTI-001 | PV · alcance físico | 1,5 | Correspondencia histórica | TK-CAR-101 / AU500-ACT-144 | TK-001 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-052 | Tanque carbón regenerado | Propuesto · Ø1,6 × 1,8 m (3,6 m³) · agitador 1,5 kW · bomba de impulsor retraído 10 m³/h · 2,2 kW | PV · alcance físico | 4 | Correspondencia histórica | TK-CAR-201 / AU500-ACT-145 | RC-501 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-053 | Tanque de solución eluyente | Incluido en XH-1000 · Ø1,8 × 2,0 m · ≈ 5 m³ · inoxidable 304 · pH > 13,5 | PV · alcance físico | 0,75 | Correspondencia histórica | TK-EL-101 / AU500-ACT-146 | 400-TK-005 (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-054 | Contención finos carbón | PV · modelo de suministro | 2 servicios | PV / NA | Correspondencia histórica | TK-FIN-101 / AU500-ACT-147 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-055 | Acondicionamiento carbón fresco | Propuesto · Ø1,8 × 1,8 m (4,6 m³) · agitador 4 kW · bomba 1,5 kW | 2 servicios | 5,5 | Correspondencia histórica | TK-FRESH-101 / AU500-ACT-148 | AT-901 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-056 | Tanque solución rica | PV · modelo de suministro | 2 servicios | PV / NA | Correspondencia histórica | TK-PR-101 / AU500-ACT-149 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-057 | Agua de enjuague | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | TK-RW-101 / AU500-ACT-150 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-058 | Respaldo cargas críticas | PV · modelo de suministro | 1 fuente crítica o arreglo a definir | PV / NA | Correspondencia histórica | UPS-101 / AU500-ACT-151 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-059 | Pesaje de lote | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | WIT-CAR-101 / AU500-ACT-152 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E05-060 | Estación recuperación cátodos | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | WSH-EW-101 / AU500-ACT-154 | — | Solicitar OEM / aplicabilidad pendiente |  |

## E06 — Sala de oro y fundición

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E06-001 | Balanza de doré | PV · modelo de suministro | 1 conjunto | PV / NA | Base | WIT-06-603 / AU500-ACT-196 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-002 | Captación y extracción localizada | PV · modelo de suministro | 1 registro funcional | 2,2 | Paquete | EV-06-602 / AU500-ACT-161 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-003 | Horno de fusión y colada | PV · modelo de suministro | 1 registro funcional | Ver condición en Parámetros | Paquete | FN-06-601 / AU500-ACT-168 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-004 | Paquete de fundición | Mufla SX2-25-13S · reactor Ti 1 000 L · tanques PPR 2 000 L ×2 · ácidos 10 t ×2 | 1 registro funcional | 25 | Paquete | PK-06-302 / AU500-ACT-180 | 302 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E06-005 | Balanza de preparación | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAL-602 / AU500-ACT-155 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-006 | Recipientes inoxidables de manejo | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BAS-302-P / AU500-ACT-156 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-007 | Recipientes segregados de residuos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | BIN-606 / AU500-ACT-157 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-008 | Crisol de fusión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | CRU-604 / AU500-ACT-158 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-009 | Acondicionamiento y secado | PV · modelo de suministro | 1 opción | PV / NA | Especializado / interfaz | DRY-601 / AU500-ACT-159 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-010 | Ventilador del tren de extracción | PV · modelo de suministro | 1 conjunto | 1,042 | Especializado / interfaz | FAN-103 / AU500-ACT-162 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-011 | Tanque filtro PPR de lodos | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | FT-101 / AU500-ACT-169 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-012 | Instrumentación de emisiones y exposición | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GAS-609-P / AU500-ACT-170 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-013 | Campana de captación localizada | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | HOOD-607 / AU500-ACT-172 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-014 | Estación de control y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-608 / AU500-ACT-174 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-015 | Estación de preparación de carga | PV · modelo de suministro | 1 | PV / NA | Especializado / interfaz | MIX-603 / AU500-ACT-175 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-016 | Moldes de lingote | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | MOL-605 / AU500-ACT-176 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-017 | Mufla SX2-25-13S | SX2-25-13S | PV · alcance físico | 25 | Especializado / interfaz | MUF-302-P / AU500-ACT-177 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-018 | Equipo auxiliar de oxicorte | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | OXA-302-P / AU500-ACT-178 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-019 | Bombas resistentes a ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | P-AC-302-P / AU500-ACT-179 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-020 | Placas eléctricas | PV · modelo de suministro | PV · alcance físico | Ver condición en Parámetros | Especializado / interfaz | PLT-302-P / AU500-ACT-181 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-021 | Recipientes para oro de mufla | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | POT-302-P / AU500-ACT-182 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-022 | Bomba de titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | PTI-302-P / AU500-ACT-183 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-023 | Reactor revestido en titanio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RG-302-P / AU500-ACT-184 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-024 | Depurador de gases | Propuesto · torre de FRP con relleno | 1 conjunto | 5,5 | Especializado / interfaz | SC-102 / AU500-ACT-185 | SCR-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-025 | Sistema de trazabilidad y registro audiovisual | Propuesto | 1 sistema | ND | Especializado / interfaz | SEC-101 / AU500-ACT-186 | SEC-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-026 | Tanque pulmón de gas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | T-GAS-302-P / AU500-ACT-187 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-027 | Tanques para ácido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TK-AC-302-P / AU500-ACT-188 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-028 | Tanques elevados PPR | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TKE-302-P / AU500-ACT-189 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-029 | Tanque inclinado PPR | PV · modelo de suministro | 1 propuesto | PV / NA | Especializado / interfaz | TKS-302-P / AU500-ACT-190 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-030 | Pinzas de crisol | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | TONG-302-P / AU500-ACT-191 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-031 | Grupo de inyección de agua para vacío | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VAC-302-P / AU500-ACT-192 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-032 | Extractor axial de mufla | PV · modelo de suministro | PV · alcance físico | 2,2 | Especializado / interfaz | VENT-AX-302-P / AU500-ACT-193 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-033 | Extractor de titanio 4-72 | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | VENT-TI-302-P / AU500-ACT-194 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-034 | Interfaz de custodia de producto | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | VLT-101 / AU500-ACT-195 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-035 | Utillaje y placas eléctricas de Etapa 06 | PV · modelo de suministro | PV · alcance físico | PV / NA | Correspondencia histórica | HER-302-P / AU500-ACT-171 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E06-036 | Destiladores eléctricos | PV · modelo de suministro | 0 en caso base | 15 | Alternativa | DST-101 / AU500-ACT-160 | — | Alternativa: no aditiva al caso base |  |
| PCIL-E06-037 | Horno de inducción para doré | PV · modelo de suministro | 1 servicio | 5 | Alternativa | IND-101 / AU500-ACT-173 | — | Alternativa: no aditiva al caso base |  |

## E07 — Detoxificación, filtración y relaves

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E07-001 | Tratamiento B-1 | PV · modelo de suministro | Número según prueba | PV / NA | Base | DT-07-701 / AU500-ACT-211 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-002 | Prensa A B-1 | XMZ-500/2000 | 1 | 5,5 | Base | FP-07-404A / AU500-ACT-220 | 404-1 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-003 | Prensa B B-1 | XMZ-500/2000 | 1 | 5,5 | Base | FP-07-404B / AU500-ACT-221 | 404-2 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-004 | Pulmón B-1 | Propuesto · Ø5,0 × 4,0 m · 57 m³ activos · agitador 7,5 kW | PV · alcance físico | 7,5 | Base | TK-07-702 / AU500-ACT-234 | TK-601 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-005 | Muestreo colas, tratadas, filtrado y torta · SP-701 | Propuesto · cortador lineal inox · ranura 15 mm · 0,37 kW · carrusel de 8 frascos | 4 puntos | 0,37 | Ampliado | SP-701 / AU500-ACT-230 | SP-382 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-006 | Muestreo colas, tratadas, filtrado y torta · SP-702 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-702 / AU500-ACT-231 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-007 | Muestreo colas, tratadas, filtrado y torta · SP-703 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-703 / AU500-ACT-232 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-008 | Muestreo colas, tratadas, filtrado y torta · SP-704 | PV · modelo de suministro | 4 puntos | PV / NA | Ampliado | SP-704 / AU500-ACT-233 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-009 | Agitador del reactor | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-AG-001 / AU500-ACT-197 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-010 | Sopladores de tratamiento | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-BL-001 / AU500-ACT-198 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-011 | Bombas de transferencia de relaves · 700-BR-001 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-001 / AU500-ACT-199 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-012 | Bombas de transferencia de relaves · 700-BR-002 | PV · modelo de suministro | 1 | 55 | Especializado / interfaz | 700-BR-002 / AU500-ACT-200 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-013 | Distribución y difusores | PV · modelo de suministro | 1 conjunto | PV / NA | Especializado / interfaz | 700-DIF-001 / AU500-ACT-201 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-014 | Bomba de alimentación del filtro | XPB4/3E-HH · 2+1 | 1 por arreglo a definir | 55 | Especializado / interfaz | 700-PP-001 / AU500-ACT-202 | 402 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-015 | Clarificación y separación de finos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 700-SC-001 / AU500-ACT-203 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-016 | Espesador de relaves | PV · modelo de suministro | PV · alcance físico | 11 | Especializado / interfaz | 700-TH-001 / AU500-ACT-204 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-017 | Bombas de retorno de agua | IS65-40-200 · 1+1 | Servicio con reserva a evaluar | 7,5 | Especializado / interfaz | 700-WP-001 / AU500-ACT-205 | 503 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-018 | Tanques de agua recuperada | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 700-WT-001 / AU500-ACT-206 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-019 | CCM, PLC/HMI y servicios | PV · modelo de suministro | PV · alcance físico | 55 | Especializado / interfaz | CCM-725-P / AU500-ACT-208 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-020 | Bandas de torta | TD75-8063 · L = 18 m | 1 sistema | 15 | Especializado / interfaz | CV-717-P / AU500-ACT-209 | 405 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-021 | Drenajes de contacto y no contacto | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | DRN-719-P / AU500-ACT-210 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-022 | Sistema de reactivos de tratamiento | Propuesto · TK-602 SMBS Ø2,0 × 2,2 · TK-603 CuSO₄ Ø1,4 × 1,6 · TK-604 cal Ø1,8 × 2,0 · 5 bombas dosificadoras · B-601A/B 450 Nm³/h · 60 kPa · 11 kW (1+1) | 1 paquete | 22 | Especializado / interfaz | DT-RQ-715-P / AU500-ACT-212 | RS-601 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-023 | Recepción y ecualización | SJ4,5×5,0 · nivel fijo por rebose N7 (+4,80) | 1 paquete | 7,5 | Especializado / interfaz | EQ-712-P / AU500-ACT-213 | 401 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Tanque de acondicionamiento previo a detox |
| PCIL-E07-024 | Ramal de floculante | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | FL-714-P / AU500-ACT-219 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-025 | Colector y manejo de filtrado | 65QV-SP · 1+1 | PV · alcance físico | 15 | Especializado / interfaz | FTK-716-P / AU500-ACT-222 | 406 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E07-026 | Monitoreo geotécnico y ambiental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | GEO-724-P / AU500-ACT-223 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-027 | Instrumentación y automatización | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | INS-723-P / AU500-ACT-225 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-028 | Puntos de muestreo y laboratorio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | LAB-722-P / AU500-ACT-226 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-029 | Retención de corrientes no conformes | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | RET-721-P / AU500-ACT-227 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-030 | Sumidero y bombeo de contingencia | SJ4,5×5,0 / XPA100/100 · 80 m³/h · 30 m · 1+1 | PV · alcance físico | 7.5 / 15 | Especializado / interfaz | SMP-720-P / AU500-ACT-229 | 501 · 502 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Bombas del tanque 501 Tanque pulmón de rebalses |
| PCIL-E07-031 | Instalación de relaves filtrados | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | TSF-718-P / AU500-ACT-235 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E07-032 | Aire de servicio del filtro | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | AIR-728-P / AU500-ACT-207 | — | Alternativa: no aditiva al caso base |  |
| PCIL-E07-033 | Hidrociclón de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | HC-726-P / AU500-ACT-224 | — | Alternativa: no aditiva al caso base |  |
| PCIL-E07-034 | Criba de desaguado de variante | PV · modelo de suministro | PV · alcance físico | PV / NA | Alternativa | SCR-727-P / AU500-ACT-228 | — | Alternativa: no aditiva al caso base |  |

## E08 — Agua de proceso y reactivos

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E08-001 | Recepción de filtrado | Configuración y potencia PV | 1 función | PV / NA | Base | TK-08-801 / AU500-ACT-271 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-002 | Aporte y distribución | Capacidad y potencia PV | 1 función | PV / NA | Base | TK-08-802 / AU500-ACT-272 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-003 | Tratamiento y segregación | Tecnología y potencia PV | 1 función | PV / NA | Base | WT-08-803 / AU500-ACT-275 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-004 | Preparación y distribución de reactivos | Paquete y potencia PV | 1 registro funcional | PV / NA | Paquete | RD-08-804 / AU500-ACT-263 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-005 | Medición y totalización por ramal | PV · modelo de suministro | Según número de servicios | PV / NA | Ampliado | FIT-801 / AU500-ACT-256 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-006 | Bombeo de agua de proceso · PMP-801A | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801A / AU500-ACT-260 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-007 | Bombeo de agua de proceso · PMP-801B | PV · modelo de suministro | 1 posición · alcance por confirmar | PV / NA | Ampliado | PMP-801B / AU500-ACT-261 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-008 | Recepción, almacenamiento y dosificación segregada de NaCN | Propuesto · 200 L | 1 sistema | 0,37 | Ampliado | SYS-804 / AU500-ACT-267 | NA-701 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-009 | Preparación y dosificación de cal | Φ1,5 × 1,5 m · reubicada a E 133 · N 109 / GX150×3000 | 1 sistema | 2,2 | Ampliado | SYS-805 / AU500-ACT-268 | 214 · 215 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Tolva de cal en molienda Tornillo de cal |
| PCIL-E08-010 | Preparación y dosificación de floculante | PV · modelo de suministro | 1 sistema si requiere | PV / NA | Ampliado | SYS-806 / AU500-ACT-269 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-011 | Reactivos de elución y acondicionamiento | Propuesto · IBC de 1 m³ en bandeja · diafragma PVDF 0–150 L/h · 0,37 kW | 1 interfaz segregada | 0,37 | Ampliado | SYS-807 / AU500-ACT-270 | NA-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-012 | Tanque preparación NaCN | SJ3.0×3.0, 3 kW ref. | 1 | 3 | Especializado / interfaz | 800-CN-001 / AU500-ACT-236 | 225 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E08-013 | Bomba dosificadora 01 | 32CQ-15 · 1+1 | 1 | 0,75 | Especializado / interfaz | 800-DB-001 / AU500-ACT-237 | 226 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Dosificación NaCN |
| PCIL-E08-014 | Bomba dosificadora 02 | IH50-32-125 · 1+1 | 1 | 0,75 | Especializado / interfaz | 800-DB-002 / AU500-ACT-238 | 219 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | Dosificación de floculante |
| PCIL-E08-015 | Bomba dosificadora 03 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-003 / AU500-ACT-239 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-016 | Bomba dosificadora 04 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-004 / AU500-ACT-240 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-017 | Bomba dosificadora 05 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-005 / AU500-ACT-241 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-018 | Bomba dosificadora 06 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-006 / AU500-ACT-242 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-019 | Bomba dosificadora 07 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-007 / AU500-ACT-243 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-020 | Bomba dosificadora 08 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-008 / AU500-ACT-244 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-021 | Bomba dosificadora 09 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-009 / AU500-ACT-245 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-022 | Bomba dosificadora 10 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-010 / AU500-ACT-246 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-023 | Bomba dosificadora 11 | PV · modelo de la dosificadora | 1 | 0,75 | Especializado / interfaz | 800-DB-011 / AU500-ACT-247 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-024 | Tanque floculante A | SJ1.0×1.0, 1,1 kW ref. | 1 | 1,1 | Especializado / interfaz | 800-FL-001 / AU500-ACT-248 | 218 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E08-025 | Tanque floculante B | SJ1.0×1.0, 1,1 kW ref. | 1 | 1,1 | Especializado / interfaz | 800-FL-002 / AU500-ACT-249 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-026 | Tanque preparación cal A | SJ1.5×1.5, 1,5 kW ref. | 1 | 1,5 | Especializado / interfaz | 800-LM-001 / AU500-ACT-250 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-027 | Tanque preparación cal B | SJ1.5×1.5, 1,5 kW ref. | 1 | 1,5 | Especializado / interfaz | 800-LM-002 / AU500-ACT-251 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-028 | Sistema aire/O₂ | Según demanda, interfaz 09 | 1 sistema | PV / NA | Especializado / interfaz | 800-O2-001 / AU500-ACT-252 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-029 | Sistema reactivos detox | Selección especializada; interfaz 07 | 1 sistema | PV / NA | Especializado / interfaz | 800-SO2-001 / AU500-ACT-253 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-030 | Almacenamiento seguro reactivos | Por sustancia, segregado | PV | PV / NA | Especializado / interfaz | 800-ST-001 / AU500-ACT-254 | ST-701 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-031 | Cubetos y drenajes químicos | Segregación, capacidad PV | PV | PV / NA | Especializado / interfaz | CT-814-P / AU500-ACT-255 | SU-701 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-032 | Colectores y ramales | Diámetros, válvulas y medición PV | 1 sistema | PV / NA | Especializado / interfaz | HD-812-P / AU500-ACT-257 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-033 | Instrumentación y control | Interfaz INS-723-P / 900-IC | 1 sistema | PV / NA | Especializado / interfaz | IA-817-P / AU500-ACT-258 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-034 | Puntos de muestreo | Laboratorio central | 1 sistema | PV / NA | Especializado / interfaz | LB-818-P / AU500-ACT-259 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-035 | Control de calidad del agua | Interfaz LAB-722-P y 700-SC | 1 sistema | PV / NA | Especializado / interfaz | QW-813-P / AU500-ACT-262 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-036 | Recepción agua de aporte | Medición/filtración según fuente | PV | PV / NA | Especializado / interfaz | RW-808-P / AU500-ACT-264 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-037 | Protecciones, detección, ventilación | Diseño de seguridad especializado | 1 sistema | PV / NA | Especializado / interfaz | SF-816-P / AU500-ACT-265 | SIS-701 · SIS-702 · SIS-703 · AP-701 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente | Detección fija de HCN |
| PCIL-E08-038 | Retención no conforme | Interfaz RET-721-P, no duplicar | PV | PV / NA | Especializado / interfaz | SV-815-P / AU500-ACT-266 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-039 | Depósito agua de aporte | Balance dinámico | PV | PV / NA | Especializado / interfaz | TK-809-P / AU500-ACT-273 | TK-FW (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E08-040 | Bombas de red de proceso | Interfaz 900-PW; selección única | PV | PV / NA | Especializado / interfaz | WP-811-P / AU500-ACT-274 | 504 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E08-041 | Depósito de distribución | Reconciliar 700-WT; no duplicar | PV | PV / NA | Especializado / interfaz | WT-810-P / AU500-ACT-276 | TK-PW (Incluido en instalación) | Solicitar OEM / aplicabilidad pendiente |  |

## E09 — Electricidad, control y servicios

| TAG | Activo | Modelo / referencia | Cant. | kW | Condición | TAG PBO / UID | TAG gemelo CIL | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|
| PCIL-E09-001 | Historiador y enlace al balance | PV · modelo de suministro | 1 arquitectura | PV / NA | Base | HIS-09-904 / AU500-ACT-317 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-002 | Gestión de laboratorio y custodia | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Base | LIMS-09-903 / AU500-ACT-319 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-003 | Compresor central, secador y pulmón de aire | PV · modelo de suministro | 1 paquete | PV / NA | Ampliado | AIR-901 / AU500-ACT-315 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-004 | Gemelo digital | PV · modelo de suministro | 1 arquitectura de datos | PV / NA | Ampliado | DT-901 / AU500-ACT-316 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-005 | Compresor de aire instrumental | Propuesto · 7,5 kW · ≈ 1,2 Nm³/min a 0,8 MPa · pulmón 0,5 m³ | PV · alcance físico | 7,5 | Especializado / interfaz | 900-AC-001 / AU500-ACT-277 | CA-801 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-006 | Filtros, separadores y drenaje | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AF-001 / AU500-ACT-278 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-007 | Colector aire instrumental | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AH-001 / AU500-ACT-279 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-008 | Recipiente aire comprimido | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-AR-001 / AU500-ACT-280 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-009 | Transferencia de emergencia | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-ATS-001 / AU500-ACT-281 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-010 | Banco de baterías | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-BAT-001 / AU500-ACT-282 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-011 | Sopladores aire proceso · 900-BL-001 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-001 / AU500-ACT-283 | 222 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM | ZG-125 1+1 |
| PCIL-E09-012 | Sopladores aire proceso · 900-BL-002 | ZG-125 | 1 | 75 | Especializado / interfaz | 900-BL-002 / AU500-ACT-284 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-013 | Alimentadores y bandejas | Propuesto · escalera galvanizada en caliente · 400 / 300 / 200 mm · +4,30 | PV · alcance físico | ND | Especializado / interfaz | 900-CAB-001 / AU500-ACT-285 | BC-401 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-014 | Refrigeración común | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-CW-001 / AU500-ACT-286 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-015 | Secador de aire | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DR-001 / AU500-ACT-287 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-016 | Drenajes servicios / condensados | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-DRN-001 / AU500-ACT-288 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-017 | Puesta a tierra y equipotencialidad | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-ER-001 / AU500-ACT-289 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-018 | Red incendio y detección | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FH-001 / AU500-ACT-290 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-019 | Grupo bombeo incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-001 / AU500-ACT-291 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-020 | Transferencia combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FP-002 / AU500-ACT-292 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-021 | Almacenamiento combustible | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FU-001 / AU500-ACT-293 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-022 | Reserva agua contra incendio | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-FW-001 / AU500-ACT-294 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-023 | Generador de emergencia | ~300 kVA · cargas críticas | 0/1 según estudio | ND | Especializado / interfaz | 900-GEN-001 / AU500-ACT-295 | GE-001 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-024 | Iluminación normal y emergencia | PV · modelo de suministro | 1 sistema | PV / NA | Especializado / interfaz | 900-LT-001 / AU500-ACT-296 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-025 | Tablero general BT | PV · modelo de suministro | 1 servicio | PV / NA | Especializado / interfaz | 900-MDB-001 / AU500-ACT-297 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-026 | Medición eléctrica y servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-MET-001 / AU500-ACT-298 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-027 | Red industrial y comunicaciones | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-NET-001 / AU500-ACT-299 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-028 | Compensación reactiva / filtros | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-PF-001 / AU500-ACT-300 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-029 | Bombas agua proceso · 900-PW-001 | IS65-40-200 | 1 | 7,5 | Especializado / interfaz | 900-PW-001 / AU500-ACT-301 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-030 | Bombas agua proceso · 900-PW-002 | IS65-40-200 | 1 | 7,5 | Especializado / interfaz | 900-PW-002 / AU500-ACT-302 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-031 | Bombas agua servicio PV · 900-PW-003 | ISG50-250A | 1 | 7,5 | Especializado / interfaz | 900-PW-003 / AU500-ACT-303 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-032 | Bombas agua servicio PV · 900-PW-004 | ISG50-250A | 1 | 7,5 | Especializado / interfaz | 900-PW-004 / AU500-ACT-304 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-033 | Agua sanitaria y efluente doméstico | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SAN-001 / AU500-ACT-305 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-034 | Celdas de media tensión | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SG-001 / AU500-ACT-306 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-035 | Protección transitoria / rayos | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SPD-001 / AU500-ACT-307 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-036 | Subestación / acometida | 2 × 1 250 kVA (estimado) | 1 sistema, capacidad por demanda | ND | Especializado / interfaz | 900-SS-001 / AU500-ACT-308 | SE-001 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-037 | Red de agua de servicios | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-SW-001 / AU500-ACT-309 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-038 | Transformador de potencia | PV · modelo de suministro | 1 sistema, capacidad por demanda | PV / NA | Especializado / interfaz | 900-TR-001 / AU500-ACT-310 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-039 | UPS cargas críticas | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-UPS-001 / AU500-ACT-311 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-040 | Ventilación servicios | PV · modelo de suministro | Según áreas | PV / NA | Especializado / interfaz | 900-VE-001 / AU500-ACT-312 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-041 | Variadores de frecuencia | 30 kW / 37 kW / 55 kW | Según servicios | ND | Especializado / interfaz | 900-VFD-001 / AU500-ACT-313 | 208 · 212 · 403 (Cotizado Xinhai) | Cotizado: confirmar plano certificado OEM |  |
| PCIL-E09-042 | Taller y mantenimiento | PV · modelo de suministro | PV · alcance físico | PV / NA | Especializado / interfaz | 900-WS-001 / AU500-ACT-314 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-043 | Laboratorio central (interfaz) | Propuesto · 3 salas · AA + 2 hornos de fusión + mufla | PV · alcance físico | 42 | Especializado / interfaz | LAB-09-905 / AU500-ACT-318 | LAB-01 (No cotizado / propuesto) | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-044 | Centro de control de motores | PV · modelo de suministro | 1 o varios por áreas | PV / NA | Especializado / interfaz | MCC-09-901 / AU500-ACT-320 | — | Solicitar OEM / aplicabilidad pendiente |  |
| PCIL-E09-045 | PLC/SCADA servicios | PV · modelo de suministro | 1 arquitectura | PV / NA | Especializado / interfaz | PLC-09-902 / AU500-ACT-321 | — | Solicitar OEM / aplicabilidad pendiente |  |

## Anexo A — Registros funcionales (no se suman a las cantidades)

Agrupan tomas, colectores, protecciones e instrumentación de cada etapa. Sirven para enlazar señales, muestreo y balances en el gemelo.

| Código | Etapa | Registro funcional | Referencia | TAG PBO / UID |
|---|---|---|---|---|
| PCIL-FC-E01-001 | E01 | Tolva, parrilla y chutes | Tolva 5,2 × 5,2 × 3,6 m + parrilla fija 300 mm | FC-E01-001 / AU500-ACT-008 |
| PCIL-FC-E01-002 | E01 | Acopios ROM y producto | TeleStacker 110' + pilas a 37° | FC-E01-002 / AU500-ACT-009 |
| PCIL-FC-E01-003 | E01 | Aforo y corte de campaña | MSI ×2 + Essa BDLS 25 + RSC | FC-E01-003 / AU500-ACT-010 |
| PCIL-FC-E01-004 | E01 | Polvo, derrames, drenaje y rechazos | Faldones Martin ×3 + sumidero 6 × 4 m | FC-E01-004 / AU500-ACT-011 |
| PCIL-FC-E01-005 | E01 | Protecciones, señales y permisos | Schmersal ZQ 900 (interruptor de tirón) + Beckhoff TwinSAFE EL6910 / EL1904 / EL2904 | FC-E01-005 / AU500-ACT-012 |
| PCIL-FC-E02-001 | E02 | Colectores, boquillas y tomas | Victaulic Series 725S DN100 + Style 77 | FC-E02-001 / AU500-ACT-022 |
| PCIL-FC-E02-002 | E02 | Red de agua y sellos | Colector DN80 + Flowserve / API 682 Plan 32 por bomba | FC-E02-002 / AU500-ACT-023 |
| PCIL-FC-E02-003 | E02 | Medición, caudal y densidad | PV · modelo de suministro | FC-E02-003 / AU500-ACT-024 |
| PCIL-FC-E02-004 | E02 | Muestreo de clasificación | PV · modelo de suministro | FC-E02-004 / AU500-ACT-025 |
| PCIL-FC-E02-005 | E02 | Lubricación, protecciones y mantenimiento | PV · modelo de suministro | FC-E02-005 / AU500-ACT-026 |
| PCIL-FC-E03-001 | E03 | Rechazo, captación y manejo de desbaste | Chute cerrado tipo Martin Engineering EVO (pared modular + EVO Skirtboard Cover, revestimiento Martin AR 500) + contenedor de rechazo 2,4 × 1,6 × 1,3 m | FC-E03-001 / AU500-ACT-038 |
| PCIL-FC-E03-002 | E03 | A-301 y densimetría | PV · modelo de suministro | FC-E03-002 / AU500-ACT-039 |
| PCIL-FC-E03-003 | E03 | Agitadores, aireación y RTD | Aire de proceso PRE: cabezal DN80, 4 estaciones de regulación (rotámetro tubo metálico ref. Krohne H250 HH), entrada por eje hueco con junta rotativa, anillo rociador de reserva bajo el impulsor inferior (ref. Metso OKTOP) y puntos RTD | FC-E03-003 / AU500-ACT-040 |
| PCIL-FC-E03-004 | E03 | Tomas pareadas de sólido y líquido | 5 estaciones de toma pareada SP-008…SP-012 con filtro de botella Thermo Scientific Nalgene DS0320-2545 (polisulfona, 250 mL, cuello 45 mm, membrana 47 mm) | FC-E03-004 / AU500-ACT-041 |
| PCIL-FC-E03-005 | E03 | Instrumentación y protecciones | PV · modelo de suministro | FC-E03-005 / AU500-ACT-042 |
| PCIL-FC-E04-001 | E04 | Pesaje, humedad y actividad del carbón | PV · modelo de suministro | FC-E04-001 / AU500-ACT-077 |
| PCIL-FC-E04-002 | E04 | Muestreo de pulpa y finos | PV · modelo de suministro | FC-E04-002 / AU500-ACT-078 |
| PCIL-FC-E04-003 | E04 | Mallas y arrastre de transferencia | PV · modelo de suministro | FC-E04-003 / AU500-ACT-079 |
| PCIL-FC-E04-004 | E04 | Agitación, aireación y RTD | PV · modelo de suministro | FC-E04-004 / AU500-ACT-080 |
| PCIL-FC-E04-005 | E04 | Interfaces con lavado, regeneración y relaves | PV · modelo de suministro | FC-E04-005 / AU500-ACT-081 |
| PCIL-FC-E05-001 | E05 | Custodia y masa seca de carbón | PV · modelo de suministro | FC-E05-001 / AU500-ACT-113 |
| PCIL-FC-E05-002 | E05 | Soluciones y drenajes | PV · modelo de suministro | FC-E05-002 / AU500-ACT-114 |
| PCIL-FC-E05-003 | E05 | Presión, alivio e instrumentación | PV · modelo de suministro | FC-E05-003 / AU500-ACT-115 |
| PCIL-FC-E05-004 | E05 | Pares térmico e hidráulico | PV · modelo de suministro | FC-E05-004 / AU500-ACT-116 |
| PCIL-FC-E05-005 | E05 | Energía y contabilidad EW | PV · modelo de suministro | FC-E05-005 / AU500-ACT-117 |
| PCIL-FC-E05-006 | E05 | Finos, actividad y emisiones | PV · modelo de suministro | FC-E05-006 / AU500-ACT-118 |
| PCIL-FC-E06-001 | E06 | Recepción EW y preparación de carga | PV · modelo de suministro | FC-E06-001 / AU500-ACT-163 |
| PCIL-FC-E06-002 | E06 | Crisol, moldes y metal líquido | PV · modelo de suministro | FC-E06-002 / AU500-ACT-164 |
| PCIL-FC-E06-003 | E06 | Captación y gestión de residuos | PV · modelo de suministro | FC-E06-003 / AU500-ACT-165 |
| PCIL-FC-E06-004 | E06 | Pesaje y custodia de doré | PV · modelo de suministro | FC-E06-004 / AU500-ACT-166 |
| PCIL-FC-E06-005 | E06 | Energía, alarmas y registro de colada | PV · modelo de suministro | FC-E06-005 / AU500-ACT-167 |
| PCIL-FC-E07-001 | E07 | Licor retenido y filtrado | PV · modelo de suministro | FC-E07-001 / AU500-ACT-214 |
| PCIL-FC-E07-002 | E07 | Bombeo, distribución y pulmón | PV · modelo de suministro | FC-E07-002 / AU500-ACT-215 |
| PCIL-FC-E07-003 | E07 | Recepción y retorno | PV · modelo de suministro | FC-E07-003 / AU500-ACT-216 |
| PCIL-FC-E07-004 | E07 | Transporte y disposición | PV · modelo de suministro | FC-E07-004 / AU500-ACT-217 |
| PCIL-FC-E07-005 | E07 | Instrumentación y protecciones | PV · modelo de suministro | FC-E07-005 / AU500-ACT-218 |

## Anexo B — Contraste CIL-6 (configuración alternativa; no se suma)

Posiciones de la variante con 6 tanques CIL que el gemelo PBO-500 conserva para comparar. Se resuelven con la decisión D-01 del plan maestro.

| Código | Activo | TAG PBO / UID |
|---|---|---|
| PCIL-C6-E04-001 | Sopladores y cabezal de aire · BLW-401A | BLW-401A / AU500-ACT-059 |
| PCIL-C6-E04-002 | Sopladores y cabezal de aire · BLW-401B | BLW-401B / AU500-ACT-060 |
| PCIL-C6-E04-003 | Lanzas o difusores · DIF-CIL-01 | DIF-CIL-01 / AU500-ACT-070 |
| PCIL-C6-E04-004 | Lanzas o difusores · DIF-CIL-02 | DIF-CIL-02 / AU500-ACT-071 |
| PCIL-C6-E04-005 | Lanzas o difusores · DIF-CIL-03 | DIF-CIL-03 / AU500-ACT-072 |
| PCIL-C6-E04-006 | Lanzas o difusores · DIF-CIL-04 | DIF-CIL-04 / AU500-ACT-073 |
| PCIL-C6-E04-007 | Lanzas o difusores · DIF-CIL-05 | DIF-CIL-05 / AU500-ACT-074 |
| PCIL-C6-E04-008 | Lanzas o difusores · DIF-CIL-06 | DIF-CIL-06 / AU500-ACT-075 |
| PCIL-C6-E04-009 | Criba de retención de última etapa | SCR-406 / AU500-ACT-084 |
| PCIL-C6-E04-010 | Puntos de muestreo de alimentación y tanques · SP-CIL-00 | SP-CIL-00 / AU500-ACT-090 |
| PCIL-C6-E04-011 | Puntos de muestreo de alimentación y tanques · SP-CIL-01 | SP-CIL-01 / AU500-ACT-091 |
| PCIL-C6-E04-012 | Puntos de muestreo de alimentación y tanques · SP-CIL-02 | SP-CIL-02 / AU500-ACT-092 |
| PCIL-C6-E04-013 | Puntos de muestreo de alimentación y tanques · SP-CIL-03 | SP-CIL-03 / AU500-ACT-093 |
| PCIL-C6-E04-014 | Puntos de muestreo de alimentación y tanques · SP-CIL-04 | SP-CIL-04 / AU500-ACT-094 |
| PCIL-C6-E04-015 | Puntos de muestreo de alimentación y tanques · SP-CIL-05 | SP-CIL-05 / AU500-ACT-095 |
| PCIL-C6-E04-016 | Puntos de muestreo de alimentación y tanques · SP-CIL-06 | SP-CIL-06 / AU500-ACT-096 |

Ficha requerida por activo, como en el expediente T22: capacidad, materiales, dimensiones, energía, interfaces, protecciones, mantenimiento, repuestos, garantía, GA, IOM y FAT/SAT. Proveedores que aparecen en las fuentes base: Xinhai, Jinpeng, Metso, Multotec, Victaulic, Flowserve, Endress+Hauser y Beckhoff/TwinCAT. Ninguno está adjudicado.

Fuentes documentales consultadas: GEMELO_DIGITAL_3D_PBO500_R05.html (321 activos, registro AU500-ACT); Gemelo digital 3D · Planta CIL 500 t/d (cotización Xinhai XHHW20210304, plano AU500-000-GEN-DG-001); DOCUMENTO_MAESTRO_MODSIM_PBO_R00.md y DOCUMENTO_MAESTRO_SOFTWARE_SIMULACION_PBO_R00.md (Google Drive). La gobernanza sigue el expediente `tecnologia-patio/` de este repositorio. Las equivalencias entre gemelos son propuestas de esta revisión y deben confirmarse.
