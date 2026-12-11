# Procedimientos de muestreo (LAB-PC) y de balance (BAL-PC) · A-31

**Código:** PC-PROC-LABBAL-001 · **Revisión:** R00 · 11-12-2026 · Procedimientos para los 18 LAB-PC y los 60 BAL-PC del expediente. Prediseño.

**Reglas comunes (de PC_LAB, PC_BAL y T22):** cada muestra lleva un identificador único (lote, fecha, hora, matriz, corriente y responsable) y cadena de custodia. Los incrementos se definen con un estudio de heterogeneidad. Se incluyen blancos, duplicados y materiales de referencia certificados según el plan del laboratorio. **No se inventan límites de aceptación:** los fija y valida el laboratorio competente. Los resultados bajo el límite de detección se reportan como tales, nunca como cero. Los balances usan una base temporal común y una reconciliación ponderada por incertidumbre, sin correcciones arbitrarias.

**Frecuencia inicial:** por lote o campaña durante el estudio de representatividad. La frecuencia de rutina se fija con la variabilidad observada (varianza de muestreo frente a varianza de proceso) y se registra en una revisión nueva.

## PC-E01 · Recepción y alimentación

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E01-01 | ROM: Au/Ag, humedad, granulometría | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E01-01 | Masa seca y húmeda | ROM → Mineral dosificado | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E01-02 | Inventario y flujo de Au/Ag | ROM → Mineral dosificado | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E01-03 | Agua y recirculaciones | ROM → Mineral dosificado | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E01-04 | Inventario y pérdidas de carbón (si aplica) | ROM → Mineral dosificado | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E01-05 | Energía y disponibilidad (indicadores auxiliares) | ROM → Mineral dosificado | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E02 · Trituración y cribado

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E02-01 | Producto y retorno: granulometría, Au | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E02-01 | Masa seca y húmeda | Mineral dosificado → Mineral triturado; retorno de sobretamaño | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E02-02 | Inventario y flujo de Au/Ag | Mineral dosificado → Mineral triturado; retorno de sobretamaño | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E02-03 | Agua y recirculaciones | Mineral dosificado → Mineral triturado; retorno de sobretamaño | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E02-04 | Inventario y pérdidas de carbón (si aplica) | Mineral dosificado → Mineral triturado; retorno de sobretamaño | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E02-05 | Energía y disponibilidad (indicadores auxiliares) | Mineral dosificado → Mineral triturado; retorno de sobretamaño | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E03 · Molienda y clasificación

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E03-01 | Rebose y descarga: granulometría, densidad, Au | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E03-01 | Masa seca y húmeda | Mineral triturado; agua → Pulpa clasificada; retorno interno | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E03-02 | Inventario y flujo de Au/Ag | Mineral triturado; agua → Pulpa clasificada; retorno interno | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E03-03 | Agua y recirculaciones | Mineral triturado; agua → Pulpa clasificada; retorno interno | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E03-04 | Inventario y pérdidas de carbón (si aplica) | Mineral triturado; agua → Pulpa clasificada; retorno interno | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E03-05 | Energía y disponibilidad (indicadores auxiliares) | Mineral triturado; agua → Pulpa clasificada; retorno interno | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E04 · Prelixiviación PRELIX

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E04-01 | Entrada y salida: Au sólido y disuelto | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E04-02 | indicadores químicos en laboratorio | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E04-01 | Masa seca y húmeda | Pulpa clasificada → Pulpa acondicionada hacia CIL | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E04-02 | Inventario y flujo de Au/Ag | Pulpa clasificada → Pulpa acondicionada hacia CIL | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E04-03 | Agua y recirculaciones | Pulpa clasificada → Pulpa acondicionada hacia CIL | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E04-04 | Inventario y pérdidas de carbón (si aplica) | Pulpa clasificada → Pulpa acondicionada hacia CIL | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E04-05 | Energía y disponibilidad (indicadores auxiliares) | Pulpa clasificada → Pulpa acondicionada hacia CIL | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E05 · Lixiviación y adsorción CIL

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E05-01 | Pulpa por reactor, carbón cargado y colas: Au, Ag, actividad de carbón | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E05-01 | Masa seca y húmeda | Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E05-02 | Inventario y flujo de Au/Ag | Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E05-03 | Agua y recirculaciones | Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E05-04 | Inventario y pérdidas de carbón (si aplica) | Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E05-05 | Energía y disponibilidad (indicadores auxiliares) | Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E06 · Separación y preparación de carbón cargado

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E06-01 | Carbón de entrada y salida: Au, humedad, tamaño | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E06-02 | efluente: caracterización autorizada | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E06-01 | Masa seca y húmeda | Carbón cargado → Carbón preparado; corrientes de lavado segregadas | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E06-02 | Inventario y flujo de Au/Ag | Carbón cargado → Carbón preparado; corrientes de lavado segregadas | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E06-03 | Agua y recirculaciones | Carbón cargado → Carbón preparado; corrientes de lavado segregadas | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E06-04 | Inventario y pérdidas de carbón (si aplica) | Carbón cargado → Carbón preparado; corrientes de lavado segregadas | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E06-05 | Energía y disponibilidad (indicadores auxiliares) | Carbón cargado → Carbón preparado; corrientes de lavado segregadas | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E07 · Elución Zadra a presión controlada

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E07-01 | Carbón antes/después y eluato: Au/Ag | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E07-02 | registros de lote | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E07-01 | Masa seca y húmeda | Carbón preparado; servicios → Eluato aurífero; carbón descargado | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E07-02 | Inventario y flujo de Au/Ag | Carbón preparado; servicios → Eluato aurífero; carbón descargado | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E07-03 | Agua y recirculaciones | Carbón preparado; servicios → Eluato aurífero; carbón descargado | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E07-04 | Inventario y pérdidas de carbón (si aplica) | Carbón preparado; servicios → Eluato aurífero; carbón descargado | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E07-05 | Energía y disponibilidad (indicadores auxiliares) | Carbón preparado; servicios → Eluato aurífero; carbón descargado | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E08 · Electroobtención

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E08-01 | Solución entrada/salida y producto: Au/Ag | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E08-02 | impurezas | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E08-01 | Masa seca y húmeda | Eluato aurífero → Producto metálico húmedo; solución residual | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E08-02 | Inventario y flujo de Au/Ag | Eluato aurífero → Producto metálico húmedo; solución residual | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E08-03 | Agua y recirculaciones | Eluato aurífero → Producto metálico húmedo; solución residual | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E08-04 | Inventario y pérdidas de carbón (si aplica) | Eluato aurífero → Producto metálico húmedo; solución residual | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E08-05 | Energía y disponibilidad (indicadores auxiliares) | Eluato aurífero → Producto metálico húmedo; solución residual | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E09 · Regeneración y retorno de carbón

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E09-01 | Carbón descargado, regenerado, nuevo y finos: actividad, Au, tamaño | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E09-01 | Masa seca y húmeda | Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E09-02 | Inventario y flujo de Au/Ag | Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E09-03 | Agua y recirculaciones | Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E09-04 | Inventario y pérdidas de carbón (si aplica) | Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E09-05 | Energía y disponibilidad (indicadores auxiliares) | Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E10 · Acondicionamiento de relaves y recuperación de agua

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E10-01 | Colas, agua recuperada y descarga: Au, sólidos, especies reguladas según permiso | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E10-01 | Masa seca y húmeda | Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E10-02 | Inventario y flujo de Au/Ag | Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E10-03 | Agua y recirculaciones | Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E10-04 | Inventario y pérdidas de carbón (si aplica) | Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E10-05 | Energía y disponibilidad (indicadores auxiliares) | Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E11 · Servicios transversales

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E11-01 | Agua de servicio | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E11-02 | controles ambientales y blancos de laboratorio | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E11-01 | Masa seca y húmeda | Energía, agua, insumos, personal → Servicios a todas las etapas; datos | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E11-02 | Inventario y flujo de Au/Ag | Energía, agua, insumos, personal → Servicios a todas las etapas; datos | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E11-03 | Agua y recirculaciones | Energía, agua, insumos, personal → Servicios a todas las etapas; datos | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E11-04 | Inventario y pérdidas de carbón (si aplica) | Energía, agua, insumos, personal → Servicios a todas las etapas; datos | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E11-05 | Energía y disponibilidad (indicadores auxiliares) | Energía, agua, insumos, personal → Servicios a todas las etapas; datos | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

## PC-E12 · Acondicionamiento final y despacho (interfaz opcional)

| Código | Punto y analitos | Método | Frecuencia | Responsable |
|---|---|---|---|---|
| LAB-PC-E12-01 | Producto y residuos: Au/Ag | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |
| LAB-PC-E12-02 | humedad y masa | Ensayo a fuego o AA validado por el laboratorio; granulometría por tamizado; humedad por secado | Por lote o campaña hasta cerrar el estudio de representatividad | Laboratorista (validación independiente) |

| Código | Balance | Frontera | Ecuación de cierre | Datos de entrada |
|---|---|---|---|---|
| BAL-PC-E12-01 | Masa seca y húmeda | Producto de electroobtención → Producto comercial y residuos | Masa seca = masa húmeda × (1 − humedad). Cierre = entradas − salidas − Δinventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E12-02 | Inventario y flujo de Au/Ag | Producto de electroobtención → Producto comercial y residuos | Au contenido (kg) = masa seca (t) × ley (g/t) / 1000; Au en solución (kg) = V (m³) × C (mg/L) / 1000. Cierre = entrada − salidas − ΔAu inventario. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E12-03 | Agua y recirculaciones | Producto de electroobtención → Producto comercial y residuos | Δagua = aportes + lluvia − evaporación − transferencias − agua retenida − descargas. Los retornos internos no se cuentan como alimentación fresca. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E12-04 | Inventario y pérdidas de carbón (si aplica) | Producto de electroobtención → Producto comercial y residuos | Pérdida = carbón entrante − carbón saliente − Δinventario; se registran los finos recuperados. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |
| BAL-PC-E12-05 | Energía y disponibilidad (indicadores auxiliares) | Producto de electroobtención → Producto comercial y residuos | Energía = suma de medidores sin doble conteo; disponibilidad = horas disponibles / horas programadas. | Mediciones sincronizadas, inventarios e incertidumbre de cada medición |

