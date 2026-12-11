# Gemelo digital PC · PRELIX + CIL

**Código:** PC-GD-001 · **Revisión:** R00 · 11-12-2026 · Prediseño académico, no apto para construcción.

Gemelo 3D de la tecnología PC. Se gobierna por el expediente [`tecnologia-prelix-cil/expediente-PC/`](../tecnologia-prelix-cil/expediente-PC/PC_TECNOLOGIA_R00.md) y por el plan [PC-GD-PM-001 R01](../tecnologia-prelix-cil/PLAN_MAESTRO_GEMELO_PC_R01.md).

## Abrir

Abrir `index.html` en un navegador con WebGL. Es un único archivo autónomo: incluye three.js r160 y no necesita internet.

## Contenido

- **Planta 3D:** las 12 etapas PC-E01…E12, las 79 posiciones PC y las 297 unidades heredadas de los gemelos PBO-500 R05 y CIL 500 t/d. Las posiciones sin unidad se dibujan como marcadores rojos discontinuos (por modelar). Incluye flujos animados entre etapas según PC_TECNOLOGIA.
- **Ficha por posición:** origen T27/T18, ficha FT pendiente, cobertura, decisiones aplicables y unidades, con su trazabilidad a AU500-ACT y a los TAG del gemelo CIL, y sus señales.
- **Documentos:** registros PL-PC, INF-PC, BAL-PC y LAB-PC de cada posición y etapa. Aparecen como «registro sin archivo».
- **Escenarios D-01:** CIL directo 6, PRELIX 2 + CIL 6 y PRELIX 4 + CIL 8. Usa un modelo de tanques en serie con banda P10–P90. Es una hipótesis de prediseño, no un resultado ni una consigna.
- **Modos:** sombra (solo lectura), comisionamiento virtual (inyección de fallas simuladas) y asesor. La supervisión está bloqueada.
- **Auditoría:** conteos del expediente (12/79/266/139/60/18), códigos únicos, posiciones sin unidad, vínculos por analogía, unidades sin posición y decisiones.
- **Conexión OT:** WebSocket de solo lectura hacia la pasarela de la DMZ. Solo recibe mensajes JSON (`{"PC-E05-01-U01.Nivel": 81.4}`) y no tiene ninguna función de escritura (prueba T-10).

El gemelo no muestra consignas, recetas químicas, secuencias de maniobra ni valores de presión o temperatura (PC-MASTER-001). Las señales son simuladas salvo que haya conexión OT.

## Regenerar

Los datos no se editan dentro del HTML. Si cambian los registros, se regenera desde la raíz del repositorio:

```
python3 gemelo/fuente/build.py
```

Lee `PC_TECNOLOGIA_R00`, `PC_ACT_R00`, los ebooks E01–E12, `PC_GD_UNIDADES_R00.csv` y `PC_ACT_COBERTURA_GEMELOS_R00.csv`, y escribe `gemelo/index.html`. La interfaz está en `fuente/index_src.html`.

`vendor/three_r160_bundle.js`: three.js r160 y OrbitControls (licencia MIT, © three.js authors), extraídos del bundle de GEMELO_DIGITAL_3D_PBO500_R05.
