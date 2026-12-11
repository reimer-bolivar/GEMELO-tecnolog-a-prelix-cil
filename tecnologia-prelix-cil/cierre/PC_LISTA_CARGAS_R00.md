# Lista de cargas eléctricas y unifilar conceptual · A-23

**Código:** PC-ELE-LC-001 · **Revisión:** R00 · 11-12-2026 · Conceptual, no apto para construcción.

Potencias tomadas del registro de unidades R03 (dato del gemelo base). Se excluyen alternativas y registros funcionales. Si la cantidad incluye reservas (1+1), la potencia instalada las suma, pero no se suman a la demanda. **No hay factores de demanda verificados**: el valor de demanda es un rango de referencia para el dimensionamiento preliminar.

**Potencia instalada declarada: 2.498 kW** en 126 unidades con potencia conocida. Las unidades con potencia «ND» o «PV» no se suman.

| Etapa | kW instalados |
|---|---|
| PC-E01 | 34 |
| PC-E02 | 227 |
| PC-E03 | 660 |
| PC-E04 | 115 |
| PC-E05 | 153 |
| PC-E06 | 21 |
| PC-E07 | 364 |
| PC-E08 | 123 |
| PC-E09 | 155 |
| PC-E10 | 276 |
| PC-E11 | 308 |
| PC-E12 | 61 |

## Unifilar conceptual

```mermaid
flowchart TD
 R[Red pública / acometida MT] --> SS[PC-E11-01 Subestación · transformadores · celdas MT]
 GE[PC-E11-06 Grupo electrógeno de respaldo] -->|ATS| MDB
 SS --> MDB[PC-E11-02 Tablero general BT]
 MDB --> M1[MCC trituración y molienda · E01–E03]
 MDB --> M2[MCC PRELIX y CIL · E04–E05 · sopladores PC-E11-11]
 MDB --> M3[MCC elución, EW y regeneración · E06–E09]
 MDB --> M4[MCC relaves y agua · E10–E11]
 MDB --> M5[Tablero sala de oro · E12 opcional]
 MDB --> UPS[UPS cargas críticas · PLC/SCADA PC-E11-03]
```

Cargas críticas a respaldar con el grupo electrógeno (criterio del gemelo CIL): agitadores de PRELIX y CIL, un soplador de aire de proceso, control y alumbrado de emergencia. El dimensionamiento final requiere el estudio eléctrico (A-23, ingeniería habilitada).

## Detalle por unidad

| Unidad | Equipo | Cantidad | kW unitario | kW instalados |
|---|---|---|---|---|
| PC-E01-03-U01 | Alimentador primario | 1 | 7.5 | 7.5 |
| PC-E01-03-U02 | Alimentador de molienda y báscula de banda | 1 + correa existente | 0.75 | 0.75 |
| PC-E01-04-U02 | Pesómetro de alimentación | 1 báscula + 1 integrador + 1 sensor de velocidad | 26 | 26 |
| PC-E02-01-U01 | Trituradora primaria | 1 | 30 | 30 |
| PC-E02-02-U01 | Trituradora secundaria | PV · alcance físico | 22 | 22 |
| PC-E02-02-U02 | Trituradora final con retorno | 1 propuesta | 90 | 90 |
| PC-E02-03-U01 | Criba vibratoria | 1 | 15 | 15 |
| PC-E02-04-U01 | Correa 106, tramo fresco SIM | 1 posición · alcance por confirmar | 15 | 15 |
| PC-E02-04-U02 | Correa 107, retorno SIM | 1 · ≈ 45 m | 2.2 | 2.2 |
| PC-E02-04-U03 | Correa 108, producto SIM | 1 · ≈ 58 m | 4 | 4 |
| PC-E02-04-U04 | Faja de retorno de sobretamaño a cónica (nueva) | 1 | 11 | 11 |
| PC-E02-04-U05 | Faja de alimentación al molino | 1 | 5.5 | 5.5 |
| PC-E02-04-U06 | Alimentador de faja (rechazo del trommel) | 1 | 2.2 | 2.2 |
| PC-E02-04-U07 | Faja de retorno de rechazo al molino | 1 | 3 | 3 |
| PC-E02-05-U01 | Separador magnético | 1 conjunto | 1.6 | 1.6 |
| PC-E02-06-U01 | Captación de polvo | 1 paquete | 15 | 15 |
| PC-E02-06-U02 | Colector de polvo de mangas (criba) | 1 | 11 | 11 |
| PC-E03-01-U01 | Molino 1 húmedo de rejilla | 1 base, número por simulación | 280 | 280 |
| PC-E03-01-U02 | Molino 2 húmedo de rebose | PV · alcance físico | 280 | 280 |
| PC-E03-02-U03 | Cajón colector del rebose de ciclones 213 (inicio de S11) | 1 | 0 | 0 |
| PC-E03-03-U01 | Bomba de clasificación 1 | PV · alcance físico | 30 | 30 |
| PC-E03-03-U02 | Bomba de clasificación 2 | PV · alcance físico | 37 | 37 |
| PC-E03-03-U03 | Bombas de alimentación a ciclones · PMP-201A | 1 (reserva instalada) | 7.5 | 7.5 |
| PC-E03-03-U04 | Bombas de alimentación a ciclones · PMP-201B | 1 (reserva instalada) | 15 | 15 |
| PC-E03-04-U03 | Bomba sumergible de sumidero (nave de molienda) | 2 | 5.5 | 11 |
| PC-E04-01-U01 | Reactor de cabecera | 1 | 22 | 22 |
| PC-E04-01-U02 | Segundo reactor | 1 | 22 | 22 |
| PC-E04-01-U03 | Tercer reactor | 1 | 22 | 22 |
| PC-E04-01-U04 | Entrega del tren PRE a CIL | 1 | 22 | 22 |
| PC-E04-01-U06 | Agitador de acondicionamiento | 1 (mismo conjunto que TK-03-300) | 22 | 22 |
| PC-E04-05-U01 | Puntos de muestreo de rechazo y alimentación CIL | 2 puntos | 0.37 | 0.74 |
| PC-E04-06-U01 | Criba de desbaste | 1 | 1.1 | 1.1 |
| PC-E04-06-U02 | Contenedor de astillas con losa, rampa de retiro y drenaje | 2 | 1.5 | 3 |
| PC-E05-02-U01 | Agitadores de reactores · AGT-CIL-01 | 1 | 22 | 22 |
| PC-E05-02-U02 | Agitadores de reactores · AGT-CIL-02 | 1 | 22 | 22 |
| PC-E05-02-U03 | Agitadores de reactores · AGT-CIL-03 | 1 | 22 | 22 |
| PC-E05-02-U04 | Agitadores de reactores · AGT-CIL-04 | 1 | 22 | 22 |
| PC-E05-02-U05 | Agitadores de reactores · AGT-CIL-05 | 1 | 22 | 22 |
| PC-E05-02-U06 | Agitadores de reactores · AGT-CIL-06 | 1 | 22 | 22 |
| PC-E05-04-U01 | Bombas de transferencia o bajo flujo · PMP-301A | 1 posición · alcance por confirmar | 7.5 | 7.5 |
| PC-E05-04-U02 | Bombas de transferencia o bajo flujo · PMP-301B | 1 posición · alcance por confirmar | 7.5 | 7.5 |
| PC-E05-04-U03 | Bomba sumergible de sumidero (muro de contención CIL) | 1 | 5.5 | 5.5 |
| PC-E05-05-U04 | Paneles de válvulas y rotámetros de aire en la pasarela (5 un., uno por tanque) | 5 | 0 | 0 |
| PC-E05-06-U01 | Criba de seguridad de colas | 1 | 0.75 | 0.75 |
| PC-E06-01-U01 | Criba de carbón cargado | 2 servicios | 0.75 | 1.5 |
| PC-E06-02-U01 | Tanque recepción/amortiguación | PV · alcance físico | 1.5 | 1.5 |
| PC-E06-03-U01 | Transferencia carbón cargado | PV · alcance físico | 4 | 4 |
| PC-E06-03-U02 | Bomba de agua clarificada | PV · alcance físico | 5.5 | 5.5 |
| PC-E06-04-U02 | Bomba dosificadora de HCl 32 % | 1 | 0.37 | 0.37 |
| PC-E06-04-U03 | Bomba dosificadora de NaOH para la neutralización | 1 | 0.37 | 0.37 |
| PC-E06-04-U04 | Bomba vertical de descarga del agua neutralizada | 1 | 3 | 3 |
| PC-E06-04-U05 | Tanque de neutralización del lavado ácido con agitador | 1 | 2.2 | 2.2 |
| PC-E06-04-U06 | Instrumentación y control del lavado ácido (E/S remotas) | 1 | 0.5 | 0.5 |
| PC-E06-04-U07 | Transferencia de servicio de lavado | PV · alcance físico | 1.5 | 1.5 |
| PC-E06-05-U01 | Pisos antiácidos, canaletas y sumideros del lavado ácido y de la sala química | 1 | 0 | 0 |
| PC-E06-05-U02 | Sumidero contenido | 1 conjunto | 0.75 | 0.75 |
| PC-E07-01-U02 | Paquete de recuperación | 1 registro funcional | 120 | 120 |
| PC-E07-01-U03 | Disposición del XH-1000 en módulos (skids) y zonas de mantenimiento | 1 | 0 | 0 |
| PC-E07-01-U04 | Soportes, aislamiento, venteos y drenajes del lazo caliente de elución | 1 | 0 | 0 |
| PC-E07-02-U01 | Columna Zadra a presión controlada | 1 paquete a cotizar | 120 | 120 |
| PC-E07-03-U01 | Calentador del lazo | 1 | 120 | 120 |
| PC-E07-07-U02 | Tanque de solución eluyente | PV · alcance físico | 0.75 | 0.75 |
| PC-E07-08-U01 | Bomba sumidero | 1 conjunto | 3 | 3 |
| PC-E08-02-U01 | Rectificador y medición eléctrica | 1 paquete asociado | 120 | 120 |
| PC-E08-04-U01 | Extracción localizada EW | PV · alcance físico | 3 | 3 |
| PC-E09-01-U01 | Regeneración térmica de carbón | 1 paquete | 90 | 90 |
| PC-E09-01-U02 | Tablero de control y fuerza del horno | 1 | 0 | 0 |
| PC-E09-01-U03 | Generador eléctrico de vapor para la activación en el horno (reserva) | 1 | 36 | 36 |
| PC-E09-03-U01 | Clasificador carbón regenerado | PV · alcance físico | 0.75 | 0.75 |
| PC-E09-04-U01 | Monorriel de izaje de sacos de carbón de 1 t con polipasto eléctrico de 2 t | 1 | 3.4 | 3.4 |
| PC-E09-05-U01 | Sumidero y bomba sumergible del área de regeneración | 1 | 5.5 | 5.5 |
| PC-E09-05-U02 | Tolva carbón | 1 | 3 | 3 |
| PC-E09-05-U03 | Criba desaguadora carbón | 2 servicios | 0.75 | 1.5 |
| PC-E09-06-U01 | Tanque carbón regenerado | PV · alcance físico | 4 | 4 |
| PC-E09-06-U02 | Acondicionamiento carbón fresco | 2 servicios | 5.5 | 11 |
| PC-E10-01-U02 | Espesador de relaves | PV · alcance físico | 11 | 11 |
| PC-E10-02-U01 | Prensa A B-1 | 1 | 5.5 | 5.5 |
| PC-E10-02-U02 | Prensa B B-1 | 1 | 5.5 | 5.5 |
| PC-E10-03-U01 | Bombas de transferencia de relaves · 700-BR-001 | 1 | 55 | 55 |
| PC-E10-03-U02 | Bombas de transferencia de relaves · 700-BR-002 | 1 | 55 | 55 |
| PC-E10-03-U03 | Bomba de alimentación del filtro | 1 por arreglo a definir | 55 | 55 |
| PC-E10-03-U04 | Bombas de retorno de agua | Servicio con reserva a evaluar | 7.5 | 7.5 |
| PC-E10-03-U05 | Sumidero y bombeo de contingencia | PV · alcance físico | 7.5 | 7.5 |
| PC-E10-04-U03 | Colector y manejo de filtrado | PV · alcance físico | 15 | 15 |
| PC-E10-05-U01 | Bandas de torta | 1 sistema | 15 | 15 |
| PC-E10-06-U01 | Tratamiento B-1 | Número según prueba | 5.5 | 5.5 |
| PC-E10-06-U02 | Pulmón B-1 | PV · alcance físico | 7.5 | 7.5 |
| PC-E10-06-U09 | Sistema de reactivos de tratamiento | 1 paquete | 22 | 22 |
| PC-E10-06-U10 | Recepción y ecualización | 1 paquete | 7.5 | 7.5 |
| PC-E10-07-U01 | Muestreo colas, tratadas, filtrado y torta · SP-701 | 4 puntos | 0.37 | 1.48 |
| PC-E11-02-U01 | Tablero general del edificio de elución y tablero de calentadores CP-E001 | 1 | 0 | 0 |
| PC-E11-02-U05 | CCM, PLC/HMI y servicios | PV · alcance físico | 55 | 55 |
| PC-E11-04-U02 | Laboratorio central (interfaz) | PV · alcance físico | 42 | 42 |
| PC-E11-07-U07 | Bombas agua proceso · 900-PW-001 | 1 | 7.5 | 7.5 |
| PC-E11-07-U08 | Bombas agua proceso · 900-PW-002 | 1 | 7.5 | 7.5 |
| PC-E11-07-U09 | Bombas agua servicio PV · 900-PW-003 | 1 | 7.5 | 7.5 |
| PC-E11-07-U10 | Bombas agua servicio PV · 900-PW-004 | 1 | 7.5 | 7.5 |
| PC-E11-09-U02 | Distribución y dosificación a CIL | 1 interfaz con Etapa 08 | 4.2 | 4.2 |
| PC-E11-09-U03 | Recepción, almacenamiento y dosificación segregada de NaCN | 1 sistema | 0.37 | 0.37 |
| PC-E11-09-U04 | Preparación y dosificación de cal | 1 sistema | 2.2 | 2.2 |
| PC-E11-09-U06 | Reactivos de elución y acondicionamiento | 1 interfaz segregada | 0.37 | 0.37 |
| PC-E11-09-U07 | Tanque preparación NaCN | 1 | 3 | 3 |
| PC-E11-09-U08 | Bomba dosificadora 01 | 1 | 0.75 | 0.75 |
| PC-E11-09-U09 | Bomba dosificadora 02 | 1 | 0.75 | 0.75 |
| PC-E11-09-U10 | Bomba dosificadora 03 | 1 | 0.75 | 0.75 |
| PC-E11-09-U11 | Bomba dosificadora 04 | 1 | 0.75 | 0.75 |
| PC-E11-09-U12 | Bomba dosificadora 05 | 1 | 0.75 | 0.75 |
| PC-E11-09-U13 | Bomba dosificadora 06 | 1 | 0.75 | 0.75 |
| PC-E11-09-U14 | Bomba dosificadora 07 | 1 | 0.75 | 0.75 |
| PC-E11-09-U15 | Bomba dosificadora 08 | 1 | 0.75 | 0.75 |
| PC-E11-09-U16 | Bomba dosificadora 09 | 1 | 0.75 | 0.75 |
| PC-E11-09-U17 | Bomba dosificadora 10 | 1 | 0.75 | 0.75 |
| PC-E11-09-U18 | Bomba dosificadora 11 | 1 | 0.75 | 0.75 |
| PC-E11-09-U19 | Tanque floculante A | 1 | 1.1 | 1.1 |
| PC-E11-09-U20 | Tanque floculante B | 1 | 1.1 | 1.1 |
| PC-E11-09-U21 | Tanque preparación cal A | 1 | 1.5 | 1.5 |
| PC-E11-09-U22 | Tanque preparación cal B | 1 | 1.5 | 1.5 |
| PC-E11-11-U03 | Compresor de aire instrumental | PV · alcance físico | 7.5 | 7.5 |
| PC-E11-11-U07 | Sopladores aire proceso · 900-BL-001 | 1 | 75 | 75 |
| PC-E11-11-U08 | Sopladores aire proceso · 900-BL-002 | 1 | 75 | 75 |
| PC-E12-01-U02 | Paquete de fundición | 1 registro funcional | 25 | 25 |
| PC-E12-01-U07 | Mufla SX2-25-13S | PV · alcance físico | 25 | 25 |
| PC-E12-02-U01 | Captación y extracción localizada | 1 registro funcional | 2.2 | 2.2 |
| PC-E12-02-U03 | Ventilador del tren de extracción | 1 conjunto | 1.042 | 1.042 |
| PC-E12-02-U06 | Depurador de gases | 1 conjunto | 5.5 | 5.5 |
| PC-E12-02-U07 | Extractor axial de mufla | PV · alcance físico | 2.2 | 2.2 |
