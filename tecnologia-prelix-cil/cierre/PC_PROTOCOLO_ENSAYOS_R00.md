# Protocolo de ensayos comparativos CIL directo frente a PRELIX · A-30

**Código:** PC-INV-PROT-001 · **Revisión:** R00 · 11-12-2026 · Diseño experimental para responder la pregunta doctoral de PC-MASTER-001. **No contiene resultados.** La ejecución requiere un laboratorio competente (ISO/IEC 17025 como referencia) y personal habilitado para manejar cianuro.

## Pregunta e hipótesis

- **Pregunta:** ¿qué aporte incremental tiene PRELIX frente a CIL directo en recuperación, costo y desempeño ambiental, teniendo en cuenta la recuperación final y los recirculados?
- **H1:** la recuperación final de Au con PRELIX supera a la de CIL directo en al menos el umbral de relevancia económica Δ*, que fija la evaluación económica antes de ensayar.
- **H0:** no hay diferencia mayor que Δ*.
- Se reportan también los resultados negativos y nulos.

## Diseño

| Elemento | Definición |
|---|---|
| Unidad experimental | Ensayo de botella o columna agitada sobre una submuestra de un compósito por dominio |
| Factores | Ruta (CIL directo / PRELIX + CIL), tiempo de prelixiviación (2 niveles, equivalentes a 2 y 4 tanques), P80 de molienda (2 niveles) |
| Bloques | Dominio mineralógico (óxido, transición, sulfuro u otros que defina la geología) |
| Réplicas | Mínimo 3 por combinación; el número final sale del piloto (potencia estadística sobre Δ*) |
| Aleatorización | Orden de ensayo aleatorio dentro de cada bloque; analista ciego a la ruta cuando sea posible |
| Variables de respuesta | Extracción de Au/Ag a solución y a carbón; Au en residuo; consumo de NaCN y cal; carga de carbón; tiempo a la extracción del 90 % de la extracción final |
| Variables de control | Ley de cabeza, densidad de pulpa, concentración de carbón, pH y O₂ disuelto: se registran tal como se fijen en el procedimiento del laboratorio. **Este protocolo no fija consignas químicas** (PC-MASTER-001) |
| Muestreo | Según LAB-PC-E04-01, LAB-PC-E04-02 y LAB-PC-E05-01 |
| Balance | Cierre de Au por ensayo (BAL-PC-E04-02 y BAL-PC-E05-02) |

## Análisis

1. Cierre de balance por ensayo; si un ensayo no cierra dentro de la tolerancia que apruebe el laboratorio, se investiga y no se usa sin justificación documentada.
2. Modelo lineal mixto: ruta × tiempo × P80, con el dominio como efecto aleatorio. Intervalos de confianza del 95 % para la diferencia de recuperación.
3. Ajuste cinético por ensayo con `calibrar_cinetica.py` (A-32), para alimentar el gemelo.
4. Evaluación económica y ambiental (multicriterio) con la diferencia estimada y su incertidumbre.

## Criterio de decisión

D-01 ya fija el caso base del gemelo (PRELIX 4 + CIL 8). Este protocolo **confirma o revisa** esa decisión: si el intervalo de confianza de la diferencia no supera Δ*, se abre una revisión de D-01.

## Entregables

Informe de ensayos con datos crudos, cadena de custodia, balances, ajuste cinético e intervalos; archivo CSV en el formato de `gemelo/calibracion/plantilla_ensayos.csv`.
