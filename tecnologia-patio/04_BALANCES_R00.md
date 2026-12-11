# Listado maestro de balances metalúrgicos T22

**Revisión:** R00 · 10-12-2026 · Prediseño conceptual, no apto para construcción.

| Código | Etapa | Balance / ecuación | Datos necesarios |
|---|---|---|---|
| BAL-T22-E01-01 | Recepción y alimentación | Masa seca = masa húmeda × (1 − humedad); Au contenido = masa seca × ley / 1000 (kg). | ROM y descarga de alimentador; mediciones sincronizadas, inventarios e incertidumbre |
| BAL-T22-E02-01 | Trituración y cribado | F = P + rechazo + Δinventario; energía específica = kWh/t seca; cierre granulométrico por fracción. | Alimentación, producto cribado y rechazo; mediciones sincronizadas, inventarios e incertidumbre |
| BAL-T22-E03-01 | Lixiviación moderna en patio | Au entrada − Au residual − Au neto en solución − ΔAu inventario = error de cierre; extracción aparente = 1 − Au residual/Au inicial (solo cohortes comparables). | Mineral depositado, residuo representativo y solución colectada; mediciones sincronizadas, inventarios e incertidumbre |
| BAL-T22-E04-01 | Gestión de soluciones | Au en solución (kg) = V(m³) × C(mg/L)/1000; Δinventario = entradas − salidas. | Entrada y salida de pozas, transferencia externa y retorno; mediciones sincronizadas, inventarios e incertidumbre |
| BAL-T22-E05-01 | Relaves y agua | Δagua = aportes + lluvia − evaporación − transferencia − agua retenida − descarga autorizada; balance de sólidos por destino. | Residuo, agua recuperada, monitoreo ambiental y lodos si existen; mediciones sincronizadas, inventarios e incertidumbre |
| BAL-T22-E06-01 | Servicios transversales | Energía total = suma de medidores sin doble conteo; disponibilidad = horas disponibles/horas programadas. | Medidores, patrones, muestras de control y registros de mantenimiento; mediciones sincronizadas, inventarios e incertidumbre |

## Balance global y caso contable
Base de referencia: 500 t secas/d; ley hipotética 5 g/t Au → 2,5 kg Au contenido/d. No es producción. Para ilustrar exclusivamente el cierre contable de una cohorte, 500 t con 5 g/t contienen 2,5 kg; si un ensayo hipotético reportara 1,8 kg en solución neta y 0,7 kg en residuo, el cierre sería 0 kg y la extracción aparente 72 %. No se presume rendimiento real ni se extrapola a producción diaria. Ag: ley y recuperación ND. La solución transferida no es doré.

Cierre por componente = entradas − salidas − cambio de inventario. Usar base temporal común; reconciliación ponderada por incertidumbre de mediciones, sin imponer correcciones arbitrarias. Para agua, medir lluvia, evaporación, aportes, retención y descargas; retornos internos se cancelan en el límite global. Para energía, sumar consumos sin duplicar medidores principales y secundarios.

Fuentes documentales consultadas: TES-AU-MASTER-001_R01.md, capítulo 22 (líneas 4918–5142); TES-AU-MASTER-001_R03_INFOGRAFIAS.md (sección T22); TES-AU-MASTER-001_R04_PLANOS.md (sección T22, lectura parcial); infografía adjunta del 10-12-2026. Los desarrollos adicionales son propuestas conceptuales, no resultados experimentales.
