# Tesis doctoral de ingeniería de software: ecosistema marketplace B2B para gestión tecnológica de una planta aurífera

**ECO-PC-MASTER-001 | R00 | 11-12-2026 | Anteproyecto doctoral y especificación de producto**

Autor, universidad, director, jurisdicción y organización operadora: pendientes. Base: PC-MASTER-001, PRELIX+CIL, 500 t/d de referencia no validada. Este documento no es software desplegado, tesis defendida ni ingeniería constructiva.

## Índice
1. Resumen y marco doctoral
2. Gobernanza y fuentes
3. Taxonomía y arquitectura de información
4. Experiencia de usuario y marketplace
5. Identidades, perfiles y permisos
6. Casos de uso
7. Épicas, historias y tareas
8. Catálogo de productos y proveedores
9. Balances metalúrgicos y laboratorio
10. WMS y gestión de inventario
11. Arquitectura de software e integración
12. Seguridad, calidad y pruebas
13. Plan de implementación y validación doctoral
14. Referencias y anexos íntegros de gobernanza

## 1. Resumen y marco doctoral
Se propone un ecosistema B2B que vincula conocimiento metalúrgico, ingeniería documental, catálogo comercial, compras e inventario de planta. La contribución investigable es la trazabilidad extremo a extremo desde la etapa y TAG hasta la ficha, oferta, orden, recepción, lote, instalación y evidencia metalúrgica. Pregunta: ¿reduce esta integración los errores de identificación y el tiempo de búsqueda y aprovisionamiento frente al uso de repositorios y sistemas aislados? Hipótesis H1: mejora la exactitud y completitud de trazabilidad; H2: reduce tiempos sin degradar seguridad ni calidad. H0: no hay mejora. Método design science: diagnóstico, diseño, prototipo, evaluación controlada, revisión. Unidad de análisis: tarea documental o transacción de inventario; comparar grupos o diseño cruzado, contrabalancear orden, registrar experiencia, complejidad y errores; calcular tamaño muestral tras piloto, intervalos de confianza y tamaño del efecto. No hay evidencia experimental todavía.

## 2. Gobernanza y fuentes
Se verificó la carpeta Biblioteca / tecnología de planta de oro / tecnología prelix+cil: 19 Markdown, seis PNG y un ZIP. Autoridad: PC_TECNOLOGIA_R00.md para etapas y arquitectura; PC_ACT_R00.md para TAG y origen; PC_BAL_R00.md para balances; PC_LAB_R00.md para laboratorio; PC_PL_R00.md y PC_INF_R00.md para títulos; PC_MASTER_001_R00.md y ebooks como consolidación y explicación. PNG ilustrativos no prevalecen sobre texto. ZIP es distribución, no segunda fuente maestra. Anexos reproducen los cinco registros y documento tecnológico disponibles en el entorno. Los requisitos de software, roles, SKU, flujos comerciales y arquitectura son propuestas nuevas, no afirmaciones de la gobernanza original.

| Entidad | Identidad heredada | Regla |
|---|---|---|
| Tecnología | PC, origen T27/T10/T18 | Mantener correspondencia histórica |
| Etapa | PC-E## | No renumerar |
| Posición de activo | PC-E##-## | No equivale a unidad instalada |
| Ficha requerida | FT-PC-E##-## | Pendiente de OEM |
| Infografía | INF-PC / INF-A-PC | Título o imagen con estado explícito |
| Plano | PL-PC | Registro no equivale a archivo real |
| Balance | BAL-PC | Registro no equivale a resultado |
| Laboratorio | LAB-PC | Método y frecuencia pendientes |
| Producto comercial | PRD-UUID (nuevo) | Familia/modelo independiente del TAG |
| SKU de inventario | SKU-UUID (nuevo) | Unidad logística y UOM base |
| Unidad instalada | EQ-UUID (nuevo) | Serie y ubicación funcional; muchos por TAG |

Workflow documental: borrador → revisión técnica → revisión HSE cuando aplique → aprobación → publicación según visibilidad → sustituido/archivado. Rechazo devuelve con observaciones. Versiones inmutables, hash SHA-256, fuente, licencia, autor, aprobador, fecha, clasificación, relación supersedes y auditoría. Importación staging con deduplicación por código+revisión, informe de conflictos y aprobación humana; no sobrescribir R00. RACI: dueño del dato A, custodio documental R, ingeniería/metallurgia/HSE C, usuarios autorizados I; compras gobierna ofertas, almacén existencias, laboratorio resultados, TI acceso. No duplicar activos compartidos. Revisión de accesos trimestral propuesta. Manuales, CAD y layouts reales: cargar únicamente documentos autorizados con procedencia, revisión, firma/aprobación, escala/unidades y derechos; distinguir conceptual, OEM, aprobado para construcción y as-built. No publicar planos de seguridad ni detalles sensibles.

## 3. Taxonomía y arquitectura de información
Navegación: Tecnología > Etapa > Proceso/subproceso > activos > ficha, manuales IOM, repuestos, ofertas, planos y layouts, infografías, balances, muestreo/LAB. Etiquetas adicionales: fabricante, familia tecnológica, disciplina, estado, revisión, disponibilidad comercial, región, unidad de medida. Manuales: operación, mantenimiento, instalación, repuestos, FAT/SAT, calibración, SDS cuando aplique. Cada documento conserva ACL propia; la búsqueda jamás devuelve fragmentos de documentos no autorizados. Procesos transversales y recirculaciones se representan como relaciones, no como pasos lineales.

| Etapa | Activos | Subproceso y objeto de navegación |
|---|---:|---|
| PC-E01 — Recepción y alimentación | 5 | Recepción, pesaje, alimentación |
| PC-E02 — Trituración y cribado | 6 | Reducción de tamaño y clasificación |
| PC-E03 — Molienda y clasificación | 6 | Molienda, clasificación y recirculación |
| PC-E04 — Prelixiviación PRELIX | 5 | Prelixiviación previa a CIL |
| PC-E05 — Lixiviación y adsorción CIL | 8 | Lixiviación y adsorción simultáneas |
| PC-E06 — Separación y preparación de carbón cargado | 5 | Separación y preparación de carbón |
| PC-E07 — Elución Zadra a presión controlada | 8 | Elución: variante Zadra a presión controlada |
| PC-E08 — Electroobtención | 6 | Recuperación electroquímica |
| PC-E09 — Regeneración y retorno de carbón | 7 | Regeneración y retorno |
| PC-E10 — Acondicionamiento de relaves y recuperación de agua | 8 | Relaves, agua recuperada |
| PC-E11 — Servicios transversales | 10 | Energía, control, laboratorio, mantenimiento y HSE |
| PC-E12 — Acondicionamiento final y despacho (interfaz opcional) | 5 | Interfaz opcional de producto final |

## 4. Experiencia de usuario y marketplace
Inspiración funcional: Mercado Libre (publicaciones, búsqueda, pedidos, seguimiento y vendedores); inspiración gráfica: Yelp (tarjetas visuales, filtros, reseñas y directorio). No copiar logotipos, HTML, imágenes, textos ni identidad distintiva; diseño original, accesible y responsive. Referencias externas no implican integración ni licencia.

**Header:** logo propio OroTech (nombre de trabajo), selector planta/organización, buscador global por TAG/SKU/modelo, selector de categoría, ubicación comercial opcional, cuenta, favoritos, mensajes, cotizaciones y carrito; navegación secundaria por tecnología y servicios. En móvil menú accesible, búsqueda persistente y filtros en panel.

**Home:** hero de búsqueda industrial; tarjetas de 12 etapas con fotografía autorizada y conteos; bloques de equipos, proveedores, servicios de laboratorio, manuales, planos y balances; resultados con filtros laterales, tarjeta con foto, nombre, proveedor, región, homologación, puntuación verificada, precio o solicitar cotización y plazo declarado. Panel privado con alertas de stock y documentos pendientes; no visible al público. Ranking por relevancia, disponibilidad declarada, pertinencia y calidad documental; publicidad identificada y separada.

**Footer:** acerca de, categorías, ayuda, proveedores, políticas de compra, privacidad, accesibilidad, términos, soporte, canales de contacto, estado de servicio y selector idioma. Sin mostrar datos privados ni contactos no autorizados.

**Detalle producto:** especificaciones y unidades, fabricante/modelo, compatibilidad con TAG, galería, ficha OEM, manual autorizado, condiciones, disponibilidad declarada por vendedor, ofertas comparables, preguntas, reseñas de transacción verificada, RFQ, historial privado. Sin precios/modelos ficticios. **Perfil proveedor:** descripción, cobertura, certificaciones verificables, catálogo, tiempos y garantías, opiniones, contacto mediado. **Checkout B2B:** carrito para artículos habilitados, RFQ para ingeniería/configurados, aprobación presupuesto, orden de compra, seguimiento y recepción. No gestionar compra abierta de sustancias reguladas ni venta de oro; cualquier módulo regulado requiere validación jurídica y circuito autorizado. Pagos mediante PSP externo, sin almacenar tarjetas. Disputas, devoluciones y facturación según contrato y jurisdicción.

Rutas: `/`, `/tecnologias/pc`, `/etapas/:id`, `/productos/:id`, `/proveedores/:id`, `/buscar`, `/cuenta`, `/rfq`, `/ordenes`, `/privado/documentos`, `/privado/balances`, `/privado/lab`, `/privado/wms`, `/admin`. Breadcrumb, foco de teclado, estados vacíos/error/carga y contraste WCAG 2.2 AA como meta. Búsqueda pública excluye datos de producción y layouts privados.

## 5. Identidades, perfiles y permisos
| Rol | Visibilidad y acciones | Restricción |
|---|---|---|
| Visitante | Catálogo publicado, categorías, proveedores | Sin documentos privados |
| Comprador registrado | Favoritos, RFQ, pedidos propios, reseñas verificadas | Sin datos de otras empresas |
| Proveedor | Perfil público; gestión privada de ofertas y pedidos propios | No modifica TAG ni homologación propia |
| Ingeniero | Activos, fichas, planos, revisión técnica | No aprueba su propia revisión crítica |
| Metalurgista | Balances, corrientes, reconciliación | No altera resultado LAB aprobado |
| Laboratorista | Muestras y resultados, QA/QC | Validación independiente |
| Compras | RFQ, evaluación, OC | Límites de aprobación |
| Almacén | Recepción, ubicación, picking, conteo | No aprueba su propio ajuste crítico |
| Mantenimiento | Reserva repuestos, órdenes de trabajo, historial | No modifica stock directamente |
| HSE | Revisión de riesgos, documentos y restricciones | Sin control de planta desde marketplace |
| Finanzas | Presupuesto, factura, conciliación | Sin credenciales de pago |
| Custodio documental | Versiones, publicación, clasificación | Sin autoaprobación crítica |
| Auditor | Lectura autorizada y exportación registrada | Sin edición |
| Admin TI | Identidad, configuración y operación | Acceso a contenido por permiso explícito |

RBAC + atributos organización/planta/clasificación/propietario. MFA para privados, segregación de funciones, invitaciones y expiración, acceso temporal auditado; aislamiento entre tenants incluso en búsquedas y exportaciones. Perfil público separado de datos personales y comerciales privados.

## 6–7. Casos de uso, épicas, historias y tareas
Cada historia está vinculada a un caso de uso, prioridad MoSCoW (M imprescindible, S deseable), criterio de aceptación y tres tareas de implementación. Precondición general: rol válido y ámbito autorizado; errores no cambian estado; resultado auditado. Los identificadores son nuevos.

### EP-01 — Gobernanza

| Caso / historia | Como Custodio documental, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-01-01 / HU-01-01: Importar registros PC | importar los cinco registros sin perder códigos | 79 ACT, 139 INF, 266 PL, 60 BAL y 18 LAB se reconcilian; duplicados rechazados | M | TK-01-01-01: modelo/API y reglas; TK-01-01-02: interfaz y permisos; TK-01-01-03: prueba de aceptación, auditoría y error |
| CU-01-02 / HU-01-02: Versionar documento | publicar una revisión aprobada | R00 permanece intacta; revisión no aprobada no es pública | M | TK-01-02-01: modelo/API y reglas; TK-01-02-02: interfaz y permisos; TK-01-02-03: prueba de aceptación, auditoría y error |
| CU-01-03 / HU-01-03: Controlar acceso | clasificar documentos | un usuario ajeno no obtiene contenido ni metadatos restringidos | M | TK-01-03-01: modelo/API y reglas; TK-01-03-02: interfaz y permisos; TK-01-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia importar registros pc, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-02 — Catálogo y búsqueda

| Caso / historia | Como Comprador, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-02-01 / HU-02-01: Explorar etapas | navegar la jerarquía PC | 12 etapas y sus activos visibles según ACL | M | TK-02-01-01: modelo/API y reglas; TK-02-01-02: interfaz y permisos; TK-02-01-03: prueba de aceptación, auditoría y error |
| CU-02-02 / HU-02-02: Buscar y filtrar | encontrar productos por TAG y familia | resultados pertinentes sin fuga privada | M | TK-02-02-01: modelo/API y reglas; TK-02-02-02: interfaz y permisos; TK-02-02-03: prueba de aceptación, auditoría y error |
| CU-02-03 / HU-02-03: Comparar productos | comparar atributos y ofertas | unidades normalizadas y datos faltantes marcados | M | TK-02-03-01: modelo/API y reglas; TK-02-03-02: interfaz y permisos; TK-02-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia explorar etapas, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-03 — Proveedores

| Caso / historia | Como Proveedor, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-03-01 / HU-03-01: Registrar proveedor | solicitar alta verificable | perfil queda pendiente hasta revisión independiente | M | TK-03-01-01: modelo/API y reglas; TK-03-01-02: interfaz y permisos; TK-03-01-03: prueba de aceptación, auditoría y error |
| CU-03-02 / HU-03-02: Publicar oferta | asociar oferta a producto | precio o RFQ, moneda y vigencia obligatorios | M | TK-03-02-01: modelo/API y reglas; TK-03-02-02: interfaz y permisos; TK-03-02-03: prueba de aceptación, auditoría y error |
| CU-03-03 / HU-03-03: Gestionar reputación | responder opiniones verificadas | solo transacción válida genera reseña; moderación auditada | M | TK-03-03-01: modelo/API y reglas; TK-03-03-02: interfaz y permisos; TK-03-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia registrar proveedor, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-04 — Compras

| Caso / historia | Como Compras, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-04-01 / HU-04-01: Solicitar RFQ | comparar cotizaciones | ofertas versionadas y criterios técnicos registrados | M | TK-04-01-01: modelo/API y reglas; TK-04-01-02: interfaz y permisos; TK-04-01-03: prueba de aceptación, auditoría y error |
| CU-04-02 / HU-04-02: Aprobar OC | emitir orden tras aprobación | límite presupuestario y doble control aplicados | M | TK-04-02-01: modelo/API y reglas; TK-04-02-02: interfaz y permisos; TK-04-02-03: prueba de aceptación, auditoría y error |
| CU-04-03 / HU-04-03: Seguir pedido | gestionar entregas y devoluciones | estado y recepciones parciales conciliados | M | TK-04-03-01: modelo/API y reglas; TK-04-03-02: interfaz y permisos; TK-04-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia solicitar rfq, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-05 — Ingeniería

| Caso / historia | Como Ingeniero, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-05-01 / HU-05-01: Vincular fichas | asociar evidencia OEM al TAG | ficha requerida no pasa a certificada sin evidencia | M | TK-05-01-01: modelo/API y reglas; TK-05-01-02: interfaz y permisos; TK-05-01-03: prueba de aceptación, auditoría y error |
| CU-05-02 / HU-05-02: Gestionar planos | cargar plano real y versión | estado conceptual/aprobado/as-built y disciplina visibles | M | TK-05-02-01: modelo/API y reglas; TK-05-02-02: interfaz y permisos; TK-05-02-03: prueba de aceptación, auditoría y error |
| CU-05-03 / HU-05-03: Gestionar manuales | consultar IOM vigente | solo revisión autorizada disponible | M | TK-05-03-01: modelo/API y reglas; TK-05-03-02: interfaz y permisos; TK-05-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia vincular fichas, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-06 — Metalurgia

| Caso / historia | Como Metalurgista, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-06-01 / HU-06-01: Registrar balance | capturar corrientes e inventarios | unidades y período obligatorios; no se suman retornos | M | TK-06-01-01: modelo/API y reglas; TK-06-01-02: interfaz y permisos; TK-06-01-03: prueba de aceptación, auditoría y error |
| CU-06-02 / HU-06-02: Reconciliar balance | evaluar cierre e incertidumbre | diferencia y tolerancia aprobada visibles; no se ocultan residuos | M | TK-06-02-01: modelo/API y reglas; TK-06-02-02: interfaz y permisos; TK-06-02-03: prueba de aceptación, auditoría y error |
| CU-06-03 / HU-06-03: Aprobar balance | congelar versión validada | trazabilidad a muestras y datos fuente | M | TK-06-03-01: modelo/API y reglas; TK-06-03-02: interfaz y permisos; TK-06-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia registrar balance, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-07 — Laboratorio

| Caso / historia | Como Laboratorista, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-07-01 / HU-07-01: Registrar muestra | generar cadena de custodia | ID único y matriz, hora, lote obligatorios | M | TK-07-01-01: modelo/API y reglas; TK-07-01-02: interfaz y permisos; TK-07-01-03: prueba de aceptación, auditoría y error |
| CU-07-02 / HU-07-02: Validar análisis | aplicar QA/QC | resultados fuera de control quedan retenidos | M | TK-07-02-01: modelo/API y reglas; TK-07-02-02: interfaz y permisos; TK-07-02-03: prueba de aceptación, auditoría y error |
| CU-07-03 / HU-07-03: Emitir informe | publicar resultado aprobado | método, incertidumbre y revisión conservados | M | TK-07-03-01: modelo/API y reglas; TK-07-03-02: interfaz y permisos; TK-07-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia registrar muestra, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-08 — WMS entrada

| Caso / historia | Como Almacén, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-08-01 / HU-08-01: Recibir OC | registrar recepción parcial | cantidad, lote, serie y discrepancia validados | M | TK-08-01-01: modelo/API y reglas; TK-08-01-02: interfaz y permisos; TK-08-01-03: prueba de aceptación, auditoría y error |
| CU-08-02 / HU-08-02: Inspeccionar | liberar o poner en cuarentena | stock no liberado no es reservable | M | TK-08-02-01: modelo/API y reglas; TK-08-02-02: interfaz y permisos; TK-08-02-03: prueba de aceptación, auditoría y error |
| CU-08-03 / HU-08-03: Ubicar | confirmar ubicación escaneada | movimiento conserva origen y destino | M | TK-08-03-01: modelo/API y reglas; TK-08-03-02: interfaz y permisos; TK-08-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia recibir oc, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-09 — WMS salida

| Caso / historia | Como Almacén, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-09-01 / HU-09-01: Reservar repuesto | asignar stock a OT | no se reserva más que disponible | M | TK-09-01-01: modelo/API y reglas; TK-09-01-02: interfaz y permisos; TK-09-01-03: prueba de aceptación, auditoría y error |
| CU-09-02 / HU-09-02: Preparar y entregar | confirmar picking y salida | serie/lote coinciden; movimiento idempotente | M | TK-09-02-01: modelo/API y reglas; TK-09-02-02: interfaz y permisos; TK-09-02-03: prueba de aceptación, auditoría y error |
| CU-09-03 / HU-09-03: Devolver | reintegrar tras inspección | no se libera devolución automáticamente | M | TK-09-03-01: modelo/API y reglas; TK-09-03-02: interfaz y permisos; TK-09-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia reservar repuesto, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-10 — WMS control

| Caso / historia | Como Supervisor almacén, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-10-01 / HU-10-01: Contar inventario | ejecutar conteo ciego | diferencia exige aprobación separada | M | TK-10-01-01: modelo/API y reglas; TK-10-01-02: interfaz y permisos; TK-10-01-03: prueba de aceptación, auditoría y error |
| CU-10-02 / HU-10-02: Reponer | generar sugerencia de compra | no se emite OC sin aprobación | M | TK-10-02-01: modelo/API y reglas; TK-10-02-02: interfaz y permisos; TK-10-02-03: prueba de aceptación, auditoría y error |
| CU-10-03 / HU-10-03: Rastrear lote | consultar genealogía logística | recepciones, transferencias y salidas enlazadas | M | TK-10-03-01: modelo/API y reglas; TK-10-03-02: interfaz y permisos; TK-10-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia contar inventario, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-11 — Integraciones

| Caso / historia | Como Admin TI, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-11-01 / HU-11-01: Integrar ERP | sincronizar OC y facturas | reintentos sin duplicar transacciones | M | TK-11-01-01: modelo/API y reglas; TK-11-01-02: interfaz y permisos; TK-11-01-03: prueba de aceptación, auditoría y error |
| CU-11-02 / HU-11-02: Integrar EAM | vincular OT y unidad instalada | consumo vinculado a SKU y TAG | M | TK-11-02-01: modelo/API y reglas; TK-11-02-02: interfaz y permisos; TK-11-02-03: prueba de aceptación, auditoría y error |
| CU-11-03 / HU-11-03: Integrar laboratorio/OT | recibir datos de lectura | sin comandos a PLC; fuente y calidad registrados | M | TK-11-03-01: modelo/API y reglas; TK-11-03-02: interfaz y permisos; TK-11-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia integrar erp, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

### EP-12 — Seguridad y analítica

| Caso / historia | Como Auditor, quiero… | Aceptación | Prioridad | Tareas |
|---|---|---|---|---|
| CU-12-01 / HU-12-01: Administrar identidad | aplicar roles y MFA | pruebas de aislamiento pasan | M | TK-12-01-01: modelo/API y reglas; TK-12-01-02: interfaz y permisos; TK-12-01-03: prueba de aceptación, auditoría y error |
| CU-12-02 / HU-12-02: Auditar eventos | consultar histórico inmutable | exportación autorizada y registrada | M | TK-12-02-01: modelo/API y reglas; TK-12-02-02: interfaz y permisos; TK-12-02-03: prueba de aceptación, auditoría y error |
| CU-12-03 / HU-12-03: Medir desempeño | visualizar indicadores | métricas separan datos reales y simulados | M | TK-12-03-01: modelo/API y reglas; TK-12-03-02: interfaz y permisos; TK-12-03-03: prueba de aceptación, auditoría y error |

Flujo básico: usuario inicia administrar identidad, sistema valida permisos y datos, ejecuta operación, registra evento y muestra resultado. Alternativas: datos incompletos → corrección; conflicto de versión → recarga; acceso denegado → rechazo auditado.

## 8. Catálogo de productos y proveedores
Catálogo semilla: 79 posiciones documentales, no 79 ofertas disponibles ni 79 SKU instalados. Cada fila define una necesidad de producto o servicio. Proveedores son candidatos por familia, no ofertas ni homologaciones; Metso tiene respaldo externo a nivel de familias de procesamiento y goldroom, no de cada modelo. Otros candidatos proceden de la gobernanza general de la carpeta y requieren verificar capacidad. Infraestructura se licita como servicio/proyecto; no se crea un SKU ficticio. Campos de publicación obligatorios: PRD, modelo OEM, fabricante, atributos, UOM, revisión, documentos, compatibilidad, proveedor, moneda, vigencia, plazo, garantía, disponibilidad declarada, evidencia y estado de aprobación.

### PC-E01 — Recepción y alimentación

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E01-01 | Patio ROM | T27-E01-01 | FT-PC-E01-01 | E |
| PC-E01-02 | tolva | T27-E01-02 | FT-PC-E01-02 | J/E |
| PC-E01-03 | alimentador | T27-E01-03 | FT-PC-E01-03 | J/E |
| PC-E01-04 | báscula | T27-E01-04 | FT-PC-E01-04 | J/E |
| PC-E01-05 | Muestreador de alimentación | Nuevo conceptual | FT-PC-E01-05 | J/E |
### PC-E02 — Trituración y cribado

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E02-01 | Trituradora primaria | T27-E02-01 | FT-PC-E02-01 | M/J |
| PC-E02-02 | trituradora secundaria | T27-E02-02 | FT-PC-E02-02 | M/J |
| PC-E02-03 | criba | T27-E02-03 | FT-PC-E02-03 | M/J |
| PC-E02-04 | transportador | T27-E02-04 | FT-PC-E02-04 | M/J |
| PC-E02-05 | detector de metales | T27-E02-05 | FT-PC-E02-05 | M/J |
| PC-E02-06 | Colector de polvo | Nuevo conceptual | FT-PC-E02-06 | M/J |
### PC-E03 — Molienda y clasificación

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E03-01 | Molino | T27-E03-01 | FT-PC-E03-01 | M/J |
| PC-E03-02 | hidrociclones | T27-E03-02 | FT-PC-E03-02 | W/M |
| PC-E03-03 | bomba de pulpa | T27-E03-03 | FT-PC-E03-03 | W/M |
| PC-E03-04 | sumidero | T27-E03-04 | FT-PC-E03-04 | E |
| PC-E03-05 | instrumentación de densidad | T27-E03-05 | FT-PC-E03-05 | I |
| PC-E03-06 | Muestreador de rebose | Nuevo conceptual | FT-PC-E03-06 | E |
### PC-E04 — Prelixiviación PRELIX

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E04-01 | Reactores de acondicionamiento | T27-E04-01 | FT-PC-E04-01 | M/J |
| PC-E04-02 | instrumentación | T27-E04-02 | FT-PC-E04-02 | I |
| PC-E04-03 | contención | T27-E04-03 | FT-PC-E04-03 | E |
| PC-E04-04 | Sistema de monitoreo ambiental | Nuevo conceptual | FT-PC-E04-04 | I |
| PC-E04-05 | muestreador de pulpa | Nuevo conceptual | FT-PC-E04-05 | E |
### PC-E05 — Lixiviación y adsorción CIL

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E05-01 | Reactores CIL | T27-E05-01 | FT-PC-E05-01 | M/J |
| PC-E05-02 | agitadores | T27-E05-02 | FT-PC-E05-02 | M/J |
| PC-E05-03 | cribas interetapa | T27-E05-03 | FT-PC-E05-03 | M/J |
| PC-E05-04 | bombas | T27-E05-04 | FT-PC-E05-04 | W/M |
| PC-E05-05 | instrumentación | T27-E05-05 | FT-PC-E05-05 | I |
| PC-E05-06 | Criba de seguridad de carbón | Nuevo conceptual | FT-PC-E05-06 | M/J |
| PC-E05-07 | sistema de transferencia de carbón | Nuevo conceptual | FT-PC-E05-07 | M/J |
| PC-E05-08 | muestreador de pulpa | Nuevo conceptual | FT-PC-E05-08 | E |
### PC-E06 — Separación y preparación de carbón cargado

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E06-01 | Criba de recuperación | Nuevo conceptual | FT-PC-E06-01 | M/J |
| PC-E06-02 | recipiente de carbón cargado | Nuevo conceptual | FT-PC-E06-02 | M/J |
| PC-E06-03 | sistema de transferencia | Nuevo conceptual | FT-PC-E06-03 | M/J |
| PC-E06-04 | módulo de lavado de carbón segregado | Nuevo conceptual | FT-PC-E06-04 | M/J |
| PC-E06-05 | contención | Nuevo conceptual | FT-PC-E06-05 | E |
### PC-E07 — Elución Zadra a presión controlada

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E07-01 | Módulo de elución | T18-E01-01 | FT-PC-E07-01 | G/E |
| PC-E07-02 | columnas | T18-E01-02 | FT-PC-E07-02 | G/E |
| PC-E07-03 | intercambiador | T18-E01-03 | FT-PC-E07-03 | G/E |
| PC-E07-04 | instrumentación | T18-E01-04 | FT-PC-E07-04 | I |
| PC-E07-05 | Sistema de protección de presión | Nuevo conceptual | FT-PC-E07-05 | E |
| PC-E07-06 | sistema de control independiente | Nuevo conceptual | FT-PC-E07-06 | B/E |
| PC-E07-07 | recipiente de solución | Nuevo conceptual | FT-PC-E07-07 | G/E |
| PC-E07-08 | contención | Nuevo conceptual | FT-PC-E07-08 | E |
### PC-E08 — Electroobtención

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E08-01 | Celdas | T18-E02-01 | FT-PC-E08-01 | G/E |
| PC-E08-02 | rectificador | T18-E02-02 | FT-PC-E08-02 | G/E |
| PC-E08-03 | tanque | T18-E02-03 | FT-PC-E08-03 | G/E |
| PC-E08-04 | ventilación | T18-E02-04 | FT-PC-E08-04 | E |
| PC-E08-05 | filtros | T18-E02-05 | FT-PC-E08-05 | G/E |
| PC-E08-06 | Sistema de recolección de producto | Nuevo conceptual | FT-PC-E08-06 | G/E |
### PC-E09 — Regeneración y retorno de carbón

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E09-01 | Horno de regeneración | T18-E03-01 | FT-PC-E09-01 | G/E |
| PC-E09-02 | enfriador | T18-E03-02 | FT-PC-E09-02 | G/E |
| PC-E09-03 | criba | T18-E03-03 | FT-PC-E09-03 | G/E |
| PC-E09-04 | transportador | T18-E03-04 | FT-PC-E09-04 | G/E |
| PC-E09-05 | Sistema de desaguado | Nuevo conceptual | FT-PC-E09-05 | G/E |
| PC-E09-06 | recipiente de carbón regenerado | Nuevo conceptual | FT-PC-E09-06 | G/E |
| PC-E09-07 | control de emisiones | Nuevo conceptual | FT-PC-E09-07 | G/E |
### PC-E10 — Acondicionamiento de relaves y recuperación de agua

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E10-01 | Espesador | T27-E06-01 | FT-PC-E10-01 | M/J |
| PC-E10-02 | filtro | T27-E06-02 | FT-PC-E10-02 | M/J |
| PC-E10-03 | bombas | T27-E06-03 | FT-PC-E10-03 | W/M |
| PC-E10-04 | tanque de agua recuperada | T27-E06-04 | FT-PC-E10-04 | M/J |
| PC-E10-05 | instalación de relaves | T27-E06-05 | FT-PC-E10-05 | E |
| PC-E10-06 | Módulo de tratamiento de efluentes | Nuevo conceptual | FT-PC-E10-06 | M/J |
| PC-E10-07 | muestreador de descarga | Nuevo conceptual | FT-PC-E10-07 | E |
| PC-E10-08 | monitoreo ambiental | Nuevo conceptual | FT-PC-E10-08 | I |
### PC-E11 — Servicios transversales

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E11-01 | Subestación | T27-E07-01 | FT-PC-E11-01 | E |
| PC-E11-02 | MCC | T27-E07-02 | FT-PC-E11-02 | E |
| PC-E11-03 | PLC/SCADA | T27-E07-03 | FT-PC-E11-03 | B/E |
| PC-E11-04 | laboratorio | T27-E07-04 | FT-PC-E11-04 | L |
| PC-E11-05 | taller | T27-E07-05 | FT-PC-E11-05 | E |
| PC-E11-06 | sistemas de emergencia | T27-E07-06 | FT-PC-E11-06 | E |
| PC-E11-07 | Red de agua industrial | Nuevo conceptual | FT-PC-E11-07 | E |
| PC-E11-08 | ventilación | Nuevo conceptual | FT-PC-E11-08 | E |
| PC-E11-09 | gestión de reactivos segregada | Nuevo conceptual | FT-PC-E11-09 | E |
| PC-E11-10 | sistema de comunicaciones | Nuevo conceptual | FT-PC-E11-10 | E |
### PC-E12 — Acondicionamiento final y despacho (interfaz opcional)

| TAG | Producto/servicio candidato | Origen | Ficha | Proveedor candidato |
|---|---|---|---|---|
| PC-E12-01 | Horno | T18-E04-01 | FT-PC-E12-01 | G/E |
| PC-E12-02 | extracción localizada | T18-E04-02 | FT-PC-E12-02 | E |
| PC-E12-03 | moldes | T18-E04-03 | FT-PC-E12-03 | G/E |
| PC-E12-04 | báscula | T18-E04-04 | FT-PC-E12-04 | G/E |
| PC-E12-05 | bóveda | T18-E04-05 | FT-PC-E12-05 | E |

### Directorio de candidatos
- **M:** Metso — https://www.metso.com/commodities/gold/
- **G:** Metso Goldroom — https://www.metso.com/portfolio/elution-and-goldroom-plant/
- **J:** Jinpeng — https://www.jinpengmining.com/gold.html (heredado, no revalidado)
- **W:** Weir — https://www.global.weir/ (candidato heredado, verificar)
- **B:** Beckhoff — https://www.beckhoff.com/ (candidato heredado, verificar)
- **L:** SGS / ALS — https://www.sgs.com/ ; https://www.alsglobal.com/ (servicios candidatos, verificar)
- **E:** EPC / especialista local por licitación; sin proveedor homologado
- **I:** Especialista de instrumentación; Endress+Hauser https://www.endress.com/ (candidato heredado, verificar)

## 9. Balances metalúrgicos y laboratorio
Catálogo BAL: cinco registros por etapa: masa seca/húmeda; Au/Ag; agua; carbón si aplica; energía/disponibilidad como indicador auxiliar. 48 categorías de balance candidatas y 12 indicadores auxiliares. Ver anexo íntegro. Cada registro tiene frontera, corriente, período, unidad, método, fuente, incertidumbre, estado aplicable/no aplicable, responsable, revisión. Datos medidos, estimados, simulados y reconciliados se almacenan separados. No convertir ausencia de dato en cero. Masa entrada − salida − variación inventario = residual; Au kg/d = t/d × g/t /1000; recuperación global con inventarios coherentes y producto identificado. Ejemplo exclusivamente sintético: 500 t/d × 5 g/t = 2,5 kg Au/d contenido. No confundir con producción. Validaciones: período, UOM, consistencia fases, corrientes duplicadas, cierre y tolerancia definida por metalurgista; no autoaprobar por umbral genérico. Reconciliación ponderada por incertidumbre cuando se disponga de mediciones; preservar valores originales y ajustes. No enviar recomendaciones de operación o consignas químicas al sistema de control.

LAB: 18 registros de origen, muestras con ID independiente, punto, lote, matriz, hora, custodio, método validado, resultado, unidad, límite de cuantificación, incertidumbre, QA/QC, estado. Blancos, duplicados, materiales certificados, resultados retenidos y correcciones versionadas. El LIMS es autoridad de resultados analíticos; el marketplace solo muestra lo permitido. Métodos y frecuencias no se inventan. Vínculo balance–muestra mediante tabla de evidencia y fecha efectiva.

## 10. WMS — Warehouse Management System
El WMS gestiona bienes físicos almacenables (repuestos, consumibles autorizados, herramientas, equipos recepcionados). No confundir posiciones de ingeniería con stock. Inventario de oro, reactivos regulados y material en proceso exige sistemas segregados, autorización y control especializado; no se publican cantidades sensibles en marketplace. EAM gestiona activos instalados; ERP contabilidad y compras; WMS existencias físicas; LIMS muestras. Integración por identificadores estables.

Estructura: organización > planta > almacén > zona > pasillo > rack > nivel > ubicación. Tipos: recepción, cuarentena, disponible, reservado lógico, despacho, devolución, reparación, rechazo. Registrar capacidad, compatibilidad autorizada y restricciones de acceso. SKU: descripción, fabricante/modelo, UOM base y conversiones, criticidad, lote/serie, vencimiento si corresponde, condiciones de conservación, homologación y BOM de repuestos vinculada a TAG. Etiquetas QR/GS1 cuando proceda; identificador interno separado de GTIN/GLN/SSCC reales. Eventos interoperables EPCIS como opción.

Flujos: OC aprobada → aviso de llegada → recepción parcial/total → inspección → cuarentena/liberación → ubicación → reserva por OT → picking → verificación → entrega → consumo o devolución → conciliación ERP/EAM. Transferencias origen/destino con tránsito; conteos ciegos por criticidad, ajuste con doble aprobación; devoluciones con inspección. FIFO para mercancía compatible; FEFO para productos con caducidad y aprobados; selección por serie para equipos únicos. No autorizar almacenaje incompatible automáticamente.

| Control | Regla |
|---|---|
| Existencia física | Suma de movimientos contabilizados por SKU/lote/ubicación |
| Disponible | Existencia liberada menos reservas activas; excluir cuarentena, bloqueos y tránsito |
| Reserva | Transacción atómica; prohibir sobreasignación y negativos |
| Reposición | Punto de pedido = demanda esperada durante plazo + stock seguridad, ambos validados |
| Trazabilidad | Movimiento inmutable, reversión compensatoria, actor, hora, motivo, OC/OT |
| Serie | Un único estado/ubicación efectiva por unidad |
| Recepción | Cantidad no supera tolerancia aprobada de OC; discrepancia a revisión |
| Ajuste | Aprobador distinto del ejecutor; razón y evidencia |

Ejemplo sintético: SKU de repuesto con 20 unidades liberadas, 4 reservadas, 3 en cuarentena aparte: disponible 16, existencia total 23. Dos reservas simultáneas de 10: solo una procede. Indicadores: exactitud inventario, fill rate, stockouts, OTIF, tiempo recepción–ubicación, tiempo picking, rotación, obsolescencia, discrepancia de conteo; definir denominador y período. Dispositivo móvil con escaneo, cola offline limitada a capturas, confirmación de movimientos en servidor y resolución de conflictos; no asumir stock local como definitivo.

## 11. Arquitectura de software e integración
Propuesta inicial: monolito modular con API REST/OpenAPI, PostgreSQL transaccional, almacenamiento de objetos privado, índice de búsqueda con ACL, cola/outbox para integración, frontend web responsive y escaneo móvil. Separar módulos Identidad, Catálogo, Documentos, Proveedores, Compras, WMS, Metalurgia, LAB, Auditoría. Evaluar Odoo Inventory como alternativa de WMS antes de desarrollar desde cero. No se seleccionó proveedor cloud ni versión de framework definitiva.

```mermaid
flowchart LR
 U[Web y móvil] --> API[API y autorización]
 API --> CAT[Catálogo y marketplace]
 API --> DOC[Documentos y activos]
 API --> WMS[WMS]
 API --> MET[Balances y LAB]
 CAT --> DB[(PostgreSQL)]
 DOC --> DB
 WMS --> DB
 MET --> DB
 DOC --> OBJ[(Objetos privados)]
 DB --> OUT[Outbox e integración]
 OUT --> ERP[ERP / EAM / LIMS]
 OT[Historiador OT lectura] --> MET
```

Modelo lógico: Tenant 1:N Plant; Technology 1:N Stage; Stage 1:N AssetPosition; AssetPosition 1:N InstalledAsset; AssetPosition N:M Product; Product 1:N Offer, 1:N SKU; Supplier 1:N Offer; Document 1:N Revision; Revision N:M AssetPosition/Stage; RFQ 1:N Quote; PO 1:N POLine; SKU 1:N Lot; Warehouse 1:N Location; StockMovement enlaza SKU, lote/serie, origen/destino y orden; Reservation enlaza SKU y OT; BalanceDefinition 1:N BalanceRun 1:N StreamMeasurement; LabDefinition 1:N Sample 1:N Result; Evidence enlaza resultados y balance; AuditEvent referencia entidad y revisión. PK UUID, códigos heredados únicos por tenant y tecnología, FK, decimal para cantidades y moneda, UTC más zona de origen. Aislamiento obligatorio por tenant. Índices por TAG, SKU, fecha, estado.

| API propuesta | Operación | Control |
|---|---|---|
| GET /v1/stages/{id}/assets | Consultar posiciones | ACL |
| POST /v1/documents/{id}/revisions | Nueva revisión | hash, autorización |
| POST /v1/rfqs | Solicitar cotización | organización, idempotencia |
| POST /v1/purchase-orders/{id}/approve | Aprobar | segregación |
| POST /v1/wms/receipts | Recepción | OC y lote |
| POST /v1/wms/reservations | Reserva | bloqueo transaccional |
| POST /v1/wms/movements | Movimiento | clave idempotencia, stock |
| POST /v1/balance-runs | Captura | unidades, período |
| POST /v1/lab/samples | Registro | custodia |
| GET /v1/audit/events | Auditoría | alcance autorizado |

Errores 400/422 datos inválidos, 403 permisos, 409 conflicto, 429 límites, 503 indisponibilidad. Contratos versionados, paginación, correlación, reintentos con backoff, DLQ y reconciliación. ERP autoridad OC/contabilidad; WMS autoridad stock; EAM autoridad mantenimiento; LIMS resultados; repositorio autoridad revisiones. OT: pasarela de lectura en DMZ, sin escritura desde web, sin conexiones directas a PLC/SIS; ISA/IEC 62443 e ISA-95 como referencias candidatas. No sustituir sistemas de seguridad industrial.

## 12. Seguridad, calidad y pruebas
NIST CSF 2.0 como marco de gobierno, identificación, protección, detección, respuesta y recuperación. MFA, TLS, cifrado en reposo, secretos gestionados, mínimo privilegio, auditoría, backups y pruebas de restauración. Protección frente a IDOR, inyección, XSS, CSRF, SSRF, cargas maliciosas y fuga por caché/búsqueda; antivirus y previsualización aislada de archivos. Gestión de vulnerabilidades, dependencias, SBOM, CI/CD con revisión, ambientes separados y datos sintéticos. Políticas de retención y privacidad según jurisdicción. Objetivos propuestos: disponibilidad mensual 99,5%, p95 búsqueda <2 s con carga de prueba acordada, RPO 1 h y RTO 4 h sujetos a evaluación; no métricas logradas. WCAG 2.2 AA como objetivo.

| Prueba | Criterio |
|---|---|
| T-01 importación | Conteos y códigos exactos de anexos |
| T-02 permisos | Aislamiento entre dos tenants y búsqueda |
| T-03 revisión | Inmutabilidad de R00 y rechazo de publicación no aprobada |
| T-04 concurrencia | Dos reservas no provocan stock negativo |
| T-05 idempotencia | Reenvío de recepción no duplica saldo |
| T-06 cuarentena | No reservable hasta liberación |
| T-07 balance | Caso sintético y error de unidades detectado |
| T-08 LAB | QA/QC fallido retiene resultado |
| T-09 integración | Reintento y reconciliación ERP/EAM |
| T-10 seguridad OT | No existe ruta de comando desde marketplace |
| T-11 recuperación | Restauración y verificación de integridad |
| T-12 accesibilidad | Teclado, lector de pantalla y contraste |

## 13. Plan de implementación y validación doctoral
Fase 0: diagnóstico y diccionario, aprobación de alcance y responsables. Fase 1: identidad, importación y catálogo/documentos; salida: T-01 a T-03. Fase 2: proveedores/RFQ/OC; salida: aprobación y trazabilidad. Fase 3: WMS y ERP/EAM; salida: T-04 a T-06 y T-09. Fase 4: balances/LAB e integración de lectura; salida: T-07/T-08/T-10. Fase 5: piloto controlado, seguridad, accesibilidad y restauración; salida: T-11/T-12 y evaluación doctoral. No se fija calendario sin equipo, presupuesto y restricciones. Métricas de investigación: porcentaje de vínculos completos, exactitud de inventario, tiempo mediano de búsqueda y compra, tasa de errores, satisfacción SUS y eventos de seguridad. Comparar con línea base, controlar aprendizaje y reportar resultados negativos. Riesgos: baja calidad documental, proveedor no homologado, duplicación de SKU, integraciones frágiles, permisos excesivos, falta de datos reales; mitigación: staging, revisión, claves maestras, contratos, pruebas y piloto. Entregables posteriores: prototipo, repositorio de código, migraciones, pruebas, manuales, evidencias y tesis validada. No están construidos en R00.

## 14. Referencias externas y anexos
Consultadas el 11-12-2026 para completar gobernanza de software; no implican certificación ni alianza.
- Mercado Libre Developers, publicaciones, pedidos y envíos: https://global-selling.mercadolibre.com/devsite/ ; https://global-selling.mercadolibre.com/devsite/en_us/validations-cbt/manage-orders-cbt
- Yelp, filtros y ranking de búsqueda: https://www.yelp-support.com/article/How-does-Yelp-determine-its-search-results?l=en_US ; https://docs.developer.yelp.com/reference/v3_business_search
- Odoo Inventory 19, lotes y series: https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/product_management/product_tracking/lots.html ; estrategias https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/shipping_receiving/removal_strategies.html
- GS1 EPCIS: https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-
- NIST CSF 2.0: https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20
- Metso Gold: https://www.metso.com/commodities/gold/ ; Goldroom: https://www.metso.com/portfolio/elution-and-goldroom-plant/?r=3
Normas heredadas: ISO 9001, 14001, 45001, 55001, ISO/IEC 17025, IEC 61511, IEC 62443, ASME BPVC, ICMI, GISTM e IFC EHS. Evaluar edición y aplicabilidad. WCAG, ISA-95 y OpenAPI son propuestas de diseño; no se ha auditado conformidad.

### Anexos: registros de origen sin modificación
Los siguientes registros se incorporan para que el documento sea autocontenido. Su estado original prevalece; no representan fichas OEM, planos reales ni datos experimentales.

---
## Anexo — PC_TECNOLOGIA_R00.md

# Proyecto doctoral PRELIX + CIL + elución Zadra a presión controlada + electroobtención + regeneración de carbón + servicios + relaves
**PC-MASTER-001 | R00 | 10-12-2026 | Prediseño académico**

Base heredada: catálogo T27, T10 y T18, inventario R01 y fichas R02. Se adopta 500 t/d como referencia del proyecto anterior, no como capacidad validada. PRELIX significa prelixiviación previa al CIL; no se presupone espesador de cabeza. Zadra a presión controlada es la variante de elución, no una operación posterior independiente. La sala de oro se conserva como interfaz opcional. Los servicios y el retorno de carbón son ramales, no etapas en serie. No se establecen consignas, recetas químicas, secuencias de maniobra ni especificaciones de presión o temperatura: requieren ingeniería habilitada y documentación OEM.

## Marco doctoral
Pregunta: ¿qué contribución incremental aporta PRELIX frente a CIL directo en recuperación, costo y desempeño ambiental, considerando la recuperación final y los recirculados? Hipótesis: la ventaja depende de mineralogía, cinética y pérdidas en el circuito completo; debe contrastarse, no asumirse. Diseño: muestreo por dominios, campañas comparables en laboratorio habilitado, replicación, balance reconciliado con incertidumbre, evaluación multicriterio y sensibilidad económica. Variables: ley, mineralogía, liberación, recuperación, consumo específico, agua, energía, pérdidas de carbón y disponibilidad. Reportar intervalos de incertidumbre y resultados negativos. No existen resultados experimentales en este documento.

## Arquitectura funcional
ROM → trituración → molienda → PRELIX → CIL. Desde CIL: carbón cargado → preparación → elución Zadra → eluato → electroobtención → producto; carbón descargado → regeneración → CIL. Pulpa residual → tratamiento de relaves y agua; retorno de agua según calidad y permisos. Servicios a todas las áreas. El destino de soluciones residuales requiere PFD aprobado.

## Gobernanza
PC-E## identifica etapa; PC-E##-## identifica activo; FT- precede el TAG; INF-PC, PL-PC, BAL-PC y LAB-PC identifican registros. Los códigos PC son nuevos y no sustituyen los TAG históricos; conservar correspondencia. Estado inicial: propuesto; después revisar aplicabilidad, fuente, responsable, revisión y aprobación. No duplicar activos compartidos al presupuestar. Cada registro es una posición documental, no una cantidad instalada. Los capítulos electrónicos se entregan en Markdown, no EPUB.

## Índice de capítulos
- [PC-E01 — Recepción y alimentación](ebook_PC-E01.md) — 5 activos
- [PC-E02 — Trituración y cribado](ebook_PC-E02.md) — 6 activos
- [PC-E03 — Molienda y clasificación](ebook_PC-E03.md) — 6 activos
- [PC-E04 — Prelixiviación PRELIX](ebook_PC-E04.md) — 5 activos
- [PC-E05 — Lixiviación y adsorción CIL](ebook_PC-E05.md) — 8 activos
- [PC-E06 — Separación y preparación de carbón cargado](ebook_PC-E06.md) — 5 activos
- [PC-E07 — Elución Zadra a presión controlada](ebook_PC-E07.md) — 8 activos
- [PC-E08 — Electroobtención](ebook_PC-E08.md) — 6 activos
- [PC-E09 — Regeneración y retorno de carbón](ebook_PC-E09.md) — 7 activos
- [PC-E10 — Acondicionamiento de relaves y recuperación de agua](ebook_PC-E10.md) — 8 activos
- [PC-E11 — Servicios transversales](ebook_PC-E11.md) — 10 activos
- [PC-E12 — Acondicionamiento final y despacho (interfaz opcional)](ebook_PC-E12.md) — 5 activos

## Registros maestros
- [INF](PC_INF_R00.md): 139 registros
- [PL](PC_PL_R00.md): 266 registros
- [ACT](PC_ACT_R00.md): 79 registros
- [BAL](PC_BAL_R00.md): 60 registros
- [LAB](PC_LAB_R00.md): 18 registros

## Referencias y normas candidatas
- [Metso, Elution and Goldroom](https://www.metso.com/portfolio/elution-and-goldroom-plant/): integración CIL, elución, electroobtención y regeneración; consultado 10-12-2026.
- [Metso, Gold](https://www.metso.com/commodities/gold/): familias de equipos y procesos.
- [International Cyanide Management Code](https://cyanidecode.org/): gestión responsable de cianuro; programa voluntario.
- [GTMI, GISTM](https://thegtmi.org/gistm-implementation-documents/): gobernanza de relaves.
- [ISO](https://www.iso.org/management-system-standards-list.html): ISO 9001, 14001, 45001, 55001; ISO/IEC 17025 para competencia de laboratorios.
- ASME BPVC, IEC 61511, IEC 62443: evaluar aplicabilidad a presión, seguridad funcional y ciberseguridad. IFC EHS Mining: referencia ambiental. Verificar ediciones, jurisdicción y permisos.
- Marsden y House, The Chemistry of Gold Extraction; Adams, Gold Ore Processing; Wills y Finch, Wills’ Mineral Processing Technology: bibliografía para adquisición.


---
## Anexo — PC_ACT_R00.md

# Listado maestro de activos físicos | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E01-01 | Patio ROM | T27-E01-01 | FT-PC-E01-01 |
| PC-E01-02 | tolva | T27-E01-02 | FT-PC-E01-02 |
| PC-E01-03 | alimentador | T27-E01-03 | FT-PC-E01-03 |
| PC-E01-04 | báscula | T27-E01-04 | FT-PC-E01-04 |
| PC-E01-05 | Muestreador de alimentación | Nuevo conceptual | FT-PC-E01-05 |

## PC-E02 — Trituración y cribado
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E02-01 | Trituradora primaria | T27-E02-01 | FT-PC-E02-01 |
| PC-E02-02 | trituradora secundaria | T27-E02-02 | FT-PC-E02-02 |
| PC-E02-03 | criba | T27-E02-03 | FT-PC-E02-03 |
| PC-E02-04 | transportador | T27-E02-04 | FT-PC-E02-04 |
| PC-E02-05 | detector de metales | T27-E02-05 | FT-PC-E02-05 |
| PC-E02-06 | Colector de polvo | Nuevo conceptual | FT-PC-E02-06 |

## PC-E03 — Molienda y clasificación
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E03-01 | Molino | T27-E03-01 | FT-PC-E03-01 |
| PC-E03-02 | hidrociclones | T27-E03-02 | FT-PC-E03-02 |
| PC-E03-03 | bomba de pulpa | T27-E03-03 | FT-PC-E03-03 |
| PC-E03-04 | sumidero | T27-E03-04 | FT-PC-E03-04 |
| PC-E03-05 | instrumentación de densidad | T27-E03-05 | FT-PC-E03-05 |
| PC-E03-06 | Muestreador de rebose | Nuevo conceptual | FT-PC-E03-06 |

## PC-E04 — Prelixiviación PRELIX
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E04-01 | Reactores de acondicionamiento | T27-E04-01 | FT-PC-E04-01 |
| PC-E04-02 | instrumentación | T27-E04-02 | FT-PC-E04-02 |
| PC-E04-03 | contención | T27-E04-03 | FT-PC-E04-03 |
| PC-E04-04 | Sistema de monitoreo ambiental | Nuevo conceptual | FT-PC-E04-04 |
| PC-E04-05 | muestreador de pulpa | Nuevo conceptual | FT-PC-E04-05 |

## PC-E05 — Lixiviación y adsorción CIL
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E05-01 | Reactores CIL | T27-E05-01 | FT-PC-E05-01 |
| PC-E05-02 | agitadores | T27-E05-02 | FT-PC-E05-02 |
| PC-E05-03 | cribas interetapa | T27-E05-03 | FT-PC-E05-03 |
| PC-E05-04 | bombas | T27-E05-04 | FT-PC-E05-04 |
| PC-E05-05 | instrumentación | T27-E05-05 | FT-PC-E05-05 |
| PC-E05-06 | Criba de seguridad de carbón | Nuevo conceptual | FT-PC-E05-06 |
| PC-E05-07 | sistema de transferencia de carbón | Nuevo conceptual | FT-PC-E05-07 |
| PC-E05-08 | muestreador de pulpa | Nuevo conceptual | FT-PC-E05-08 |

## PC-E06 — Separación y preparación de carbón cargado
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E06-01 | Criba de recuperación | Nuevo conceptual | FT-PC-E06-01 |
| PC-E06-02 | recipiente de carbón cargado | Nuevo conceptual | FT-PC-E06-02 |
| PC-E06-03 | sistema de transferencia | Nuevo conceptual | FT-PC-E06-03 |
| PC-E06-04 | módulo de lavado de carbón segregado | Nuevo conceptual | FT-PC-E06-04 |
| PC-E06-05 | contención | Nuevo conceptual | FT-PC-E06-05 |

## PC-E07 — Elución Zadra a presión controlada
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E07-01 | Módulo de elución | T18-E01-01 | FT-PC-E07-01 |
| PC-E07-02 | columnas | T18-E01-02 | FT-PC-E07-02 |
| PC-E07-03 | intercambiador | T18-E01-03 | FT-PC-E07-03 |
| PC-E07-04 | instrumentación | T18-E01-04 | FT-PC-E07-04 |
| PC-E07-05 | Sistema de protección de presión | Nuevo conceptual | FT-PC-E07-05 |
| PC-E07-06 | sistema de control independiente | Nuevo conceptual | FT-PC-E07-06 |
| PC-E07-07 | recipiente de solución | Nuevo conceptual | FT-PC-E07-07 |
| PC-E07-08 | contención | Nuevo conceptual | FT-PC-E07-08 |

## PC-E08 — Electroobtención
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E08-01 | Celdas | T18-E02-01 | FT-PC-E08-01 |
| PC-E08-02 | rectificador | T18-E02-02 | FT-PC-E08-02 |
| PC-E08-03 | tanque | T18-E02-03 | FT-PC-E08-03 |
| PC-E08-04 | ventilación | T18-E02-04 | FT-PC-E08-04 |
| PC-E08-05 | filtros | T18-E02-05 | FT-PC-E08-05 |
| PC-E08-06 | Sistema de recolección de producto | Nuevo conceptual | FT-PC-E08-06 |

## PC-E09 — Regeneración y retorno de carbón
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E09-01 | Horno de regeneración | T18-E03-01 | FT-PC-E09-01 |
| PC-E09-02 | enfriador | T18-E03-02 | FT-PC-E09-02 |
| PC-E09-03 | criba | T18-E03-03 | FT-PC-E09-03 |
| PC-E09-04 | transportador | T18-E03-04 | FT-PC-E09-04 |
| PC-E09-05 | Sistema de desaguado | Nuevo conceptual | FT-PC-E09-05 |
| PC-E09-06 | recipiente de carbón regenerado | Nuevo conceptual | FT-PC-E09-06 |
| PC-E09-07 | control de emisiones | Nuevo conceptual | FT-PC-E09-07 |

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E10-01 | Espesador | T27-E06-01 | FT-PC-E10-01 |
| PC-E10-02 | filtro | T27-E06-02 | FT-PC-E10-02 |
| PC-E10-03 | bombas | T27-E06-03 | FT-PC-E10-03 |
| PC-E10-04 | tanque de agua recuperada | T27-E06-04 | FT-PC-E10-04 |
| PC-E10-05 | instalación de relaves | T27-E06-05 | FT-PC-E10-05 |
| PC-E10-06 | Módulo de tratamiento de efluentes | Nuevo conceptual | FT-PC-E10-06 |
| PC-E10-07 | muestreador de descarga | Nuevo conceptual | FT-PC-E10-07 |
| PC-E10-08 | monitoreo ambiental | Nuevo conceptual | FT-PC-E10-08 |

## PC-E11 — Servicios transversales
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E11-01 | Subestación | T27-E07-01 | FT-PC-E11-01 |
| PC-E11-02 | MCC | T27-E07-02 | FT-PC-E11-02 |
| PC-E11-03 | PLC/SCADA | T27-E07-03 | FT-PC-E11-03 |
| PC-E11-04 | laboratorio | T27-E07-04 | FT-PC-E11-04 |
| PC-E11-05 | taller | T27-E07-05 | FT-PC-E11-05 |
| PC-E11-06 | sistemas de emergencia | T27-E07-06 | FT-PC-E11-06 |
| PC-E11-07 | Red de agua industrial | Nuevo conceptual | FT-PC-E11-07 |
| PC-E11-08 | ventilación | Nuevo conceptual | FT-PC-E11-08 |
| PC-E11-09 | gestión de reactivos segregada | Nuevo conceptual | FT-PC-E11-09 |
| PC-E11-10 | sistema de comunicaciones | Nuevo conceptual | FT-PC-E11-10 |

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
| TAG | Activo | Origen | Ficha requerida |
|---|---|---|---|
| PC-E12-01 | Horno | T18-E04-01 | FT-PC-E12-01 |
| PC-E12-02 | extracción localizada | T18-E04-02 | FT-PC-E12-02 |
| PC-E12-03 | moldes | T18-E04-03 | FT-PC-E12-03 |
| PC-E12-04 | báscula | T18-E04-04 | FT-PC-E12-04 |
| PC-E12-05 | bóveda | T18-E04-05 | FT-PC-E12-05 |


---
## Anexo — PC_BAL_R00.md

# Listado maestro de balances metalúrgicos | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- BAL-PC-E01-01 — Masa seca y húmeda; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-02 — Inventario y flujo de Au/Ag; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-03 — Agua y recirculaciones; frontera: ROM → Mineral dosificado.
- BAL-PC-E01-04 — Inventario y pérdidas de carbón (si aplica); frontera: ROM → Mineral dosificado.
- BAL-PC-E01-05 — Energía y disponibilidad (indicadores auxiliares); frontera: ROM → Mineral dosificado.

## PC-E02 — Trituración y cribado
- BAL-PC-E02-01 — Masa seca y húmeda; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-02 — Inventario y flujo de Au/Ag; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-03 — Agua y recirculaciones; frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.
- BAL-PC-E02-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral dosificado → Mineral triturado; retorno de sobretamaño.

## PC-E03 — Molienda y clasificación
- BAL-PC-E03-01 — Masa seca y húmeda; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-02 — Inventario y flujo de Au/Ag; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-03 — Agua y recirculaciones; frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-04 — Inventario y pérdidas de carbón (si aplica); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.
- BAL-PC-E03-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Mineral triturado; agua → Pulpa clasificada; retorno interno.

## PC-E04 — Prelixiviación PRELIX
- BAL-PC-E04-01 — Masa seca y húmeda; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-02 — Inventario y flujo de Au/Ag; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-03 — Agua y recirculaciones; frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.
- BAL-PC-E04-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa clasificada → Pulpa acondicionada hacia CIL.

## PC-E05 — Lixiviación y adsorción CIL
- BAL-PC-E05-01 — Masa seca y húmeda; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-02 — Inventario y flujo de Au/Ag; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-03 — Agua y recirculaciones; frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.
- BAL-PC-E05-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa PRELIX; carbón activo → Carbón cargado; pulpa residual.

## PC-E06 — Separación y preparación de carbón cargado
- BAL-PC-E06-01 — Masa seca y húmeda; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-02 — Inventario y flujo de Au/Ag; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-03 — Agua y recirculaciones; frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.
- BAL-PC-E06-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón cargado → Carbón preparado; corrientes de lavado segregadas.

## PC-E07 — Elución Zadra a presión controlada
- BAL-PC-E07-01 — Masa seca y húmeda; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-02 — Inventario y flujo de Au/Ag; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-03 — Agua y recirculaciones; frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.
- BAL-PC-E07-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón preparado; servicios → Eluato aurífero; carbón descargado.

## PC-E08 — Electroobtención
- BAL-PC-E08-01 — Masa seca y húmeda; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-02 — Inventario y flujo de Au/Ag; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-03 — Agua y recirculaciones; frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-04 — Inventario y pérdidas de carbón (si aplica); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.
- BAL-PC-E08-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Eluato aurífero → Producto metálico húmedo; solución residual.

## PC-E09 — Regeneración y retorno de carbón
- BAL-PC-E09-01 — Masa seca y húmeda; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-02 — Inventario y flujo de Au/Ag; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-03 — Agua y recirculaciones; frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-04 — Inventario y pérdidas de carbón (si aplica); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.
- BAL-PC-E09-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Carbón descargado; carbón nuevo si procede → Carbón regenerado; finos y emisiones.

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- BAL-PC-E10-01 — Masa seca y húmeda; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-02 — Inventario y flujo de Au/Ag; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-03 — Agua y recirculaciones; frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-04 — Inventario y pérdidas de carbón (si aplica); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.
- BAL-PC-E10-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Pulpa residual; corrientes compatibles → Relaves acondicionados; agua recuperada.

## PC-E11 — Servicios transversales
- BAL-PC-E11-01 — Masa seca y húmeda; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-02 — Inventario y flujo de Au/Ag; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-03 — Agua y recirculaciones; frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-04 — Inventario y pérdidas de carbón (si aplica); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.
- BAL-PC-E11-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Energía, agua, insumos, personal → Servicios a todas las etapas; datos.

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- BAL-PC-E12-01 — Masa seca y húmeda; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-02 — Inventario y flujo de Au/Ag; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-03 — Agua y recirculaciones; frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-04 — Inventario y pérdidas de carbón (si aplica); frontera: Producto de electroobtención → Producto comercial y residuos.
- BAL-PC-E12-05 — Energía y disponibilidad (indicadores auxiliares); frontera: Producto de electroobtención → Producto comercial y residuos.

## Criterios globales
Masa seca de entrada = masa seca de salida + variación de inventario. Au alimentado = masa seca × ley; recuperación global = Au en producto / Au alimentado × 100, con base temporal coherente y corrección de inventario. No sumar recuperaciones de etapas ni contabilizar retornos como producción. Balance de agua incluye aportes, evaporación, humedad y almacenamiento. Para 500 t/d y ley hipotética de 5 g/t: 2,5 kg Au/d contenido, no producción.


---
## Anexo — PC_LAB_R00.md

# Listado maestro de muestreo y laboratorio | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- LAB-PC-E01-01 — ROM: Au/Ag, humedad, granulometría. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E02 — Trituración y cribado
- LAB-PC-E02-01 — Producto y retorno: granulometría, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E03 — Molienda y clasificación
- LAB-PC-E03-01 — Rebose y descarga: granulometría, densidad, Au. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E04 — Prelixiviación PRELIX
- LAB-PC-E04-01 — Entrada y salida: Au sólido y disuelto. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E04-02 — indicadores químicos en laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E05 — Lixiviación y adsorción CIL
- LAB-PC-E05-01 — Pulpa por reactor, carbón cargado y colas: Au, Ag, actividad de carbón. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E06 — Separación y preparación de carbón cargado
- LAB-PC-E06-01 — Carbón de entrada y salida: Au, humedad, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E06-02 — efluente: caracterización autorizada. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E07 — Elución Zadra a presión controlada
- LAB-PC-E07-01 — Carbón antes/después y eluato: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E07-02 — registros de lote. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E08 — Electroobtención
- LAB-PC-E08-01 — Solución entrada/salida y producto: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E08-02 — impurezas. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E09 — Regeneración y retorno de carbón
- LAB-PC-E09-01 — Carbón descargado, regenerado, nuevo y finos: actividad, Au, tamaño. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- LAB-PC-E10-01 — Colas, agua recuperada y descarga: Au, sólidos, especies reguladas según permiso. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E11 — Servicios transversales
- LAB-PC-E11-01 — Agua de servicio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E11-02 — controles ambientales y blancos de laboratorio. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- LAB-PC-E12-01 — Producto y residuos: Au/Ag. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.
- LAB-PC-E12-02 — humedad y masa. Método y frecuencia: definir mediante estudio de representatividad y laboratorio competente; registrar lote, hora, matriz y cadena de custodia.

## QA/QC transversal
Plan de muestreo basado en heterogeneidad, pruebas de precisión, duplicados, blancos y materiales certificados; laboratorio competente ISO/IEC 17025 para el alcance correspondiente. Registrar método, límite de cuantificación, incertidumbre, custodia y acciones frente a desviaciones. Análisis de Au por método validado para matriz; especies reguladas por laboratorio autorizado. No definir protocolos de manipulación química sin evaluación de riesgos.


---
## Anexo — PC_PL_R00.md

# Listado maestro de planos de ingeniería | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- PL-PC-E01-BFD — Diagrama de bloques: Recepción y alimentación
- PL-PC-E01-PFD — Flujo y corrientes: Recepción y alimentación
- PL-PC-E01-LAY — Arreglo general: Recepción y alimentación
- PL-PC-E01-PID — Tuberías e instrumentación, si aplica: Recepción y alimentación
- PL-PC-E01-MEC — Montaje mecánico: Recepción y alimentación
- PL-PC-E01-CIV — Implantación civil: Recepción y alimentación
- PL-PC-E01-ELE — Distribución eléctrica: Recepción y alimentación
- PL-PC-E01-ICA — Arquitectura de control: Recepción y alimentación
- PL-PC-E01-HSE — Seguridad y evacuación: Recepción y alimentación
- PL-PC-E01-01-GA — Patio ROM: arreglo general
- PL-PC-E01-01-INT — Patio ROM: interfaces y envolvente
- PL-PC-E01-02-GA — tolva: arreglo general
- PL-PC-E01-02-INT — tolva: interfaces y envolvente
- PL-PC-E01-03-GA — alimentador: arreglo general
- PL-PC-E01-03-INT — alimentador: interfaces y envolvente
- PL-PC-E01-04-GA — báscula: arreglo general
- PL-PC-E01-04-INT — báscula: interfaces y envolvente
- PL-PC-E01-05-GA — Muestreador de alimentación: arreglo general
- PL-PC-E01-05-INT — Muestreador de alimentación: interfaces y envolvente

## PC-E02 — Trituración y cribado
- PL-PC-E02-BFD — Diagrama de bloques: Trituración y cribado
- PL-PC-E02-PFD — Flujo y corrientes: Trituración y cribado
- PL-PC-E02-LAY — Arreglo general: Trituración y cribado
- PL-PC-E02-PID — Tuberías e instrumentación, si aplica: Trituración y cribado
- PL-PC-E02-MEC — Montaje mecánico: Trituración y cribado
- PL-PC-E02-CIV — Implantación civil: Trituración y cribado
- PL-PC-E02-ELE — Distribución eléctrica: Trituración y cribado
- PL-PC-E02-ICA — Arquitectura de control: Trituración y cribado
- PL-PC-E02-HSE — Seguridad y evacuación: Trituración y cribado
- PL-PC-E02-01-GA — Trituradora primaria: arreglo general
- PL-PC-E02-01-INT — Trituradora primaria: interfaces y envolvente
- PL-PC-E02-02-GA — trituradora secundaria: arreglo general
- PL-PC-E02-02-INT — trituradora secundaria: interfaces y envolvente
- PL-PC-E02-03-GA — criba: arreglo general
- PL-PC-E02-03-INT — criba: interfaces y envolvente
- PL-PC-E02-04-GA — transportador: arreglo general
- PL-PC-E02-04-INT — transportador: interfaces y envolvente
- PL-PC-E02-05-GA — detector de metales: arreglo general
- PL-PC-E02-05-INT — detector de metales: interfaces y envolvente
- PL-PC-E02-06-GA — Colector de polvo: arreglo general
- PL-PC-E02-06-INT — Colector de polvo: interfaces y envolvente

## PC-E03 — Molienda y clasificación
- PL-PC-E03-BFD — Diagrama de bloques: Molienda y clasificación
- PL-PC-E03-PFD — Flujo y corrientes: Molienda y clasificación
- PL-PC-E03-LAY — Arreglo general: Molienda y clasificación
- PL-PC-E03-PID — Tuberías e instrumentación, si aplica: Molienda y clasificación
- PL-PC-E03-MEC — Montaje mecánico: Molienda y clasificación
- PL-PC-E03-CIV — Implantación civil: Molienda y clasificación
- PL-PC-E03-ELE — Distribución eléctrica: Molienda y clasificación
- PL-PC-E03-ICA — Arquitectura de control: Molienda y clasificación
- PL-PC-E03-HSE — Seguridad y evacuación: Molienda y clasificación
- PL-PC-E03-01-GA — Molino: arreglo general
- PL-PC-E03-01-INT — Molino: interfaces y envolvente
- PL-PC-E03-02-GA — hidrociclones: arreglo general
- PL-PC-E03-02-INT — hidrociclones: interfaces y envolvente
- PL-PC-E03-03-GA — bomba de pulpa: arreglo general
- PL-PC-E03-03-INT — bomba de pulpa: interfaces y envolvente
- PL-PC-E03-04-GA — sumidero: arreglo general
- PL-PC-E03-04-INT — sumidero: interfaces y envolvente
- PL-PC-E03-05-GA — instrumentación de densidad: arreglo general
- PL-PC-E03-05-INT — instrumentación de densidad: interfaces y envolvente
- PL-PC-E03-06-GA — Muestreador de rebose: arreglo general
- PL-PC-E03-06-INT — Muestreador de rebose: interfaces y envolvente

## PC-E04 — Prelixiviación PRELIX
- PL-PC-E04-BFD — Diagrama de bloques: Prelixiviación PRELIX
- PL-PC-E04-PFD — Flujo y corrientes: Prelixiviación PRELIX
- PL-PC-E04-LAY — Arreglo general: Prelixiviación PRELIX
- PL-PC-E04-PID — Tuberías e instrumentación, si aplica: Prelixiviación PRELIX
- PL-PC-E04-MEC — Montaje mecánico: Prelixiviación PRELIX
- PL-PC-E04-CIV — Implantación civil: Prelixiviación PRELIX
- PL-PC-E04-ELE — Distribución eléctrica: Prelixiviación PRELIX
- PL-PC-E04-ICA — Arquitectura de control: Prelixiviación PRELIX
- PL-PC-E04-HSE — Seguridad y evacuación: Prelixiviación PRELIX
- PL-PC-E04-01-GA — Reactores de acondicionamiento: arreglo general
- PL-PC-E04-01-INT — Reactores de acondicionamiento: interfaces y envolvente
- PL-PC-E04-02-GA — instrumentación: arreglo general
- PL-PC-E04-02-INT — instrumentación: interfaces y envolvente
- PL-PC-E04-03-GA — contención: arreglo general
- PL-PC-E04-03-INT — contención: interfaces y envolvente
- PL-PC-E04-04-GA — Sistema de monitoreo ambiental: arreglo general
- PL-PC-E04-04-INT — Sistema de monitoreo ambiental: interfaces y envolvente
- PL-PC-E04-05-GA — muestreador de pulpa: arreglo general
- PL-PC-E04-05-INT — muestreador de pulpa: interfaces y envolvente

## PC-E05 — Lixiviación y adsorción CIL
- PL-PC-E05-BFD — Diagrama de bloques: Lixiviación y adsorción CIL
- PL-PC-E05-PFD — Flujo y corrientes: Lixiviación y adsorción CIL
- PL-PC-E05-LAY — Arreglo general: Lixiviación y adsorción CIL
- PL-PC-E05-PID — Tuberías e instrumentación, si aplica: Lixiviación y adsorción CIL
- PL-PC-E05-MEC — Montaje mecánico: Lixiviación y adsorción CIL
- PL-PC-E05-CIV — Implantación civil: Lixiviación y adsorción CIL
- PL-PC-E05-ELE — Distribución eléctrica: Lixiviación y adsorción CIL
- PL-PC-E05-ICA — Arquitectura de control: Lixiviación y adsorción CIL
- PL-PC-E05-HSE — Seguridad y evacuación: Lixiviación y adsorción CIL
- PL-PC-E05-01-GA — Reactores CIL: arreglo general
- PL-PC-E05-01-INT — Reactores CIL: interfaces y envolvente
- PL-PC-E05-02-GA — agitadores: arreglo general
- PL-PC-E05-02-INT — agitadores: interfaces y envolvente
- PL-PC-E05-03-GA — cribas interetapa: arreglo general
- PL-PC-E05-03-INT — cribas interetapa: interfaces y envolvente
- PL-PC-E05-04-GA — bombas: arreglo general
- PL-PC-E05-04-INT — bombas: interfaces y envolvente
- PL-PC-E05-05-GA — instrumentación: arreglo general
- PL-PC-E05-05-INT — instrumentación: interfaces y envolvente
- PL-PC-E05-06-GA — Criba de seguridad de carbón: arreglo general
- PL-PC-E05-06-INT — Criba de seguridad de carbón: interfaces y envolvente
- PL-PC-E05-07-GA — sistema de transferencia de carbón: arreglo general
- PL-PC-E05-07-INT — sistema de transferencia de carbón: interfaces y envolvente
- PL-PC-E05-08-GA — muestreador de pulpa: arreglo general
- PL-PC-E05-08-INT — muestreador de pulpa: interfaces y envolvente

## PC-E06 — Separación y preparación de carbón cargado
- PL-PC-E06-BFD — Diagrama de bloques: Separación y preparación de carbón cargado
- PL-PC-E06-PFD — Flujo y corrientes: Separación y preparación de carbón cargado
- PL-PC-E06-LAY — Arreglo general: Separación y preparación de carbón cargado
- PL-PC-E06-PID — Tuberías e instrumentación, si aplica: Separación y preparación de carbón cargado
- PL-PC-E06-MEC — Montaje mecánico: Separación y preparación de carbón cargado
- PL-PC-E06-CIV — Implantación civil: Separación y preparación de carbón cargado
- PL-PC-E06-ELE — Distribución eléctrica: Separación y preparación de carbón cargado
- PL-PC-E06-ICA — Arquitectura de control: Separación y preparación de carbón cargado
- PL-PC-E06-HSE — Seguridad y evacuación: Separación y preparación de carbón cargado
- PL-PC-E06-01-GA — Criba de recuperación: arreglo general
- PL-PC-E06-01-INT — Criba de recuperación: interfaces y envolvente
- PL-PC-E06-02-GA — recipiente de carbón cargado: arreglo general
- PL-PC-E06-02-INT — recipiente de carbón cargado: interfaces y envolvente
- PL-PC-E06-03-GA — sistema de transferencia: arreglo general
- PL-PC-E06-03-INT — sistema de transferencia: interfaces y envolvente
- PL-PC-E06-04-GA — módulo de lavado de carbón segregado: arreglo general
- PL-PC-E06-04-INT — módulo de lavado de carbón segregado: interfaces y envolvente
- PL-PC-E06-05-GA — contención: arreglo general
- PL-PC-E06-05-INT — contención: interfaces y envolvente

## PC-E07 — Elución Zadra a presión controlada
- PL-PC-E07-BFD — Diagrama de bloques: Elución Zadra a presión controlada
- PL-PC-E07-PFD — Flujo y corrientes: Elución Zadra a presión controlada
- PL-PC-E07-LAY — Arreglo general: Elución Zadra a presión controlada
- PL-PC-E07-PID — Tuberías e instrumentación, si aplica: Elución Zadra a presión controlada
- PL-PC-E07-MEC — Montaje mecánico: Elución Zadra a presión controlada
- PL-PC-E07-CIV — Implantación civil: Elución Zadra a presión controlada
- PL-PC-E07-ELE — Distribución eléctrica: Elución Zadra a presión controlada
- PL-PC-E07-ICA — Arquitectura de control: Elución Zadra a presión controlada
- PL-PC-E07-HSE — Seguridad y evacuación: Elución Zadra a presión controlada
- PL-PC-E07-01-GA — Módulo de elución: arreglo general
- PL-PC-E07-01-INT — Módulo de elución: interfaces y envolvente
- PL-PC-E07-02-GA — columnas: arreglo general
- PL-PC-E07-02-INT — columnas: interfaces y envolvente
- PL-PC-E07-03-GA — intercambiador: arreglo general
- PL-PC-E07-03-INT — intercambiador: interfaces y envolvente
- PL-PC-E07-04-GA — instrumentación: arreglo general
- PL-PC-E07-04-INT — instrumentación: interfaces y envolvente
- PL-PC-E07-05-GA — Sistema de protección de presión: arreglo general
- PL-PC-E07-05-INT — Sistema de protección de presión: interfaces y envolvente
- PL-PC-E07-06-GA — sistema de control independiente: arreglo general
- PL-PC-E07-06-INT — sistema de control independiente: interfaces y envolvente
- PL-PC-E07-07-GA — recipiente de solución: arreglo general
- PL-PC-E07-07-INT — recipiente de solución: interfaces y envolvente
- PL-PC-E07-08-GA — contención: arreglo general
- PL-PC-E07-08-INT — contención: interfaces y envolvente

## PC-E08 — Electroobtención
- PL-PC-E08-BFD — Diagrama de bloques: Electroobtención
- PL-PC-E08-PFD — Flujo y corrientes: Electroobtención
- PL-PC-E08-LAY — Arreglo general: Electroobtención
- PL-PC-E08-PID — Tuberías e instrumentación, si aplica: Electroobtención
- PL-PC-E08-MEC — Montaje mecánico: Electroobtención
- PL-PC-E08-CIV — Implantación civil: Electroobtención
- PL-PC-E08-ELE — Distribución eléctrica: Electroobtención
- PL-PC-E08-ICA — Arquitectura de control: Electroobtención
- PL-PC-E08-HSE — Seguridad y evacuación: Electroobtención
- PL-PC-E08-01-GA — Celdas: arreglo general
- PL-PC-E08-01-INT — Celdas: interfaces y envolvente
- PL-PC-E08-02-GA — rectificador: arreglo general
- PL-PC-E08-02-INT — rectificador: interfaces y envolvente
- PL-PC-E08-03-GA — tanque: arreglo general
- PL-PC-E08-03-INT — tanque: interfaces y envolvente
- PL-PC-E08-04-GA — ventilación: arreglo general
- PL-PC-E08-04-INT — ventilación: interfaces y envolvente
- PL-PC-E08-05-GA — filtros: arreglo general
- PL-PC-E08-05-INT — filtros: interfaces y envolvente
- PL-PC-E08-06-GA — Sistema de recolección de producto: arreglo general
- PL-PC-E08-06-INT — Sistema de recolección de producto: interfaces y envolvente

## PC-E09 — Regeneración y retorno de carbón
- PL-PC-E09-BFD — Diagrama de bloques: Regeneración y retorno de carbón
- PL-PC-E09-PFD — Flujo y corrientes: Regeneración y retorno de carbón
- PL-PC-E09-LAY — Arreglo general: Regeneración y retorno de carbón
- PL-PC-E09-PID — Tuberías e instrumentación, si aplica: Regeneración y retorno de carbón
- PL-PC-E09-MEC — Montaje mecánico: Regeneración y retorno de carbón
- PL-PC-E09-CIV — Implantación civil: Regeneración y retorno de carbón
- PL-PC-E09-ELE — Distribución eléctrica: Regeneración y retorno de carbón
- PL-PC-E09-ICA — Arquitectura de control: Regeneración y retorno de carbón
- PL-PC-E09-HSE — Seguridad y evacuación: Regeneración y retorno de carbón
- PL-PC-E09-01-GA — Horno de regeneración: arreglo general
- PL-PC-E09-01-INT — Horno de regeneración: interfaces y envolvente
- PL-PC-E09-02-GA — enfriador: arreglo general
- PL-PC-E09-02-INT — enfriador: interfaces y envolvente
- PL-PC-E09-03-GA — criba: arreglo general
- PL-PC-E09-03-INT — criba: interfaces y envolvente
- PL-PC-E09-04-GA — transportador: arreglo general
- PL-PC-E09-04-INT — transportador: interfaces y envolvente
- PL-PC-E09-05-GA — Sistema de desaguado: arreglo general
- PL-PC-E09-05-INT — Sistema de desaguado: interfaces y envolvente
- PL-PC-E09-06-GA — recipiente de carbón regenerado: arreglo general
- PL-PC-E09-06-INT — recipiente de carbón regenerado: interfaces y envolvente
- PL-PC-E09-07-GA — control de emisiones: arreglo general
- PL-PC-E09-07-INT — control de emisiones: interfaces y envolvente

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-BFD — Diagrama de bloques: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PFD — Flujo y corrientes: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-LAY — Arreglo general: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-PID — Tuberías e instrumentación, si aplica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-MEC — Montaje mecánico: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-CIV — Implantación civil: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ELE — Distribución eléctrica: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-ICA — Arquitectura de control: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-HSE — Seguridad y evacuación: Acondicionamiento de relaves y recuperación de agua
- PL-PC-E10-01-GA — Espesador: arreglo general
- PL-PC-E10-01-INT — Espesador: interfaces y envolvente
- PL-PC-E10-02-GA — filtro: arreglo general
- PL-PC-E10-02-INT — filtro: interfaces y envolvente
- PL-PC-E10-03-GA — bombas: arreglo general
- PL-PC-E10-03-INT — bombas: interfaces y envolvente
- PL-PC-E10-04-GA — tanque de agua recuperada: arreglo general
- PL-PC-E10-04-INT — tanque de agua recuperada: interfaces y envolvente
- PL-PC-E10-05-GA — instalación de relaves: arreglo general
- PL-PC-E10-05-INT — instalación de relaves: interfaces y envolvente
- PL-PC-E10-06-GA — Módulo de tratamiento de efluentes: arreglo general
- PL-PC-E10-06-INT — Módulo de tratamiento de efluentes: interfaces y envolvente
- PL-PC-E10-07-GA — muestreador de descarga: arreglo general
- PL-PC-E10-07-INT — muestreador de descarga: interfaces y envolvente
- PL-PC-E10-08-GA — monitoreo ambiental: arreglo general
- PL-PC-E10-08-INT — monitoreo ambiental: interfaces y envolvente

## PC-E11 — Servicios transversales
- PL-PC-E11-BFD — Diagrama de bloques: Servicios transversales
- PL-PC-E11-PFD — Flujo y corrientes: Servicios transversales
- PL-PC-E11-LAY — Arreglo general: Servicios transversales
- PL-PC-E11-PID — Tuberías e instrumentación, si aplica: Servicios transversales
- PL-PC-E11-MEC — Montaje mecánico: Servicios transversales
- PL-PC-E11-CIV — Implantación civil: Servicios transversales
- PL-PC-E11-ELE — Distribución eléctrica: Servicios transversales
- PL-PC-E11-ICA — Arquitectura de control: Servicios transversales
- PL-PC-E11-HSE — Seguridad y evacuación: Servicios transversales
- PL-PC-E11-01-GA — Subestación: arreglo general
- PL-PC-E11-01-INT — Subestación: interfaces y envolvente
- PL-PC-E11-02-GA — MCC: arreglo general
- PL-PC-E11-02-INT — MCC: interfaces y envolvente
- PL-PC-E11-03-GA — PLC/SCADA: arreglo general
- PL-PC-E11-03-INT — PLC/SCADA: interfaces y envolvente
- PL-PC-E11-04-GA — laboratorio: arreglo general
- PL-PC-E11-04-INT — laboratorio: interfaces y envolvente
- PL-PC-E11-05-GA — taller: arreglo general
- PL-PC-E11-05-INT — taller: interfaces y envolvente
- PL-PC-E11-06-GA — sistemas de emergencia: arreglo general
- PL-PC-E11-06-INT — sistemas de emergencia: interfaces y envolvente
- PL-PC-E11-07-GA — Red de agua industrial: arreglo general
- PL-PC-E11-07-INT — Red de agua industrial: interfaces y envolvente
- PL-PC-E11-08-GA — ventilación: arreglo general
- PL-PC-E11-08-INT — ventilación: interfaces y envolvente
- PL-PC-E11-09-GA — gestión de reactivos segregada: arreglo general
- PL-PC-E11-09-INT — gestión de reactivos segregada: interfaces y envolvente
- PL-PC-E11-10-GA — sistema de comunicaciones: arreglo general
- PL-PC-E11-10-INT — sistema de comunicaciones: interfaces y envolvente

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-BFD — Diagrama de bloques: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PFD — Flujo y corrientes: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-LAY — Arreglo general: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-PID — Tuberías e instrumentación, si aplica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-MEC — Montaje mecánico: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-CIV — Implantación civil: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ELE — Distribución eléctrica: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-ICA — Arquitectura de control: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-HSE — Seguridad y evacuación: Acondicionamiento final y despacho (interfaz opcional)
- PL-PC-E12-01-GA — Horno: arreglo general
- PL-PC-E12-01-INT — Horno: interfaces y envolvente
- PL-PC-E12-02-GA — extracción localizada: arreglo general
- PL-PC-E12-02-INT — extracción localizada: interfaces y envolvente
- PL-PC-E12-03-GA — moldes: arreglo general
- PL-PC-E12-03-INT — moldes: interfaces y envolvente
- PL-PC-E12-04-GA — báscula: arreglo general
- PL-PC-E12-04-INT — báscula: interfaces y envolvente
- PL-PC-E12-05-GA — bóveda: arreglo general
- PL-PC-E12-05-INT — bóveda: interfaces y envolvente


---
## Anexo — PC_INF_R00.md

# Listado maestro de infografías (solo títulos) | PC | R00

Registro propuesto; revisar aplicabilidad. No constituye ingeniería aprobada.

## PC-E01 — Recepción y alimentación
- INF-PC-E01-01 — Layout funcional de Recepción y alimentación
- INF-PC-E01-02 — Diagrama de interfaces de Recepción y alimentación
- INF-PC-E01-03 — Inventario de activos de Recepción y alimentación
- INF-PC-E01-04 — Control y seguridad de Recepción y alimentación
- INF-PC-E01-05 — Balance y puntos de muestreo de Recepción y alimentación
- INF-A-PC-E01-01 — Infografía técnica de Patio ROM
- INF-A-PC-E01-02 — Infografía técnica de tolva
- INF-A-PC-E01-03 — Infografía técnica de alimentador
- INF-A-PC-E01-04 — Infografía técnica de báscula
- INF-A-PC-E01-05 — Infografía técnica de Muestreador de alimentación

## PC-E02 — Trituración y cribado
- INF-PC-E02-01 — Layout funcional de Trituración y cribado
- INF-PC-E02-02 — Diagrama de interfaces de Trituración y cribado
- INF-PC-E02-03 — Inventario de activos de Trituración y cribado
- INF-PC-E02-04 — Control y seguridad de Trituración y cribado
- INF-PC-E02-05 — Balance y puntos de muestreo de Trituración y cribado
- INF-A-PC-E02-01 — Infografía técnica de Trituradora primaria
- INF-A-PC-E02-02 — Infografía técnica de trituradora secundaria
- INF-A-PC-E02-03 — Infografía técnica de criba
- INF-A-PC-E02-04 — Infografía técnica de transportador
- INF-A-PC-E02-05 — Infografía técnica de detector de metales
- INF-A-PC-E02-06 — Infografía técnica de Colector de polvo

## PC-E03 — Molienda y clasificación
- INF-PC-E03-01 — Layout funcional de Molienda y clasificación
- INF-PC-E03-02 — Diagrama de interfaces de Molienda y clasificación
- INF-PC-E03-03 — Inventario de activos de Molienda y clasificación
- INF-PC-E03-04 — Control y seguridad de Molienda y clasificación
- INF-PC-E03-05 — Balance y puntos de muestreo de Molienda y clasificación
- INF-A-PC-E03-01 — Infografía técnica de Molino
- INF-A-PC-E03-02 — Infografía técnica de hidrociclones
- INF-A-PC-E03-03 — Infografía técnica de bomba de pulpa
- INF-A-PC-E03-04 — Infografía técnica de sumidero
- INF-A-PC-E03-05 — Infografía técnica de instrumentación de densidad
- INF-A-PC-E03-06 — Infografía técnica de Muestreador de rebose

## PC-E04 — Prelixiviación PRELIX
- INF-PC-E04-01 — Layout funcional de Prelixiviación PRELIX
- INF-PC-E04-02 — Diagrama de interfaces de Prelixiviación PRELIX
- INF-PC-E04-03 — Inventario de activos de Prelixiviación PRELIX
- INF-PC-E04-04 — Control y seguridad de Prelixiviación PRELIX
- INF-PC-E04-05 — Balance y puntos de muestreo de Prelixiviación PRELIX
- INF-A-PC-E04-01 — Infografía técnica de Reactores de acondicionamiento
- INF-A-PC-E04-02 — Infografía técnica de instrumentación
- INF-A-PC-E04-03 — Infografía técnica de contención
- INF-A-PC-E04-04 — Infografía técnica de Sistema de monitoreo ambiental
- INF-A-PC-E04-05 — Infografía técnica de muestreador de pulpa

## PC-E05 — Lixiviación y adsorción CIL
- INF-PC-E05-01 — Layout funcional de Lixiviación y adsorción CIL
- INF-PC-E05-02 — Diagrama de interfaces de Lixiviación y adsorción CIL
- INF-PC-E05-03 — Inventario de activos de Lixiviación y adsorción CIL
- INF-PC-E05-04 — Control y seguridad de Lixiviación y adsorción CIL
- INF-PC-E05-05 — Balance y puntos de muestreo de Lixiviación y adsorción CIL
- INF-A-PC-E05-01 — Infografía técnica de Reactores CIL
- INF-A-PC-E05-02 — Infografía técnica de agitadores
- INF-A-PC-E05-03 — Infografía técnica de cribas interetapa
- INF-A-PC-E05-04 — Infografía técnica de bombas
- INF-A-PC-E05-05 — Infografía técnica de instrumentación
- INF-A-PC-E05-06 — Infografía técnica de Criba de seguridad de carbón
- INF-A-PC-E05-07 — Infografía técnica de sistema de transferencia de carbón
- INF-A-PC-E05-08 — Infografía técnica de muestreador de pulpa

## PC-E06 — Separación y preparación de carbón cargado
- INF-PC-E06-01 — Layout funcional de Separación y preparación de carbón cargado
- INF-PC-E06-02 — Diagrama de interfaces de Separación y preparación de carbón cargado
- INF-PC-E06-03 — Inventario de activos de Separación y preparación de carbón cargado
- INF-PC-E06-04 — Control y seguridad de Separación y preparación de carbón cargado
- INF-PC-E06-05 — Balance y puntos de muestreo de Separación y preparación de carbón cargado
- INF-A-PC-E06-01 — Infografía técnica de Criba de recuperación
- INF-A-PC-E06-02 — Infografía técnica de recipiente de carbón cargado
- INF-A-PC-E06-03 — Infografía técnica de sistema de transferencia
- INF-A-PC-E06-04 — Infografía técnica de módulo de lavado de carbón segregado
- INF-A-PC-E06-05 — Infografía técnica de contención

## PC-E07 — Elución Zadra a presión controlada
- INF-PC-E07-01 — Layout funcional de Elución Zadra a presión controlada
- INF-PC-E07-02 — Diagrama de interfaces de Elución Zadra a presión controlada
- INF-PC-E07-03 — Inventario de activos de Elución Zadra a presión controlada
- INF-PC-E07-04 — Control y seguridad de Elución Zadra a presión controlada
- INF-PC-E07-05 — Balance y puntos de muestreo de Elución Zadra a presión controlada
- INF-A-PC-E07-01 — Infografía técnica de Módulo de elución
- INF-A-PC-E07-02 — Infografía técnica de columnas
- INF-A-PC-E07-03 — Infografía técnica de intercambiador
- INF-A-PC-E07-04 — Infografía técnica de instrumentación
- INF-A-PC-E07-05 — Infografía técnica de Sistema de protección de presión
- INF-A-PC-E07-06 — Infografía técnica de sistema de control independiente
- INF-A-PC-E07-07 — Infografía técnica de recipiente de solución
- INF-A-PC-E07-08 — Infografía técnica de contención

## PC-E08 — Electroobtención
- INF-PC-E08-01 — Layout funcional de Electroobtención
- INF-PC-E08-02 — Diagrama de interfaces de Electroobtención
- INF-PC-E08-03 — Inventario de activos de Electroobtención
- INF-PC-E08-04 — Control y seguridad de Electroobtención
- INF-PC-E08-05 — Balance y puntos de muestreo de Electroobtención
- INF-A-PC-E08-01 — Infografía técnica de Celdas
- INF-A-PC-E08-02 — Infografía técnica de rectificador
- INF-A-PC-E08-03 — Infografía técnica de tanque
- INF-A-PC-E08-04 — Infografía técnica de ventilación
- INF-A-PC-E08-05 — Infografía técnica de filtros
- INF-A-PC-E08-06 — Infografía técnica de Sistema de recolección de producto

## PC-E09 — Regeneración y retorno de carbón
- INF-PC-E09-01 — Layout funcional de Regeneración y retorno de carbón
- INF-PC-E09-02 — Diagrama de interfaces de Regeneración y retorno de carbón
- INF-PC-E09-03 — Inventario de activos de Regeneración y retorno de carbón
- INF-PC-E09-04 — Control y seguridad de Regeneración y retorno de carbón
- INF-PC-E09-05 — Balance y puntos de muestreo de Regeneración y retorno de carbón
- INF-A-PC-E09-01 — Infografía técnica de Horno de regeneración
- INF-A-PC-E09-02 — Infografía técnica de enfriador
- INF-A-PC-E09-03 — Infografía técnica de criba
- INF-A-PC-E09-04 — Infografía técnica de transportador
- INF-A-PC-E09-05 — Infografía técnica de Sistema de desaguado
- INF-A-PC-E09-06 — Infografía técnica de recipiente de carbón regenerado
- INF-A-PC-E09-07 — Infografía técnica de control de emisiones

## PC-E10 — Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-01 — Layout funcional de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-02 — Diagrama de interfaces de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-03 — Inventario de activos de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-04 — Control y seguridad de Acondicionamiento de relaves y recuperación de agua
- INF-PC-E10-05 — Balance y puntos de muestreo de Acondicionamiento de relaves y recuperación de agua
- INF-A-PC-E10-01 — Infografía técnica de Espesador
- INF-A-PC-E10-02 — Infografía técnica de filtro
- INF-A-PC-E10-03 — Infografía técnica de bombas
- INF-A-PC-E10-04 — Infografía técnica de tanque de agua recuperada
- INF-A-PC-E10-05 — Infografía técnica de instalación de relaves
- INF-A-PC-E10-06 — Infografía técnica de Módulo de tratamiento de efluentes
- INF-A-PC-E10-07 — Infografía técnica de muestreador de descarga
- INF-A-PC-E10-08 — Infografía técnica de monitoreo ambiental

## PC-E11 — Servicios transversales
- INF-PC-E11-01 — Layout funcional de Servicios transversales
- INF-PC-E11-02 — Diagrama de interfaces de Servicios transversales
- INF-PC-E11-03 — Inventario de activos de Servicios transversales
- INF-PC-E11-04 — Control y seguridad de Servicios transversales
- INF-PC-E11-05 — Balance y puntos de muestreo de Servicios transversales
- INF-A-PC-E11-01 — Infografía técnica de Subestación
- INF-A-PC-E11-02 — Infografía técnica de MCC
- INF-A-PC-E11-03 — Infografía técnica de PLC/SCADA
- INF-A-PC-E11-04 — Infografía técnica de laboratorio
- INF-A-PC-E11-05 — Infografía técnica de taller
- INF-A-PC-E11-06 — Infografía técnica de sistemas de emergencia
- INF-A-PC-E11-07 — Infografía técnica de Red de agua industrial
- INF-A-PC-E11-08 — Infografía técnica de ventilación
- INF-A-PC-E11-09 — Infografía técnica de gestión de reactivos segregada
- INF-A-PC-E11-10 — Infografía técnica de sistema de comunicaciones

## PC-E12 — Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-01 — Layout funcional de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-02 — Diagrama de interfaces de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-03 — Inventario de activos de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-04 — Control y seguridad de Acondicionamiento final y despacho (interfaz opcional)
- INF-PC-E12-05 — Balance y puntos de muestreo de Acondicionamiento final y despacho (interfaz opcional)
- INF-A-PC-E12-01 — Infografía técnica de Horno
- INF-A-PC-E12-02 — Infografía técnica de extracción localizada
- INF-A-PC-E12-03 — Infografía técnica de moldes
- INF-A-PC-E12-04 — Infografía técnica de báscula
- INF-A-PC-E12-05 — Infografía técnica de bóveda

