# Plan y registro de pruebas T-01 a T-12 · A-55

**Código:** ECO-PC-PRU-001 · **Revisión:** R00 · 11-12-2026. Las pruebas vienen de ECO-PC-MASTER-001 §12. Las que se pueden ejecutar sobre el repositorio y el gemelo se corren con [`ejecutar_pruebas.py`](ejecutar_pruebas.py) y con el gemelo en un navegador sin interfaz. Las que requieren el marketplace desplegado quedan especificadas y se ejecutan cuando exista el sistema (ECO §13, fases 1–5).

| Prueba | Criterio (ECO §12) | Objeto | Resultado 11-12-2026 | Evidencia |
|---|---|---|---|---|
| T-01 importación | Conteos y códigos exactos | Registros PC y unidades del gemelo | **Superada**: 79 ACT, 139 INF, 266 PL, 60 BAL, 18 LAB, sin duplicados; 304 unidades con posición válida y EQ-UUID único | `ejecutar_pruebas.py` |
| T-02 permisos | Aislamiento entre dos tenants y en búsqueda | Marketplace | No ejecutable: sistema no desplegado. Caso de prueba: usuario del tenant A busca un TAG privado del tenant B → 0 resultados y evento auditado | — |
| T-03 revisión | R00 inmutable; no se publica lo no aprobado | Repositorio | **Superada**: ningún archivo R00 cambió después de su primera versión (historial git) | `ejecutar_pruebas.py` |
| T-04 concurrencia | Dos reservas no dejan stock negativo | WMS | No ejecutable: sistema no desplegado. Caso: dos reservas simultáneas de la última unidad → una aceptada y otra rechazada (409) | — |
| T-05 idempotencia | Reenvío de recepción no duplica saldo | WMS | No ejecutable. Caso: POST /v1/wms/receipts dos veces con la misma clave → un solo movimiento | — |
| T-06 cuarentena | No reservable hasta liberación | WMS | No ejecutable. Caso: lote en cuarentena → la reserva devuelve 422 | — |
| T-07 balance | Caso sintético; error de unidades detectado | Gemelo (Auditoría) | **Superada**: cierre de Au sintético 0,000 g/d; el error g/t ↔ kg/t (×1000) se detecta | Pestaña Auditoría del gemelo R04 |
| T-08 LAB | QA/QC fallido retiene el resultado | Gemelo (Auditoría) | **Superada**: el par de duplicados fuera de la tolerancia de prueba queda retenido; el otro se libera | Pestaña Auditoría del gemelo R04 |
| T-09 integración | Reintento y reconciliación ERP/EAM | Marketplace | No ejecutable. Caso: caída del ERP durante una OC → reintento con backoff, sin duplicar la OC | — |
| T-10 seguridad OT | No existe ruta de comando | Gemelo y pasarela | **Superada**: el conector del gemelo no envía datos (análisis de código) y en el piloto con la pasarela simulada se recibieron **0 tramas** del navegador | `ejecutar_pruebas.py`; registro del piloto A-46 |
| T-11 recuperación | Restauración e integridad | Marketplace | No ejecutable. Caso: restaurar la copia de respaldo y verificar hashes SHA-256 | — |
| T-12 accesibilidad | Teclado, lector de pantalla, contraste | Marketplace y gemelo | Parcial en el gemelo: controles con foco visible y objetivos de 34–44 px. Auditoría WCAG 2.2 AA completa pendiente del sistema | — |

**Resumen:** 5 de 12 pruebas ejecutadas y superadas (T-01, T-03, T-07, T-08, T-10); 7 especificadas a la espera del sistema desplegado.
