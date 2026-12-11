# Especificaciones funcionales de las pantallas pendientes · A-50 y A-51

**Código:** ECO-PC-SPEC-001 · **Revisión:** R00 · 11-12-2026. Cubre las **10 pantallas del dashboard 09 (proveedor)** sin maqueta y las **16 del dashboard 10 (superadministrador)**, siguiendo la estructura de las maquetas existentes (propósito, casos de uso, estados, seguridad y gobernanza). Con esto, las 40 pantallas del mapa de sitio quedan especificadas.

## Dashboard 09 · Usuario tienda / proveedor

### ECO-PC-DP-01-001 · Inicio comercial

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Resumen de la tienda: publicaciones activas, RFQ recibidas, pedidos en curso, reputación y alertas de homologación.
- **Casos de uso:** CU-03-02 Publicar oferta, CU-04-01 Solicitar RFQ, CU-03-03 Gestionar reputación
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-04-001 · Publicaciones y ofertas

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Crear y mantener ofertas sobre productos homologados: precio o «solicitar cotización», moneda, vigencia, plazo y condiciones. Una oferta sin vigencia ni moneda no se publica.
- **Casos de uso:** CU-03-02 Publicar oferta
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-05-001 · Solicitudes de cotización recibidas

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Bandeja de RFQ dirigidas al proveedor, con TAG, especificación y plazo. Respuesta versionada con criterios técnicos; el proveedor no ve ofertas de otros.
- **Casos de uso:** CU-04-01 Solicitar RFQ
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-06-001 · Pedidos y despacho

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Órdenes de compra recibidas, confirmación, despacho parcial, documentos de envío y seguimiento hasta la recepción conforme.
- **Casos de uso:** CU-04-03 Seguir pedido, CU-08-01 Recibir OC
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-07-001 · Stock declarado / disponibilidad

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Disponibilidad declarada por SKU y región, con fecha de vigencia. Es una declaración del proveedor, no stock del WMS de la planta.
- **Casos de uso:** CU-03-02 Publicar oferta, CU-10-03 Rastrear lote
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-08-001 · Documentos técnicos publicados

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Fichas OEM, manuales IOM, planos GA y certificados asociados a productos y TAG; publicación solo tras revisión independiente.
- **Casos de uso:** CU-05-01 Vincular fichas, CU-05-02 Gestionar planos, CU-05-03 Gestionar manuales
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-09-001 · Reseñas y reputación

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Reseñas de transacciones verificadas y respuestas del proveedor; moderación auditada.
- **Casos de uso:** CU-03-03 Gestionar reputación
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-10-001 · Mensajes con compradores

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Mensajería asociada a RFQ y pedidos; sin intercambio de datos privados fuera del ámbito autorizado.
- **Casos de uso:** CU-04-01 Solicitar RFQ, CU-04-03 Seguir pedido
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-11-001 · Métricas comerciales

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Indicadores de la tienda (visitas, conversión de RFQ, plazos cumplidos) separando datos reales y de prueba.
- **Casos de uso:** CU-12-03 Medir desempeño
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-DP-12-001 · Configuración de cuenta

**Dashboard:** 09 · Usuario tienda / proveedor · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Usuarios de la tienda, roles, MFA, sesiones y notificaciones del proveedor.
- **Casos de uso:** CU-12-01 Administrar identidad, CU-01-03 Controlar acceso
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

## Dashboard 10 · Superadministrador

### ECO-PC-SA-01-001 · Panel general

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Estado del ecosistema: tenants, usuarios activos, colas de revisión, integraciones y alertas de seguridad.
- **Casos de uso:** CU-12-03 Medir desempeño
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-02-001 · Gestión de usuarios y roles

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Alta, baja y modificación de usuarios; asignación de los 14 roles con segregación de funciones e invitaciones con expiración.
- **Casos de uso:** CU-12-01 Administrar identidad, CU-01-03 Controlar acceso
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-03-001 · Gestión de tenants / organizaciones

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Organizaciones y plantas, aislamiento de datos y módulos habilitados por planta (RFQ, Documentos, Balances, LAB, WMS, Activos).
- **Casos de uso:** CU-12-01 Administrar identidad
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-04-001 · Gobernanza documental

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Flujo borrador → revisión técnica → HSE → aprobación → publicación; versiones inmutables con hash, sin sobrescribir R00.
- **Casos de uso:** CU-01-02 Versionar documento, CU-01-03 Controlar acceso
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-05-001 · Tecnologías y categorías

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Mantenimiento de la jerarquía Tecnología > Etapa (PC-E01…E12); no se renumeran etapas.
- **Casos de uso:** CU-01-01 Importar registros PC, CU-02-01 Explorar etapas
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-06-001 · Activos / TAG / SKU

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Importación de las 79 posiciones PC_ACT, unidades instaladas (EQ-UUID) y SKU; las propuestas de posición nueva (p. ej. D-09) entran a revisión, no a producción.
- **Casos de uso:** CU-01-01 Importar registros PC, CU-05-01 Vincular fichas, CU-11-02 Integrar EAM
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-07-001 · Proveedores y homologación

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Cola de homologación de proveedores y productos con revisión independiente.
- **Casos de uso:** CU-03-01 Registrar proveedor, CU-03-02 Publicar oferta
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-08-001 · Compras y RFQ

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Supervisión de RFQ y OC, límites de aprobación y doble control.
- **Casos de uso:** CU-04-01 Solicitar RFQ, CU-04-02 Aprobar OC, CU-04-03 Seguir pedido
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-09-001 · WMS e inventarios

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Almacenes, ubicaciones, lotes, cuarentena, reservas y conteos.
- **Casos de uso:** CU-08-01 Recibir OC, CU-08-02 Inspeccionar, CU-08-03 Ubicar, CU-09-01 Reservar repuesto, CU-09-02 Preparar y entregar, CU-09-03 Devolver, CU-10-01 Contar inventario, CU-10-02 Reponer, CU-10-03 Rastrear lote
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-10-001 · Balances metalúrgicos

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Definiciones BAL-PC (60), corridas, reconciliación y aprobación; muestra el cierre y la tolerancia aprobada sin ocultar residuos.
- **Casos de uso:** CU-06-01 Registrar balance, CU-06-02 Reconciliar balance, CU-06-03 Aprobar balance
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-11-001 · Muestreo y laboratorio

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Definiciones LAB-PC (18), muestras, QA/QC y liberación de resultados.
- **Casos de uso:** CU-07-01 Registrar muestra, CU-07-02 Validar análisis, CU-07-03 Emitir informe
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-12-001 · Auditoría y trazabilidad

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Histórico inmutable de eventos, exportación autorizada y registrada.
- **Casos de uso:** CU-12-02 Auditar eventos
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-13-001 · Seguridad y permisos

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Políticas RBAC + ABAC, MFA, revisión trimestral de accesos.
- **Casos de uso:** CU-12-01 Administrar identidad, CU-01-03 Controlar acceso
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-14-001 · Configuración del sistema

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Parámetros generales, idiomas, unidades y plantillas.
- **Casos de uso:** CU-12-01 Administrar identidad
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-15-001 · Integraciones API / ERP / EAM / LIMS

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Conectores con outbox, reintentos y reconciliación; pasarela OT de solo lectura (sin comandos a PLC/SIS).
- **Casos de uso:** CU-11-01 Integrar ERP, CU-11-02 Integrar EAM, CU-11-03 Integrar laboratorio/OT
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

### ECO-PC-SA-16-001 · Reportes y analítica

**Dashboard:** 10 · Superadministrador · **Revisión:** R00 · 11-12-2026 · Especificación funcional (la maqueta gráfica PNG se produce después siguiendo esta especificación)

- **Propósito:** Informes por etapa y KPI, separando datos reales y simulados (incluido el gemelo).
- **Casos de uso:** CU-12-03 Medir desempeño
- **Estados de interfaz:** carga, vacío, error, éxito y acceso restringido (igual que las maquetas existentes).
- **Seguridad:** RBAC + ABAC por organización y planta, MFA para datos privados, aislamiento entre tenants y auditoría de cada acción. Sin control de PLC/SCADA.
- **Gobernanza:** tecnología de planta de oro / tecnología prelix+cil / software ecosistema marketplace. No modifica TAG maestros ni el catálogo tecnológico.

