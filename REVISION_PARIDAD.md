# Fidelidad del laboratorio con Inventario de Medula ERP

Actualizado el 10 de diciembre de 2026. La referencia es la implementación actual de `ClienteFrontend/src/features/inventory/`. Se revisaron las once direcciones (A–K) y sus tres vistas.

## Cobertura de las tres vistas

| Elemento del Inventario real | Cómo está representado en el laboratorio |
| --- | --- |
| Acciones de Stock: Exportar CSV, Alertas, Ajuste de Inventario, Conteo Físico y Transferir Stock | Los cinco controles están visibles en cada dirección de Stock. Su ubicación cambia entre cabecera, barra de tabla, panel derecho, sidebar, franja de comandos, tarjetas y lista de tareas. Transferir abre la vista de traspaso. Las otras cuatro acciones muestran un aviso de maqueta. Conteo Físico se muestra como ejemplo de un plan que lo tiene habilitado. |
| Selector de tema Auto / Claro / Oscuro | Los tres controles están presentes y muestran la elección. La paleta de cada dirección permanece fija para poder compararlas. |
| Secciones de Inventario: Stock, Movimientos, Transferencias, Kardex, Ajustes, Conteos, Almacenes, Alertas y Valorización | Las nueve secciones están disponibles en cada dirección. A usa pestañas; B, botones redondeados; C, un selector; D, cápsulas desplazables; E, un índice vertical; F, grupos por tarea; G, una cuadrícula desplegable; H, un menú de comandos; I, accesos en cuadrícula; J, rutas numeradas; y K, accesos redondeados con iconos. Stock abre la vista comparada; las demás muestran un aviso porque su contenido queda fuera de estas tres vistas. Conteos y Valorización dependen del plan en Medula real. |
| Métricas: Productos con stock, Requieren atención, Almacenes activos y Valor del inventario | Las cuatro aparecen en cada Stock y se calculan con los datos de ejemplo. «Requieren atención» cuenta registros por almacén con estado bajo o crítico. |
| Búsqueda y filtros de Stock | Hay búsqueda por producto, SKU, almacén o ubicación; filtro por almacén y estados Todos / Requieren atención / Normal / Sin stock con cantidades. G usa su selector de sede lateral. |
| Tabla por producto y almacén | Los diseños de tabla (A, B, D, E, H) la muestran como vista principal. Los diseños de tarjetas, listas o tablero (C, F, G, I, J, K) conservan su composición y añaden el detalle de registros. Las diez columnas son Producto, Almacén, Disponible, Reservado, Físico, Mínimo, Ubicación, Valor, Estado y acceso al Detalle. |
| Ubicación editable, detalle y paginación | La ubicación se puede editar localmente en el ejemplo, y cada fila abre Producto. Se muestra la paginación de una página porque los 18 registros de ejemplo caben en el tamaño de página de 25. |
| Detalle: Stock por Almacén / Línea de Tiempo (Kardex) | Ambas pestañas aparecen y alternan su contenido en las once direcciones. El desglose incluye estado, disponible, reservado y valorizado por almacén. Los movimientos de ejemplo incluyen tipo, fecha, notas, referencia, almacén y cantidad con signo. |
| Nuevo traspaso: origen, destino, producto, cantidad, Motivo / Notas | Los cinco campos aparecen en A–I y K; se distribuyen en dos pasos en J. El producto empieza sin seleccionar al abrir un traspaso general; se preselecciona al entrar desde un detalle. |
| Disponibilidad y validación del traspaso | El ejemplo descuenta las reservas del almacén de origen. Advierte si las sedes coinciden o se supera la disponibilidad, y deshabilita Confirmar Traspaso hasta que el formulario sea válido. La confirmación muestra un resultado simulado. |

## Límites deliberados del prototipo

- Los datos son fijos e ilustrativos: seis productos, tres almacenes y 18 registros. No hay API, autenticación ni cambios reales de inventario.
- Las pestañas fuera de Stock, las acciones Exportar CSV / Alertas / Ajuste / Conteo y el selector de tema están maquetados para evaluar su presencia y ubicación. Al pulsarlos se informa que son parte de la maqueta.
- No se reproducen estados de carga ni errores de red porque el laboratorio no consulta al backend.
- Los nombres y grupos de los 41 módulos del sidebar son una copia estática de la navegación actual. Los módulos ajenos a Inventario no tienen vistas en este laboratorio.
- Los once sidebars conservan esos 41 módulos y la búsqueda, pero cambian la jerarquía visual: acordeón, directorio oscuro abierto, rail de iconos, superficie flotante clara, índice numerado, tarjetas, ramas, consola, paneles, línea de pasos y superficie flotante oscura.
- Las propuestas siguen variando en la estructura de Stock, la posición del contexto, el tipo de detalle y la disposición del traspaso; los campos de negocio necesarios están presentes en las tres vistas.

## Fuentes comparadas

- `ClienteFrontend/src/features/inventory/Inventory.tsx`
- `ClienteFrontend/src/features/inventory/components/StockWorkspace.tsx`
- `ClienteFrontend/src/features/inventory/components/ProductInventoryDrawer.tsx`
- `ClienteFrontend/src/features/inventory/components/TransferModal.tsx`
- `ClienteFrontend/design-lab/app.js` y `ClienteFrontend/design-lab/extras.js`

La comprobación automatizada cubrió el renderizado de las 33 vistas en ambas copias del prototipo. No reemplaza una inspección visual en navegador con datos reales.
