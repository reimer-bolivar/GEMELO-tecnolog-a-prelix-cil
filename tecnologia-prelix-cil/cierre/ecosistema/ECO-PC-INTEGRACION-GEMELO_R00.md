# Integración del gemelo PC en el ecosistema ECO-PC · A-53

**Código:** ECO-PC-INT-GD-001 · **Revisión:** R00 · 11-12-2026.

## Ubicación en el ecosistema

- **Mapa de sitio:** Mi planta → **Activos instalados** (ECO-PC-SITEMAP-001, sección 11).
- **Habilitación:** por planta, desde «Mis empresas / plantas» (ECO-PC-DU-03), módulo «Activos».
- **Seguridad:** la de «Configuración y seguridad» (ECO-PC-DU-12): RBAC + ABAC, MFA, ACL documental y auditoría. El gemelo es de solo lectura para todos los roles.

## Identificadores

| Entidad ECO | En el gemelo | Regla |
|---|---|---|
| Technology | PC | — |
| Stage | PC-E01 … PC-E12 | No renumerar |
| AssetPosition | PC-E##-## (79) y propuestas D-09 (3) | Las propuestas no se publican hasta que las apruebe la gobernanza |
| InstalledAsset | **EQ-UUID** (UUID v5 del código `PC-E##-##-Unn`, espacio de nombres `6f1c2b9e-5a1d-4c8e-9a0e-5043504c4d31`) | Estable: el mismo código genera siempre el mismo UUID. Está en PC_GD_UNIDADES_R03 y en la ficha del gemelo |
| Document | PL-PC, INF-PC, FT-PC | Enlazados por posición |
| BalanceDefinition / LabDefinition | BAL-PC (60) / LAB-PC (18) | Visibles por etapa; puntos LAB en 3D |

## API (ECO §11)

| Operación | Uso por el gemelo |
|---|---|
| `GET /v1/stages/{id}/assets` | Carga posiciones y unidades (EQ-UUID, posición, modelo, trazabilidad). Sustituye al CSV embebido cuando exista el sistema |
| `GET /v1/documents?position=PC-E##-##` | Lista PL, INF y FT de una posición, según ACL |
| `POST /v1/balance-runs` · `POST /v1/lab/samples` | **No los usa**: el gemelo no escribe |
| Pasarela OT (DMZ) | WebSocket de solo lectura con mensajes `{"<EQ-UUID o código>.<señal>": valor}` |

## Contrato de datos del gemelo

Campos mínimos por unidad: `eq_uuid`, `unit_code`, `position`, `stage`, `name`, `model`, `qty`, `kw`, `link`, `condition`, `src_pbo`, `src_uid`, `src_cil`, `design_source`. El formato de referencia es `PC_GD_UNIDADES_R03.csv`. La geometría (`gemelo/datos/pc_geo.json`) se publica como archivo estático, sin datos privados.

## Implementado en el gemelo R04

EQ-UUID visible en la ficha de cada unidad; carga desde el CSV del repositorio; conector OT de solo lectura probado con la pasarela simulada (`gemelo/pasarela/`).
