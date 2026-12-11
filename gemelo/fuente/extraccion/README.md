# Extracción de los diseños 3D de los gemelos base

`gemelo/datos/pc_geo.json` contiene la geometría de cada equipo, tal como la dibujan los gemelos base:

- **PBO-500:** GEMELO_DIGITAL_3D_PBO500_R05.html. Cada equipo es el objeto con `userData.asset.tag`.
- **Gemelo CIL:** Gemelo digital 3D · Planta CIL 500 t/d. Cada equipo es el grupo con `name === userData.tag`.

## Procedimiento

1. Se carga cada gemelo en Chrome sin interfaz (Playwright). Para el gemelo CIL, las peticiones a `cdn.jsdelivr.net/npm/three@0.160.0/...` se sirven con `shims/`. El módulo `three.module.js` se arma con `gemelo/vendor/three_r160_bundle.js` y la exportación de sus nombres.
2. Se registran las escenas con un gancho en `Scene.prototype.updateMatrixWorld`. En PBO-500 el gancho se inserta en su bundle, después de OrbitControls.
3. `extract.js` recorre cada TAG y aplica las matrices de mundo, incluidas las instancias. Agrupa las mallas por material (color, metalidad, rugosidad y opacidad) y simplifica por agrupamiento de vértices, con clave de normal para conservar las caras planas. El límite es de 5 000 vértices por equipo en PBO-500 y 6 000 en el gemelo CIL. Después cuantiza las posiciones a 16 bits y las normales a 8 bits.
4. Se asigna el diseño a cada unidad de `PC_GD_UNIDADES_R01`: primero el TAG de PBO-500 y, si no tiene diseño, los TAG del gemelo CIL. Las geometrías idénticas se guardan una sola vez.

Resultado: 292 de 297 unidades con diseño y 262 geometrías únicas (unos 517 000 vértices). Sin diseño quedan PC-E10-02-U03, PC-E10-02-U04, PC-E11-ND-U11, PC-E12-01-U09 y PC-E12-ND-U12: son variantes alternativas que ningún gemelo base dibuja.

Los gemelos base no se modifican; solo se leen.

## Ubicación (R02 del gemelo)

`extract_pos.js` obtiene la caja de mundo de cada equipo con el mismo filtrado que la geometría: centro en x/z y base en y. Las unidades con diseño del PBO-500 toman esa posición. Las del gemelo CIL se refieren a su equipo común más cercano: posición en PBO-500 del vecino + desplazamiento en el gemelo CIL. `extract_site.js` extrae el sitio del PBO-500 (terreno y grupos de plataformas, racks y tuberías) con su origen. El terreno usa el color medio de su textura (#875e3c).

## Segunda pasada (R03 del gemelo)

- **Simplificación con tope por pieza:** la celda de agrupamiento de cada malla no supera el 22 % de su dimensión menor, así que tubos, barandas y perfiles conservan su forma.
- **Color:** el color del material se multiplica por el color medio de su textura y, si los tiene, por el de sus colores de vértice.
- **Sitio y tuberías:** 115 objetos de la escena del PBO-500 que no son equipos: terreno, losas, racks, estructuras, 39 tramos `flow` y 6 grupos de flechas. Se excluyen el cielo, los terrenos lejanos y las lanzas del contraste CIL-6.
- **Registros funcionales:** los 36 FC del PBO-500 se extraen con su posición (`geo_fc.json`, `pos_fc.json`).
- **Ensamblado:** `build_pkg.py` asigna diseños y posiciones con `PC_GD_UNIDADES_R02` (sin espesador), mueve en espiral los equipos del gemelo CIL que chocan y genera las conexiones de las líneas del gemelo CIL (`LN`, `LN4`, `LN5`, `LNIF`) que tocan sus equipos propios.
