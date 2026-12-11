# Catálogo de casos de uso del ecosistema ECO-PC · A-52

**Código:** ECO-PC-CU-001 · **Revisión:** R00 · 11-12-2026.

**Hallazgo:** la fuente de los casos de uso sí existe: es ECO-PC-MASTER-001 §6–7, con **36 casos** (CU-01-01 … CU-12-03), uno por historia de usuario, en 12 épicas. La lista de actividades R00 afirmaba que no había fuente; esta revisión lo corrige. Los 9 códigos que citan las maquetas existen todos en el documento maestro.

Estructura común (ECO §6–7): precondición «rol válido y ámbito autorizado»; flujo básico «el usuario inicia, el sistema valida permisos y datos, ejecuta, registra el evento y muestra el resultado»; alternativas «datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado»; tres tareas por historia (modelo/API y reglas; interfaz y permisos; prueba de aceptación, auditoría y error).

| CU | Historia | Épica | Actor | Nombre | Objetivo (quiero…) | Criterio de aceptación | MoSCoW | Citado en maquetas |
|---|---|---|---|---|---|---|---|---|
| CU-01-01 | HU-01-01 | EP-01 Gobernanza | Custodio documental | Importar registros PC | importar los cinco registros sin perder códigos | 79 ACT, 139 INF, 266 PL, 60 BAL y 18 LAB se reconcilian; duplicados rechazados | M |  |
| CU-01-02 | HU-01-02 | EP-01 Gobernanza | Custodio documental | Versionar documento | publicar una revisión aprobada | R00 permanece intacta; revisión no aprobada no es pública | M |  |
| CU-01-03 | HU-01-03 | EP-01 Gobernanza | Custodio documental | Controlar acceso | clasificar documentos | un usuario ajeno no obtiene contenido ni metadatos restringidos | M | sí |
| CU-02-01 | HU-02-01 | EP-02 Catálogo y búsqueda | Comprador | Explorar etapas | navegar la jerarquía PC | 12 etapas y sus activos visibles según ACL | M |  |
| CU-02-02 | HU-02-02 | EP-02 Catálogo y búsqueda | Comprador | Buscar y filtrar | encontrar productos por TAG y familia | resultados pertinentes sin fuga privada | M | sí |
| CU-02-03 | HU-02-03 | EP-02 Catálogo y búsqueda | Comprador | Comparar productos | comparar atributos y ofertas | unidades normalizadas y datos faltantes marcados | M |  |
| CU-03-01 | HU-03-01 | EP-03 Proveedores | Proveedor | Registrar proveedor | solicitar alta verificable | perfil queda pendiente hasta revisión independiente | M | sí |
| CU-03-02 | HU-03-02 | EP-03 Proveedores | Proveedor | Publicar oferta | asociar oferta a producto | precio o RFQ, moneda y vigencia obligatorios | M | sí |
| CU-03-03 | HU-03-03 | EP-03 Proveedores | Proveedor | Gestionar reputación | responder opiniones verificadas | solo transacción válida genera reseña; moderación auditada | M | sí |
| CU-04-01 | HU-04-01 | EP-04 Compras | Compras | Solicitar RFQ | comparar cotizaciones | ofertas versionadas y criterios técnicos registrados | M |  |
| CU-04-02 | HU-04-02 | EP-04 Compras | Compras | Aprobar OC | emitir orden tras aprobación | límite presupuestario y doble control aplicados | M |  |
| CU-04-03 | HU-04-03 | EP-04 Compras | Compras | Seguir pedido | gestionar entregas y devoluciones | estado y recepciones parciales conciliados | M |  |
| CU-05-01 | HU-05-01 | EP-05 Ingeniería | Ingeniero | Vincular fichas | asociar evidencia OEM al TAG | ficha requerida no pasa a certificada sin evidencia | M | sí |
| CU-05-02 | HU-05-02 | EP-05 Ingeniería | Ingeniero | Gestionar planos | cargar plano real y versión | estado conceptual/aprobado/as-built y disciplina visibles | M |  |
| CU-05-03 | HU-05-03 | EP-05 Ingeniería | Ingeniero | Gestionar manuales | consultar IOM vigente | solo revisión autorizada disponible | M |  |
| CU-06-01 | HU-06-01 | EP-06 Metalurgia | Metalurgista | Registrar balance | capturar corrientes e inventarios | unidades y período obligatorios; no se suman retornos | M |  |
| CU-06-02 | HU-06-02 | EP-06 Metalurgia | Metalurgista | Reconciliar balance | evaluar cierre e incertidumbre | diferencia y tolerancia aprobada visibles; no se ocultan residuos | M |  |
| CU-06-03 | HU-06-03 | EP-06 Metalurgia | Metalurgista | Aprobar balance | congelar versión validada | trazabilidad a muestras y datos fuente | M |  |
| CU-07-01 | HU-07-01 | EP-07 Laboratorio | Laboratorista | Registrar muestra | generar cadena de custodia | ID único y matriz, hora, lote obligatorios | M |  |
| CU-07-02 | HU-07-02 | EP-07 Laboratorio | Laboratorista | Validar análisis | aplicar QA/QC | resultados fuera de control quedan retenidos | M |  |
| CU-07-03 | HU-07-03 | EP-07 Laboratorio | Laboratorista | Emitir informe | publicar resultado aprobado | método, incertidumbre y revisión conservados | M |  |
| CU-08-01 | HU-08-01 | EP-08 WMS entrada | Almacén | Recibir OC | registrar recepción parcial | cantidad, lote, serie y discrepancia validados | M |  |
| CU-08-02 | HU-08-02 | EP-08 WMS entrada | Almacén | Inspeccionar | liberar o poner en cuarentena | stock no liberado no es reservable | M |  |
| CU-08-03 | HU-08-03 | EP-08 WMS entrada | Almacén | Ubicar | confirmar ubicación escaneada | movimiento conserva origen y destino | M |  |
| CU-09-01 | HU-09-01 | EP-09 WMS salida | Almacén | Reservar repuesto | asignar stock a OT | no se reserva más que disponible | M |  |
| CU-09-02 | HU-09-02 | EP-09 WMS salida | Almacén | Preparar y entregar | confirmar picking y salida | serie/lote coinciden; movimiento idempotente | M |  |
| CU-09-03 | HU-09-03 | EP-09 WMS salida | Almacén | Devolver | reintegrar tras inspección | no se libera devolución automáticamente | M |  |
| CU-10-01 | HU-10-01 | EP-10 WMS control | Supervisor almacén | Contar inventario | ejecutar conteo ciego | diferencia exige aprobación separada | M |  |
| CU-10-02 | HU-10-02 | EP-10 WMS control | Supervisor almacén | Reponer | generar sugerencia de compra | no se emite OC sin aprobación | M |  |
| CU-10-03 | HU-10-03 | EP-10 WMS control | Supervisor almacén | Rastrear lote | consultar genealogía logística | recepciones, transferencias y salidas enlazadas | M |  |
| CU-11-01 | HU-11-01 | EP-11 Integraciones | Admin TI | Integrar ERP | sincronizar OC y facturas | reintentos sin duplicar transacciones | M |  |
| CU-11-02 | HU-11-02 | EP-11 Integraciones | Admin TI | Integrar EAM | vincular OT y unidad instalada | consumo vinculado a SKU y TAG | M |  |
| CU-11-03 | HU-11-03 | EP-11 Integraciones | Admin TI | Integrar laboratorio/OT | recibir datos de lectura | sin comandos a PLC; fuente y calidad registrados | M |  |
| CU-12-01 | HU-12-01 | EP-12 Seguridad y analítica | Auditor | Administrar identidad | aplicar roles y MFA | pruebas de aislamiento pasan | M | sí |
| CU-12-02 | HU-12-02 | EP-12 Seguridad y analítica | Auditor | Auditar eventos | consultar histórico inmutable | exportación autorizada y registrada | M | sí |
| CU-12-03 | HU-12-03 | EP-12 Seguridad y analítica | Auditor | Medir desempeño | visualizar indicadores | métricas separan datos reales y simulados | M | sí |
