# PFD por etapa · PL-PC-E##-PFD (borradores para aprobación) · A-22

**Revisión:** R00 · 11-12-2026 · Caso base D-01 (PRELIX 4 + CIL 8), sin espesador de cabeza. Prediseño, no apto para construcción.

Cada diagrama une las posiciones PC de la etapa. Las flechas sólidas son el flujo principal (PC_TECNOLOGIA y caso B-1). Las líneas discontinuas son conexiones reales del registro de líneas INF-PL-PC-TUB, con su fluido. Entradas y salidas de cada etapa según su capítulo del expediente.

**Puntos que el expediente dejaba abiertos:**

- **Destino de las soluciones residuales:** el agua neutralizada del lavado ácido (PC-E06-04) va al tanque de acondicionamiento previo a detox (línea 2"-WN-448, PC-E06-04 → PC-E10-06). Las colas del CIL pasan por la detox (PC-E10-06) antes del espesador y los filtros de relaves, y el agua recuperada vuelve a proceso según calidad y permisos.
- **Faja 107:** retorno de sobretamaño de la criba al cono (función del PBO-500, coherente con D-03).

La aprobación (firma de ingeniería habilitada) se registra en una revisión nueva de cada PFD.

## PL-PC-E01-PFD · Recepción y alimentación

Entrada: ROM. Salida: Mineral dosificado.

```mermaid
flowchart LR
 IN(["Entrada: ROM"])
 OUT(["Salida: Mineral dosificado"])
 PC_E01_01["PC-E01-01<br/>Patio ROM"]
 PC_E01_02["PC-E01-02<br/>tolva"]
 PC_E01_03["PC-E01-03<br/>alimentador"]
 PC_E01_04["PC-E01-04<br/>báscula"]
 PC_E01_05["PC-E01-05<br/>Muestreador de alimentación"]
 IN --> PC_E01_01
 PC_E01_01 -->|ROM| PC_E01_02
 PC_E01_02 -->|ROM| PC_E01_03
 PC_E01_03 -->|mineral| PC_E01_04
 PC_E01_05 -->|muestra| PC_E01_04
 PC_E01_04 --> OUT
```

## PL-PC-E02-PFD · Trituración y cribado

Entrada: Mineral dosificado. Salida: Mineral triturado; retorno de sobretamaño.

```mermaid
flowchart LR
 IN(["Entrada: Mineral dosificado"])
 OUT(["Salida: Mineral triturado; retorno de sobretamaño"])
 PC_E02_01["PC-E02-01<br/>Trituradora primaria"]
 PC_E02_02["PC-E02-02<br/>trituradora secundaria"]
 PC_E02_03["PC-E02-03<br/>criba"]
 PC_E02_04["PC-E02-04<br/>transportador"]
 PC_E02_05["PC-E02-05<br/>detector de metales"]
 PC_E02_06["PC-E02-06<br/>Colector de polvo"]
 IN --> PC_E02_01
 PC_E02_01 -->|producto primario| PC_E02_04
 PC_E02_04 -->|mineral| PC_E02_05
 PC_E02_04 -->|mineral| PC_E02_02
 PC_E02_02 -->|producto| PC_E02_03
 PC_E02_03 -->|sobretamaño (faja 107, retorno · D-03)| PC_E02_04
 PC_E02_06 -->|captación de polvo| PC_E02_01
 PC_E02_03 --> OUT
```

## PL-PC-E03-PFD · Molienda y clasificación

Entrada: Mineral triturado; agua. Salida: Pulpa clasificada; retorno interno.

```mermaid
flowchart LR
 IN(["Entrada: Mineral triturado; agua"])
 OUT(["Salida: Pulpa clasificada; retorno interno"])
 PC_E03_01["PC-E03-01<br/>Molino"]
 PC_E03_02["PC-E03-02<br/>hidrociclones"]
 PC_E03_03["PC-E03-03<br/>bomba de pulpa"]
 PC_E03_04["PC-E03-04<br/>sumidero"]
 PC_E03_05["PC-E03-05<br/>instrumentación de densidad"]
 PC_E03_06["PC-E03-06<br/>Muestreador de rebose"]
 IN --> PC_E03_01
 PC_E03_01 -->|descarga de molino| PC_E03_04
 PC_E03_04 -->|pulpa| PC_E03_03
 PC_E03_03 -->|alimentación a ciclones| PC_E03_02
 PC_E03_02 -->|descarga gruesa (carga circulante)| PC_E03_01
 PC_E03_02 -->|rebose · muestra| PC_E03_06
 PC_E03_05 -->|densidad · caudal| PC_E03_03
 PC_E03_02 --> OUT
```

Conexiones con otras etapas (registro de líneas): PC-E03-02 → PC-E04-06 (Pulpa); PC-E03-03 → PC-E05-01 (Pulpa)

## PL-PC-E04-PFD · Prelixiviación PRELIX

Entrada: Pulpa clasificada. Salida: Pulpa acondicionada hacia CIL.

```mermaid
flowchart LR
 IN(["Entrada: Pulpa clasificada"])
 OUT(["Salida: Pulpa acondicionada hacia CIL"])
 PC_E04_01["PC-E04-01<br/>Reactores de acondicionamiento"]
 PC_E04_02["PC-E04-02<br/>instrumentación"]
 PC_E04_03["PC-E04-03<br/>contención"]
 PC_E04_04["PC-E04-04<br/>Sistema de monitoreo ambiental"]
 PC_E04_05["PC-E04-05<br/>muestreador de pulpa"]
 PC_E04_06["PC-E04-06<br/>Criba de desbaste (propuesta)"]
 IN --> PC_E04_06
 PC_E04_06 -->|pulpa sin astillas| PC_E04_01
 PC_E04_01 -->|muestra| PC_E04_05
 PC_E04_02 -->|medición| PC_E04_01
 PC_E04_03 -->|contención| PC_E04_01
 PC_E04_04 -->|monitoreo| PC_E04_01
 PC_E04_01 --> OUT
```

Conexiones con otras etapas (registro de líneas): PC-E03-02 → PC-E04-06 (Pulpa); PC-E11-07 → PC-E04-06 (Agua de proceso / recuperada)

## PL-PC-E05-PFD · Lixiviación y adsorción CIL

Entrada: Pulpa PRELIX; carbón activo. Salida: Carbón cargado; pulpa residual.

```mermaid
flowchart LR
 IN(["Entrada: Pulpa PRELIX; carbón activo"])
 OUT(["Salida: Carbón cargado; pulpa residual"])
 PC_E05_01["PC-E05-01<br/>Reactores CIL"]
 PC_E05_02["PC-E05-02<br/>agitadores"]
 PC_E05_03["PC-E05-03<br/>cribas interetapa"]
 PC_E05_04["PC-E05-04<br/>bombas"]
 PC_E05_05["PC-E05-05<br/>instrumentación"]
 PC_E05_06["PC-E05-06<br/>Criba de seguridad de carbón"]
 PC_E05_07["PC-E05-07<br/>sistema de transferencia de carbón"]
 PC_E05_08["PC-E05-08<br/>muestreador de pulpa"]
 IN --> PC_E05_01
 PC_E05_01 -->|pulpa · retención de carbón| PC_E05_03
 PC_E05_02 -->|agitación| PC_E05_01
 PC_E05_07 -->|carbón a contracorriente| PC_E05_01
 PC_E05_01 -->|colas| PC_E05_06
 PC_E05_04 -->|pulpa| PC_E05_01
 PC_E05_05 -->|medición| PC_E05_01
 PC_E05_01 -->|muestra| PC_E05_08
 PC_E05_01 --> OUT
 PC_E05_01 -.->|Pulpa| PC_E05_06
```

Conexiones con otras etapas (registro de líneas): PC-E11-09 → PC-E05-01 (Lechada de cal/Reactivos); PC-E06-01 → PC-E05-01 (Pulpa); PC-E05-06 → PC-E10-06 (Pulpa); PC-E03-03 → PC-E05-01 (Pulpa); PC-E09-06 → PC-E05-01 (Carbón); PC-E05-01 → PC-E06-01 (Carbón); PC-E05-05 → PC-E06-04 (Ácidos); PC-E05-05 → PC-E11-07 (Pulpa)

## PL-PC-E06-PFD · Separación y preparación de carbón cargado

Entrada: Carbón cargado. Salida: Carbón preparado; corrientes de lavado segregadas.

```mermaid
flowchart LR
 IN(["Entrada: Carbón cargado"])
 OUT(["Salida: Carbón preparado; corrientes de lavado segregadas"])
 PC_E06_01["PC-E06-01<br/>Criba de recuperación"]
 PC_E06_02["PC-E06-02<br/>recipiente de carbón cargado"]
 PC_E06_03["PC-E06-03<br/>sistema de transferencia"]
 PC_E06_04["PC-E06-04<br/>módulo de lavado de carbón segregado"]
 PC_E06_05["PC-E06-05<br/>contención"]
 IN --> PC_E06_01
 PC_E06_01 -->|carbón cargado| PC_E06_02
 PC_E06_02 -->|carbón| PC_E06_03
 PC_E06_03 -->|carbón a lavado ácido| PC_E06_04
 PC_E06_04 -->|efluente ácido neutralizado| PC_E06_05
 PC_E06_03 --> OUT
 PC_E06_01 -.->|Carbón| PC_E06_03
 PC_E06_03 -.->|Agua de proceso / recuperada/Carbón| PC_E06_02
 PC_E06_02 -.->|Carbón| PC_E06_04
 PC_E06_03 -.->|Agua de proceso / recuperada| PC_E06_04
 PC_E06_05 -.->|Ácidos| PC_E06_04
```

Conexiones con otras etapas (registro de líneas): PC-E06-01 → PC-E05-01 (Pulpa); PC-E05-01 → PC-E06-01 (Carbón); PC-E06-04 → PC-E07-02 (Carbón); PC-E05-05 → PC-E06-04 (Ácidos); PC-E06-04 → PC-E10-06 (Agua de proceso / recuperada); PC-E06-04 → PC-E12-02 (Gases y venteos); PC-E11-07 → PC-E06-03 (Agua de proceso / recuperada); PC-E11-11 → PC-E06-02 (Aire); PC-E06-02 → PC-E07-08 (Agua de proceso / recuperada); PC-E09-03 → PC-E06-04 (Carbón)

## PL-PC-E07-PFD · Elución Zadra a presión controlada

Entrada: Carbón preparado; servicios. Salida: Eluato aurífero; carbón descargado.

```mermaid
flowchart LR
 IN(["Entrada: Carbón preparado; servicios"])
 OUT(["Salida: Eluato aurífero; carbón descargado"])
 PC_E07_01["PC-E07-01<br/>Módulo de elución"]
 PC_E07_02["PC-E07-02<br/>columnas"]
 PC_E07_03["PC-E07-03<br/>intercambiador"]
 PC_E07_04["PC-E07-04<br/>instrumentación"]
 PC_E07_05["PC-E07-05<br/>Sistema de protección de presión"]
 PC_E07_06["PC-E07-06<br/>sistema de control independiente"]
 PC_E07_07["PC-E07-07<br/>recipiente de solución"]
 PC_E07_08["PC-E07-08<br/>contención"]
 IN --> PC_E07_01
 PC_E07_01 -->|eluyente| PC_E07_02
 PC_E07_02 -->|eluato caliente| PC_E07_03
 PC_E07_03 -->|eluato| PC_E07_07
 PC_E07_07 -->|solución recirculada| PC_E07_01
 PC_E07_05 -->|alivio| PC_E07_02
 PC_E07_06 -->|control| PC_E07_01
 PC_E07_04 -->|medición| PC_E07_02
 PC_E07_01 -->|drenajes| PC_E07_08
 PC_E07_07 --> OUT
 PC_E07_07 -.->|Eluyente / solución rica| PC_E07_03
 PC_E07_03 -.->|Eluyente / solución rica| PC_E07_01
 PC_E07_01 -.->|Eluyente / solución rica| PC_E07_03
 PC_E07_03 -.->|Eluyente / solución rica| PC_E07_02
 PC_E07_02 -.->|Eluyente / solución rica| PC_E07_03
```

Conexiones con otras etapas (registro de líneas): PC-E06-04 → PC-E07-02 (Carbón); PC-E07-02 → PC-E09-05 (Carbón); PC-E07-03 → PC-E08-01 (Eluyente / solución rica); PC-E08-01 → PC-E07-07 (Eluyente / solución rica); PC-E11-09 → PC-E07-07 (Reactivos); PC-E11-07 → PC-E07-07 (Agua fresca); PC-E06-02 → PC-E07-08 (Agua de proceso / recuperada); PC-E07-08 → PC-E11-07 (Agua de proceso / recuperada)

## PL-PC-E08-PFD · Electroobtención

Entrada: Eluato aurífero. Salida: Producto metálico húmedo; solución residual.

```mermaid
flowchart LR
 IN(["Entrada: Eluato aurífero"])
 OUT(["Salida: Producto metálico húmedo; solución residual"])
 PC_E08_01["PC-E08-01<br/>Celdas"]
 PC_E08_02["PC-E08-02<br/>rectificador"]
 PC_E08_03["PC-E08-03<br/>tanque"]
 PC_E08_04["PC-E08-04<br/>ventilación"]
 PC_E08_05["PC-E08-05<br/>filtros"]
 PC_E08_06["PC-E08-06<br/>Sistema de recolección de producto"]
 IN --> PC_E08_03
 PC_E08_03 -->|eluato| PC_E08_01
 PC_E08_02 -->|corriente CC| PC_E08_01
 PC_E08_01 -->|lodo / solución| PC_E08_05
 PC_E08_01 -->|cátodos| PC_E08_06
 PC_E08_04 -->|extracción de H₂| PC_E08_01
 PC_E08_06 --> OUT
```

Conexiones con otras etapas (registro de líneas): PC-E07-03 → PC-E08-01 (Eluyente / solución rica); PC-E08-01 → PC-E07-07 (Eluyente / solución rica)

## PL-PC-E09-PFD · Regeneración y retorno de carbón

Entrada: Carbón descargado; carbón nuevo si procede. Salida: Carbón regenerado; finos y emisiones.

```mermaid
flowchart LR
 IN(["Entrada: Carbón descargado; carbón nuevo si procede"])
 OUT(["Salida: Carbón regenerado; finos y emisiones"])
 PC_E09_01["PC-E09-01<br/>Horno de regeneración"]
 PC_E09_02["PC-E09-02<br/>enfriador"]
 PC_E09_03["PC-E09-03<br/>criba"]
 PC_E09_04["PC-E09-04<br/>transportador"]
 PC_E09_05["PC-E09-05<br/>Sistema de desaguado"]
 PC_E09_06["PC-E09-06<br/>recipiente de carbón regenerado"]
 PC_E09_07["PC-E09-07<br/>control de emisiones"]
 IN --> PC_E09_05
 PC_E09_05 -->|carbón desaguado| PC_E09_01
 PC_E09_01 -->|carbón caliente| PC_E09_02
 PC_E09_02 -->|carbón| PC_E09_03
 PC_E09_03 -->|carbón regenerado| PC_E09_06
 PC_E09_06 -->|retorno| PC_E09_04
 PC_E09_01 -->|gases| PC_E09_07
 PC_E09_04 --> OUT
 PC_E09_02 -.->|Agua de proceso / recuperada| PC_E09_05
 PC_E09_06 -.->|Carbón| PC_E09_03
 PC_E09_02 -.->|Carbón| PC_E09_03
 PC_E09_03 -.->|Carbón| PC_E09_06
```

Conexiones con otras etapas (registro de líneas): PC-E09-06 → PC-E05-01 (Carbón); PC-E07-02 → PC-E09-05 (Carbón); PC-E09-05 → PC-E11-07 (Agua de proceso / recuperada); PC-E09-03 → PC-E06-04 (Carbón)

## PL-PC-E10-PFD · Acondicionamiento de relaves y recuperación de agua

Entrada: Pulpa residual; corrientes compatibles. Salida: Relaves acondicionados; agua recuperada.

```mermaid
flowchart LR
 IN(["Entrada: Pulpa residual; corrientes compatibles"])
 OUT(["Salida: Relaves acondicionados; agua recuperada"])
 PC_E10_01["PC-E10-01<br/>Espesador"]
 PC_E10_02["PC-E10-02<br/>filtro"]
 PC_E10_03["PC-E10-03<br/>bombas"]
 PC_E10_04["PC-E10-04<br/>tanque de agua recuperada"]
 PC_E10_05["PC-E10-05<br/>instalación de relaves"]
 PC_E10_06["PC-E10-06<br/>Módulo de tratamiento de efluentes"]
 PC_E10_07["PC-E10-07<br/>muestreador de descarga"]
 PC_E10_08["PC-E10-08<br/>monitoreo ambiental"]
 IN --> PC_E10_06
 PC_E10_06 -->|colas detoxificadas| PC_E10_01
 PC_E10_01 -->|descarga| PC_E10_03
 PC_E10_03 -->|alimentación a filtros| PC_E10_02
 PC_E10_02 -->|torta| PC_E10_05
 PC_E10_02 -->|filtrado| PC_E10_04
 PC_E10_01 -->|rebose| PC_E10_04
 PC_E10_04 -->|agua de descarga · muestra| PC_E10_07
 PC_E10_08 -->|monitoreo| PC_E10_05
 PC_E10_04 --> OUT
 PC_E10_06 -.->|Pulpa| PC_E10_03
 PC_E10_03 -.->|Pulpa| PC_E10_02
```

Conexiones con otras etapas (registro de líneas): PC-E05-06 → PC-E10-06 (Pulpa); PC-E06-04 → PC-E10-06 (Agua de proceso / recuperada)

## PL-PC-E11-PFD · Servicios transversales

Entrada: Energía, agua, insumos, personal. Salida: Servicios a todas las etapas; datos.

```mermaid
flowchart LR
 IN(["Entrada: Energía, agua, insumos, personal"])
 OUT(["Salida: Servicios a todas las etapas; datos"])
 PC_E11_01["PC-E11-01<br/>Subestación"]
 PC_E11_02["PC-E11-02<br/>MCC"]
 PC_E11_03["PC-E11-03<br/>PLC/SCADA"]
 PC_E11_04["PC-E11-04<br/>laboratorio"]
 PC_E11_05["PC-E11-05<br/>taller"]
 PC_E11_06["PC-E11-06<br/>sistemas de emergencia"]
 PC_E11_07["PC-E11-07<br/>Red de agua industrial"]
 PC_E11_08["PC-E11-08<br/>ventilación"]
 PC_E11_09["PC-E11-09<br/>gestión de reactivos segregada"]
 PC_E11_10["PC-E11-10<br/>sistema de comunicaciones"]
 PC_E11_11["PC-E11-11<br/>Aire de proceso / O₂ (propuesta)"]
 IN --> PC_E11_01
 PC_E11_01 -->|energía| PC_E11_02
 PC_E11_02 -->|señales| PC_E11_03
 PC_E11_06 -->|respaldo| PC_E11_02
 PC_E11_07 -->|agua de preparación| PC_E11_09
 PC_E11_11 -->|aire| PC_E11_08
 PC_E11_04 -->|resultados LAB| PC_E11_03
 PC_E11_10 -->|comunicaciones| PC_E11_03
 PC_E11_05 -->|mantenimiento| PC_E11_02
 PC_E11_03 --> OUT
 PC_E11_07 -.->|Agua fresca| PC_E11_06
```

Conexiones con otras etapas (registro de líneas): PC-E11-09 → PC-E05-01 (Lechada de cal/Reactivos); PC-E11-07 → PC-E04-06 (Agua de proceso / recuperada); PC-E11-09 → PC-E07-07 (Reactivos); PC-E11-07 → PC-E07-07 (Agua fresca); PC-E11-07 → PC-E06-03 (Agua de proceso / recuperada); PC-E11-11 → PC-E06-02 (Aire); PC-E07-08 → PC-E11-07 (Agua de proceso / recuperada); PC-E09-05 → PC-E11-07 (Agua de proceso / recuperada); PC-E05-05 → PC-E11-07 (Pulpa)

## PL-PC-E12-PFD · Acondicionamiento final y despacho (interfaz opcional)

Entrada: Producto de electroobtención. Salida: Producto comercial y residuos.

```mermaid
flowchart LR
 IN(["Entrada: Producto de electroobtención"])
 OUT(["Salida: Producto comercial y residuos"])
 PC_E12_01["PC-E12-01<br/>Horno"]
 PC_E12_02["PC-E12-02<br/>extracción localizada"]
 PC_E12_03["PC-E12-03<br/>moldes"]
 PC_E12_04["PC-E12-04<br/>báscula"]
 PC_E12_05["PC-E12-05<br/>bóveda"]
 PC_E12_06["PC-E12-06<br/>Refinación química (propuesta)"]
 IN --> PC_E12_06
 PC_E12_06 -->|lodo refinado| PC_E12_01
 PC_E12_01 -->|metal líquido| PC_E12_03
 PC_E12_03 -->|lingote| PC_E12_04
 PC_E12_04 -->|doré · custodia| PC_E12_05
 PC_E12_02 -->|extracción de humos| PC_E12_01
 PC_E12_05 --> OUT
```

Conexiones con otras etapas (registro de líneas): PC-E06-04 → PC-E12-02 (Gases y venteos)

