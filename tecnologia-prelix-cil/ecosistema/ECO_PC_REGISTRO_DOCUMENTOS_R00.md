# Registro de documentos del ecosistema ECO-PC (Drive)

**Código:** PC-GD-ECO-REG-001 · **Revisión:** R00 · 11-12-2026 · Inventario de la subcarpeta «software ecosistema marketplace» de la carpeta de Drive «tecnología prelix+cil».

Según ECO-PC-MASTER-001 §2, las imágenes PNG son ilustrativas y no prevalecen sobre el texto. Por eso no se copian al repositorio: aquí se registran con su enlace de Drive. El único texto maestro del ecosistema es [ECO-PC-MASTER-001_R00.md](ECO-PC-MASTER-001_R00.md), copiado sin cambios.

## Revisión del 11-12-2026 (tarde)

- **Documentos nuevos en Drive:** 5 maquetas de pantalla, subidas entre las 18:37 y las 19:02 UTC. Están marcadas con ★ en la tabla.
- **Documentos de texto del expediente PC:** sin cambios. Ningún Markdown de «tecnología prelix+cil» se modificó después de su copia en `expediente-PC/`.
- **Coherencia:** las cifras del mapa de sitio (ECO-PC-SITEMAP-001) y del listado de activos (ECO-PC-ACT-001) coinciden con el expediente y con el gemelo: 12 categorías, 79 posiciones, 139 INF, 266 PL, 60 BAL, 18 LAB y 14 actores.

### Contenido de las maquetas nuevas

| Código | Pantalla | Propósito | Casos de uso citados | Relación con el gemelo |
|---|---|---|---|---|
| ECO-PC-DP-02-001 | 09 Proveedor · 02 Perfil de la tienda | Información comercial y técnica del proveedor, certificaciones (ISO 9001, 14001, 45001) y evidencias, cobertura y familias tecnológicas PRELIX+CIL; publicación tras revisión independiente | CU-03-01 Registrar proveedor · CU-03-02 Publicar oferta · CU-03-03 Gestionar reputación · CU-01-03 Controlar acceso | Ninguna directa. Regla: el proveedor no modifica TAG maestros |
| ECO-PC-DP-03-001 | 09 Proveedor · 03 Catálogo de productos | Productos (PRD) asociados a posiciones TAG con ficha FT-PC, modelo OEM, disponibilidad y estado (borrador, en revisión, publicado, rechazado) | CU-03-02 · CU-02-02 Buscar y filtrar productos · CU-05-01 Vincular fichas · CU-01-03 | Usa los mismos TAG que el gemelo (p. ej. PC-E02-01, PC-E03-01, PC-E04-01). El modelo OEM figura como «No informado», igual que las FT pendientes del gemelo |
| ECO-PC-DU-03-001 | 08 Usuario final · 03 Mis empresas / plantas | Organizaciones y plantas autorizadas, contexto activo, roles y módulos habilitados (RFQ, Documentos, Balances, LAB, WMS, Activos) | (no se listan) | El módulo **Activos** de la planta PRELIX+CIL es el punto de entrada natural del gemelo |
| ECO-PC-DU-04-001 | 08 Usuario final · 04 Favoritos | Productos, documentos, proveedores, planos y activos guardados, filtrables por tipo, planta y categoría | (no se listan) | Los favoritos citan PC-E03-03, FT-PC-E07-02, PL-PC-E05-03 y PC-E10, que son códigos válidos del expediente |
| ECO-PC-DU-12-001 | 08 Usuario final · 12 Configuración y seguridad | Cuenta, MFA, sesiones, dispositivos, privacidad, acceso documental (ACL) y registro de actividad | CU-12-01 Administrar identidad · CU-12-02 Auditar eventos · CU-01-03 · CU-12-03 Medir desempeño | El acceso al gemelo hereda estas reglas (RBAC + ABAC, MFA, auditoría). Ninguna pantalla controla PLC/SCADA |

### Cobertura de pantallas frente al mapa de sitio

| Dashboard | Pantallas en el mapa | Maquetas en Drive | Pendientes |
|---|---|---|---|
| 08 · Usuario final | 12 | 12 | ninguna |
| 09 · Usuario tienda / proveedor | 12 | 2 | DP-01 Inicio comercial, DP-04 Publicaciones y ofertas, DP-05 Solicitudes de cotización recibidas, DP-06 Pedidos y despacho, DP-07 Stock declarado / disponibilidad, DP-08 Documentos técnicos publicados, DP-09 Reseñas y reputación, DP-10 Mensajes con compradores, DP-11 Métricas comerciales, DP-12 Configuración de cuenta |
| 10 · Superadministrador | 16 | 0 | 01 Panel general, 02 Gestión de usuarios y roles, 03 Gestión de tenants / organizaciones, 04 Gobernanza documental, 05 Tecnologías y categorías, 06 Activos / TAG / SKU, 07 Proveedores y homologación, 08 Compras y RFQ, 09 WMS e inventarios, 10 Balances metalúrgicos, 11 Muestreo y laboratorio, 12 Auditoría y trazabilidad, 13 Seguridad y permisos, 14 Configuración del sistema, 15 Integraciones API / ERP / EAM / LIMS, 16 Reportes y analítica |

No hay en Drive un documento fuente de los casos de uso CU-xx-xx: aparecen solo en las maquetas. Queda como actividad pendiente.

## Inventario completo

| | Archivo | Grupo | Contenido | Subido (UTC) | Enlace |
|---|---|---|---|---|---|
|  | ECO-PC-CAT-E01-001_R00.png | Catálogo por etapa | Catálogo de PC-E01 | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1EZWy7aGGnODzB1gdps4PtjBsf9kU1mvR/view) |
|  | ECO-PC-CAT-E02-001_R00.png | Catálogo por etapa | Catálogo de PC-E02 | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1HiLYVDaPi_62PJSQ0aQTG1_sJmrtvOi5/view) |
|  | ECO-PC-CAT-E03-001_R00.png | Catálogo por etapa | Catálogo de PC-E03 | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/13sSUyLxcv9F2xHL76IplW_AmkkUJNVQ8/view) |
|  | ECO-PC-CAT-E04-001_R00.png | Catálogo por etapa | Catálogo de PC-E04 | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1mSiEE7t8sJeVhxKk4oaXoABrJc8Y5olh/view) |
|  | ECO-PC-CAT-E05-001_R00.png | Catálogo por etapa | Catálogo de PC-E05 | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1pgtaLQ_csXJRjsL46qgzBsXBTF748DAt/view) |
|  | ECO-PC-CAT-E06-001_R00.png | Catálogo por etapa | Catálogo de PC-E06 | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1sPc1LZq7H-SDdyukHJ4XnTaATA_TToE9/view) |
|  | ECO-PC-CAT-E07-001_R00.png | Catálogo por etapa | Catálogo de PC-E07 | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1724en0EwQGD2RXM-vQ2bWoi_jE2--mQQ/view) |
|  | ECO-PC-CAT-E08-001_R00.png | Catálogo por etapa | Catálogo de PC-E08 | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/18ZzbKXdxrkLyqgRzCNapWAZ39N8tAYV8/view) |
|  | ECO-PC-CAT-E09-001_R00.png | Catálogo por etapa | Catálogo de PC-E09 | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1rCitfyLOso3BxWQ3oiRC7puXe_1ZFYgW/view) |
|  | ECO-PC-CAT-E10-001_R00.png | Catálogo por etapa | Catálogo de PC-E10 | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1f7T5wVKfKqWMdUfwwwR5pF3AOsaxqmiD/view) |
|  | ECO-PC-CAT-E11-001_R00.png | Catálogo por etapa | Catálogo de PC-E11 | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1GCdEgX_HVUV-a4Ub4mhen8E5IoMJk_KI/view) |
|  | ECO-PC-CAT-E12-001_R00.png | Catálogo por etapa | Catálogo de PC-E12 | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/13xRWc6K1xFkaCG2Y1ETedTdTdIE6uSlS/view) |
|  | ECO-PC-DU-01-001_R00.png | Dashboard 08 · Usuario final | Inicio del usuario | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1VmbBBoJI41VPM7vLXyoMNTbne4YD0S-v/view) |
|  | ECO-PC-DU-02-001_R00.png | Dashboard 08 · Usuario final | Mi perfil | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1zxtsbWaTDT4WtEcY8I8A9Dufgo1oMjx7/view) |
| ★ | ECO-PC-DU-03-001_R00.png | Dashboard 08 · Usuario final | Mis empresas / plantas | 2026-12-11 18:37 | [Drive](https://drive.google.com/file/d/1NMrKyl5EuUWJtv34GAHQcb8Uv6E0vnxm/view) |
| ★ | ECO-PC-DU-04-001_R00.png | Dashboard 08 · Usuario final | Favoritos | 2026-12-11 18:37 | [Drive](https://drive.google.com/file/d/1qN1-TG136PFNAxVneZ-1RGjE3gbSXlZ2/view) |
|  | ECO-PC-DU-05-001_R00.png | Dashboard 08 · Usuario final | Mis cotizaciones (RFQ) | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1gRAEu9_8o6mGmeBVFJyFmXTswN50hJQV/view) |
|  | ECO-PC-DU-06-001_R00.png | Dashboard 08 · Usuario final | Mis pedidos / órdenes | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1HnLoWNqniuPeGQZrWaElwwCMHzmgpIpL/view) |
|  | ECO-PC-DU-07-001_R00.png | Dashboard 08 · Usuario final | Mis compras recibidas | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/13kqKzuWzKqAj8sdy6XnaZ6RD_bt6bOJr/view) |
|  | ECO-PC-DU-08-001_R00.png | Dashboard 08 · Usuario final | Mis documentos descargados | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1ovDPdRqFplTb90BhiAklQceVFtuXdntf/view) |
|  | ECO-PC-DU-09-001_R00.png | Dashboard 08 · Usuario final | Mis comparaciones de productos | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1h-sjE0CHlBxxnAL11mqu9mkrK6EPbNRt/view) |
|  | ECO-PC-DU-10-001_R00.png | Dashboard 08 · Usuario final | Mensajes / soporte | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1T9G6ubeaKBwPSlzBqsvEuApk0cUhp-UE/view) |
|  | ECO-PC-DU-11-001_R00.png | Dashboard 08 · Usuario final | Alertas / notificaciones | 2026-12-11 17:37 | [Drive](https://drive.google.com/file/d/1m5ubHjEm0hJKmyAJvOtqxjF3x4JaKlZw/view) |
| ★ | ECO-PC-DU-12-001_R00.png | Dashboard 08 · Usuario final | Configuración y seguridad | 2026-12-11 18:37 | [Drive](https://drive.google.com/file/d/1S9ZtCJkBQj7DWB7IvHyWRYlY3o81wKJI/view) |
| ★ | ECO-PC-DP-02-001_R00.png | Dashboard 09 · Usuario tienda / proveedor | Perfil de la tienda | 2026-12-11 19:02 | [Drive](https://drive.google.com/file/d/11R0w5vQw_xZvWniDbIcpGCrrsp0I5gEx/view) |
| ★ | ECO-PC-DP-03-001_R00.png | Dashboard 09 · Usuario tienda / proveedor | Catálogo de productos | 2026-12-11 19:02 | [Drive](https://drive.google.com/file/d/1fm_D67kiZjluvv6NYQNUQ53eGKKWRtso/view) |
|  | ECO-PC-MASTER-001_R00.md | Documento maestro | Documento maestro del ecosistema (copiado en este repositorio) | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1oCT3_O3tpXi2039_3R2p81fyT1xoMRDG/view) |
|  | INF-ECO-PC-05-FILT-BAL-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · BAL | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1txkisfjAFsefViALq5qO2s52i7JOp-0R/view) |
|  | INF-ECO-PC-05-FILT-DOC-R00(1).png | Filtros y búsqueda (sección 05) | 05 · FILT · DOC | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/16NNDwSzNbJGGWXeXMyvBli-Vy8DHiynr/view) |
|  | INF-ECO-PC-05-FILT-DOC-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · DOC | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/12SIqLbnMaps5xv_ZrZyeso7vCkG018W-/view) |
|  | INF-ECO-PC-05-FILT-ETAPA-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · ETAPA | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1ZzrpOocWKOTzNd8MVSzQMtS7SZNcrdP3/view) |
|  | INF-ECO-PC-05-FILT-FAB-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · FAB | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1NBZDBpxiMgPFT8pkb8cr3V3MP4aTVax8/view) |
|  | INF-ECO-PC-05-FILT-FAM-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · FAM | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1l09cLOxhEg2DcfGD0fYjxK2ONR5-yBGF/view) |
|  | INF-ECO-PC-05-FILT-HOM-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · HOM | 2026-12-11 17:33 | [Drive](https://drive.google.com/file/d/1cLaF8832i6U6IznUI2PfMqmwbcT8SLLR/view) |
|  | INF-ECO-PC-05-FILT-LAB-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · LAB | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1g_eG2OIrxJ4GAE6abfB1AylpgJeiZ4JT/view) |
|  | INF-ECO-PC-05-FILT-PROD-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · PROD | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1XG_1-wtyoseqKdFGCYd6MMSqiabb0Qqn/view) |
|  | INF-ECO-PC-05-FILT-PROV-R00.png | Filtros y búsqueda (sección 05) | 05 · FILT · PROV | 2026-12-11 17:34 | [Drive](https://drive.google.com/file/d/1Z7wQ_8eNBcrhjlP8O_k7jR1k6N_mdZve/view) |
|  | INF-ECO-PC-HOME-02-PROV-R00.png | Home (sección 02) | HOME · 02 · PROV | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1EhHXrnwZSVKtovXg27Fv-kXE0cNZ9nh8/view) |
|  | INF-ECO-PC-HOME-02-R00.png | Home (sección 02) | HOME · 02 | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1J2RgTUedSIyXux0MfatnDlvXb38D0XSe/view) |
|  | INF-ECO-PC-HOME-BAL-R00.png | Home (sección 02) | HOME · BAL | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/16FLr9aKA5x-A5RXp0KdSVK50xWNeklnw/view) |
|  | INF-ECO-PC-HOME-CAT-R00.png | Home (sección 02) | HOME · CAT | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1PHu3L6Ggi8DL9sfS_sdGZxm0StAgm_mJ/view) |
|  | INF-ECO-PC-HOME-CTA-R00.png | Home (sección 02) | HOME · CTA | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1f0hunceq3AvK7e-T4zJJ9_OPicUAREeg/view) |
|  | INF-ECO-PC-HOME-DOC-R00.png | Home (sección 02) | HOME · DOC | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/18jcZRbH9L3R05AM53EgOx8zNQ9qlwBPQ/view) |
|  | INF-ECO-PC-HOME-LAB-R00.png | Home (sección 02) | HOME · LAB | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1jpk1LcHL59lHhTs5g3ge9NmEL-Gk8JO2/view) |
|  | INF-ECO-PC-HOME-NOT-R00.png | Home (sección 02) | HOME · NOT | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1JaCa768G_Kesbr6gV8Wt_QflLvpFMm1c/view) |
|  | INF-ECO-PC-HOME-R00.png | Home (sección 02) | HOME | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/12duphz1Xuc2vtlQoqMqpcys_QxhPKA6w/view) |
|  | INF-ECO-PC-HOME-TEC-R00.png | Home (sección 02) | HOME · TEC | 2026-12-11 17:35 | [Drive](https://drive.google.com/file/d/1jeiTxMfs_Sj1hY4sHECxrDRVf5T5yed1/view) |
|  | ECO-PC-ACT-001_R00.png | Registro / visión general | 79 posiciones de activos (TAG) | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1iw2y-XZ3wtaxdH_9e2z70NdSFFw15hV8/view) |
|  | ECO-PC-ACTORES-001_R00.png | Registro / visión general | Actores del ecosistema | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1tLs787i51SJ6wK1X-RHisoGB8Um6dLZq/view) |
|  | ECO-PC-BAL-001_R00.png | Registro / visión general | Balances metalúrgicos | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1Rw3RfqpVNdXLY_ttrCp0sM4dDytvzskU/view) |
|  | ECO-PC-CAT-001_R00.png | Registro / visión general | Catálogo tecnológico | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1ea3JlygU8ftZvgknzBlyoFCURpth2qEi/view) |
|  | ECO-PC-DASH-001_R00.png | Registro / visión general | Dashboards | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1GPof2mkm3ja9Ilv1Rq-j9PxmziiGdLCK/view) |
|  | ECO-PC-INF-001_R00.png | Registro / visión general | Infografías | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1MvB6D7MDbUeXM-MfM56ogmyY3mbB18en/view) |
|  | ECO-PC-LAB-001_R00.png | Registro / visión general | Muestreo y laboratorio | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1i6hqbRLEtnVWZYb3QTEyI46BXE6mmImQ/view) |
|  | ECO-PC-PL-001_R00.png | Registro / visión general | Planos | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1-PIKqOQOmYKvSRH2-erujL4jIfF7apo4/view) |
|  | ECO-PC-SITEMAP-001_R00.png | Registro / visión general | Mapa de sitio del ecosistema | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1rKZhTdNjfjkJ23W1RIr51hex-6QX--3L/view) |
|  | INF-ECO-MASTER-001_R00.png | Registro / visión general | Infografía maestra del ecosistema | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/141EvHSXkWwwfPvqLjIICnyTnQ2S4xKeE/view) |
|  | INF-ECO-PC-MASTER-R00.png | Registro / visión general | Infografía maestra ECO-PC | 2026-12-11 17:36 | [Drive](https://drive.google.com/file/d/1nYroGNULFqe7jJcZt4G2Iml9n1GCf--U/view) |

Total: 58 archivos (1 Markdown y 57 imágenes). `INF-ECO-PC-05-FILT-DOC-R00(1).png` parece una copia duplicada; conviene confirmarlo y retirarla.
