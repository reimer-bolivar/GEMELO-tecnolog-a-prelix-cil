# Matriz de trazabilidad épica → caso de uso → pantalla · A-54

**Código:** ECO-PC-TRAZ-001 · **Revisión:** R00 · 11-12-2026. Pantallas DU (08 usuario final), DP (09 proveedor) y SA (10 superadministrador), más el gemelo PC.

| Épica | CU | Nombre | Pantallas |
|---|---|---|---|
| EP-01 Gobernanza | CU-01-01 | Importar registros PC | SA-05, SA-06 |
| EP-01 Gobernanza | CU-01-02 | Versionar documento | SA-04 |
| EP-01 Gobernanza | CU-01-03 | Controlar acceso | DU-03, DU-08, DU-12, DP-02, DP-03, DP-12, SA-02, SA-04, SA-13 |
| EP-02 Catálogo y búsqueda | CU-02-01 | Explorar etapas | DU-01, SA-05, Gemelo PC (lista por etapas) |
| EP-02 Catálogo y búsqueda | CU-02-02 | Buscar y filtrar | DU-04, DP-03 |
| EP-02 Catálogo y búsqueda | CU-02-03 | Comparar productos | DU-04, DU-09 |
| EP-03 Proveedores | CU-03-01 | Registrar proveedor | DP-02, SA-07 |
| EP-03 Proveedores | CU-03-02 | Publicar oferta | DP-01, DP-02, DP-03, DP-04, DP-07, SA-07 |
| EP-03 Proveedores | CU-03-03 | Gestionar reputación | DP-01, DP-02, DP-09 |
| EP-04 Compras | CU-04-01 | Solicitar RFQ | DU-05, DU-10, DP-01, DP-05, DP-10, SA-08 |
| EP-04 Compras | CU-04-02 | Aprobar OC | DU-06, SA-08 |
| EP-04 Compras | CU-04-03 | Seguir pedido | DU-06, DU-07, DP-06, DP-10, SA-08 |
| EP-05 Ingeniería | CU-05-01 | Vincular fichas | DP-03, DP-08, SA-06 |
| EP-05 Ingeniería | CU-05-02 | Gestionar planos | DP-08 |
| EP-05 Ingeniería | CU-05-03 | Gestionar manuales | DU-08, DP-08 |
| EP-06 Metalurgia | CU-06-01 | Registrar balance | SA-10 |
| EP-06 Metalurgia | CU-06-02 | Reconciliar balance | SA-10 |
| EP-06 Metalurgia | CU-06-03 | Aprobar balance | SA-10 |
| EP-07 Laboratorio | CU-07-01 | Registrar muestra | SA-11 |
| EP-07 Laboratorio | CU-07-02 | Validar análisis | SA-11 |
| EP-07 Laboratorio | CU-07-03 | Emitir informe | SA-11 |
| EP-08 WMS entrada | CU-08-01 | Recibir OC | DU-07, DP-06, SA-09 |
| EP-08 WMS entrada | CU-08-02 | Inspeccionar | SA-09 |
| EP-08 WMS entrada | CU-08-03 | Ubicar | SA-09 |
| EP-09 WMS salida | CU-09-01 | Reservar repuesto | SA-09 |
| EP-09 WMS salida | CU-09-02 | Preparar y entregar | SA-09 |
| EP-09 WMS salida | CU-09-03 | Devolver | SA-09 |
| EP-10 WMS control | CU-10-01 | Contar inventario | SA-09 |
| EP-10 WMS control | CU-10-02 | Reponer | SA-09 |
| EP-10 WMS control | CU-10-03 | Rastrear lote | DP-07, SA-09 |
| EP-11 Integraciones | CU-11-01 | Integrar ERP | SA-15 |
| EP-11 Integraciones | CU-11-02 | Integrar EAM | SA-06, SA-15 |
| EP-11 Integraciones | CU-11-03 | Integrar laboratorio/OT | SA-15, Gemelo PC (conexión OT) |
| EP-12 Seguridad y analítica | CU-12-01 | Administrar identidad | DU-02, DU-03, DU-12, DP-12, SA-02, SA-03, SA-13, SA-14 |
| EP-12 Seguridad y analítica | CU-12-02 | Auditar eventos | DU-12, SA-12 |
| EP-12 Seguridad y analítica | CU-12-03 | Medir desempeño | DU-11, DU-12, DP-11, SA-01, SA-16, Gemelo PC (KPI reales/simulados) |

**Cobertura:** 36 de 36 casos de uso tienen al menos una pantalla; 40 de 40 pantallas tienen al menos un caso de uso. Códigos CU inexistentes en la matriz: 0.
