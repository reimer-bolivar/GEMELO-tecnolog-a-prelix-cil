# Gemelo digital PC · PRELIX + CIL

**Código:** PC-GD-001 · **Revisión:** R08 · 14-12-2026 · Prediseño académico, no apto para construcción.

| Revisión | Cambio |
|---|---|
| R00 | Primera emisión, con geometría paramétrica propia. |
| **R01** | Cada equipo usa el **diseño 3D real de los gemelos base** (PBO-500 R05 y CIL 500 t/d), extraído de su escena: 292 de 297 unidades. Usa el registro PC_GD_UNIDADES_R01 (gemelo CIL con 5 tanques CIL; 405 y 501 dobles; AP-301/303/305; DTX-1/2). Escenarios D-01 corregidos: CIL directo 6, PRELIX 2 + CIL 5 y PRELIX 4 + CIL 8. |
| **R02** | **Ubicación como en los gemelos base**: posición y cota del plano del PBO-500 para 263 unidades. Las 29 que solo están en el gemelo CIL se refieren a su vecino común más cercano. Se agrega la capa «Sitio PBO-500» (terreno, plataformas, racks y tuberías). Las etapas PC se ven como zonas, etiquetas y flujos sobre el plano. |
| **R03** | Segunda pasada. **Sin espesador** (D-02): sin THK-301 / 217 ni bombas 220. **Tuberías:** toda la tubería de proceso del PBO-500 (`flow`, racks, soportes y flechas), más 9 conexiones generadas para las líneas del gemelo CIL que llegan a sus equipos propios. **Fidelidad:** simplificación que respeta el grosor de cada pieza, colores de texturas, 36 registros funcionales del PBO-500 en 3D (pilas ROM, tolva con parrilla, sumideros…) y 24 equipos del gemelo CIL reubicados sin choques. Usa PC_GD_UNIDADES_R02 (295 unidades). |
| R04 | Cierre de actividades. Caso base D-01 (PRELIX 4 + CIL 8). Posiciones propuestas D-09. **79/79 posiciones con unidad** (A-40) y 304/304 con diseño (A-41). Presión y temperatura del fabricante ocultas (D-11). EQ-UUID en la ficha. Puntos LAB-PC en 3D y BAL-PC por etapa (A-45). Pruebas T-07, T-08 y T-10 en la Auditoría. Piloto con la pasarela simulada (`pasarela/`). Geometría publicada comprimida (11,7 MB). Usa PC_GD_UNIDADES_R03. |
| R05 | Revisión de interconexiones. Cada ficha de equipo muestra sus **entradas y salidas** (lista PC-IC-001, 501 interconexiones) con enlace al equipo del otro extremo. La tolva PC-E01-02 pasa a ser la tolva de recepción ROM FC-E01-001; la tolva de finos TF-001 se dibuja una sola vez, dentro de FDR-201. Dejan de dibujarse los duplicados 110, 202 y SK-301; 205, 206 y DC-102 pasan a alternativa. Lazo de 8 tanques CIL completo: agitadores de CIL-07/08, cribas SCR-CIL-06/07 y air-lift TR-CIL-06/07/08. Usa PC_GD_UNIDADES_R04. |
| R06 | **Animaciones por etapa:** material sobre las correas, partículas en las tuberías de servicio, burbujas de aireación en PRE, CIL y detox, y brillo en horno, fundición, calentadores y celda EW. **Tuberías de servicio:** 194 tuberías trazadas por rack desde PC-IC-001 (agua, aire, O₂, reactivos, cal, ácido, gases, drenajes…), con soportes; no se repiten las que el gemelo base ya dibuja. **Flujo de proceso por etapa** recalculado de PC-IC-001 (flujos entre equipos y 20 flujos entre etapas con su medio), en lugar de la lista fija de R05. **Etiquetas sin parpadeo:** prioridad fija, sin superposición y posición en píxeles enteros. **Menús desplegables** Vista, Capas y Flujos y tuberías en la barra inferior. |
| R07 | **Animaciones corregidas y ampliadas.** El material de las correas sigue el eje real de cada faja (ajuste por PCA y cota de la banda), en piedras más pequeñas y sin trozos flotando. **Superficie de líquido** en 19 tanques abiertos (PRE, CIL, acondicionamiento, detox, espesador, clarificador, cal y NaCN), con centro y radio ajustados a la pared y nivel bajo el borde: remolino y espuma en los agitados, granos de carbón en los CIL y rastra lenta en el espesador y el clarificador. **Vibración** de cribas (SC-01-105, SC-03-301, SC-04-401/402, SCR-102, cribas interetapa), del alimentador FE-01-101 y excéntrica de las chancadoras. **Tuberías de servicio ordenadas:** colector común con ramales cuando un equipo reparte o recibe el mismo servicio de 3 o más equipos, boquillas en el lado más cercano y sin trazos internos entre equipos que se contienen. |
| **R08** | **Visor 3D de cada activo.** Botón «🔍 Ver modelo 3D y detalles» en cada ficha, o doble clic sobre el equipo en la planta: abre el modelo aislado con giro, alambre, corte, cotas (largo × ancho × alto de la envolvente), triángulos y materiales, junto con la ficha completa y sus interconexiones (los enlaces abren el equipo del otro extremo en el mismo visor). «Ver en planta» vuelve a la posición. |

Se gobierna por el expediente [`tecnologia-prelix-cil/expediente-PC/`](../tecnologia-prelix-cil/expediente-PC/PC_TECNOLOGIA_R00.md) y por el plan [PC-GD-PM-001 R07](../tecnologia-prelix-cil/PLAN_MAESTRO_GEMELO_PC_R07.md).

## Abrir

Abrir `index.html` en un navegador con WebGL. Es un archivo autónomo de unos 25 MB, con three.js r160 y los diseños incluidos, y funciona sin internet.

## Contenido

- **Planta 3D:** 12 etapas PC-E01…E12, 79 posiciones y 297 unidades. Cada unidad lleva el diseño del gemelo base del que procede, con sus colores originales y sus dimensiones reales. Cada equipo está en la posición y cota que tiene en el gemelo base, sobre el sitio del PBO-500, que se puede apagar. Las posiciones sin unidad aparecen como marcadores rojos discontinuos junto a su etapa. Hay flujos animados entre etapas.
- **Colores:** diseño original (por defecto), cobertura, vínculo, condición o etapa.
- **Ficha por posición:** origen, ficha FT, cobertura, decisiones, unidades con la **fuente de su diseño 3D** (por ejemplo «PBO-500 · ML-02-204»), trazabilidad AU500-ACT / gemelo CIL y señales.
- **Documentos:** PL-PC, INF-PC, BAL-PC y LAB-PC de cada posición y etapa.
- **Escenarios D-01:** CIL directo 6, PRELIX 2 + CIL 5 y PRELIX 4 + CIL 8, con un modelo de tanques en serie y banda P10–P90. Es una hipótesis de prediseño, no una consigna.
- **Modos:** sombra, comisionamiento virtual y asesor. La supervisión está bloqueada.
- **Auditoría y conexión OT** de solo lectura (prueba T-10).

## Regenerar

```
python3 gemelo/fuente/build.py
```

Lee el expediente PC, `PC_GD_UNIDADES_R04.csv`, `PC_ACT_COBERTURA_GEMELOS_R04.csv`, `gemelo/datos/pc_geo.json` y `gemelo/datos/pc_ic.json` (interconexiones, generado por `tecnologia-prelix-cil/cierre/interconexiones/construir_interconexiones.py`). Cómo se extraen los diseños de los gemelos base está en [`fuente/extraccion/`](fuente/extraccion/README.md).

`vendor/three_r160_bundle.js`: three.js r160 y OrbitControls (licencia MIT, © three.js authors), extraídos del bundle de GEMELO_DIGITAL_3D_PBO500_R05.

## Pasarela OT simulada y calibración

- `pasarela/pasarela_simulada.py`: pasarela de solo lectura para probar la pestaña «Conexión OT» (`python3 gemelo/pasarela/pasarela_simulada.py` y luego conectar a `ws://localhost:8765/pc`). Cuenta y descarta cualquier trama que envíe el navegador (prueba T-10).
- `calibracion/calibrar_cinetica.py`: ajusta k PRELIX, k CIL y E∞ a partir de ensayos de botella (`--prueba` valida con datos sintéticos). Plantilla en `calibracion/plantilla_ensayos.csv`.
- `datos/pc_geo.gz.json`: la misma geometría comprimida (gzip en base64) que usa la versión publicada.
