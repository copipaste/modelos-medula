# Medula ERP · Laboratorio de diseño

Proyecto independiente para compartir las propuestas de interfaz de Inventario. Incluye once direcciones (A–K) con tres vistas cada una: Stock, Producto y Traspaso. Usa datos de ejemplo; no requiere iniciar sesión ni conectarse al backend. Los traspasos son simulados.

Los once sidebars muestran el catálogo completo de Medula ERP: Dashboard y 41 módulos agrupados como en la navegación actual. Los grupos se despliegan y los módulos se pueden buscar. Solo **Inventario & Almacenes** abre vistas del prototipo; los demás aparecen para comparar el diseño. En la aplicación real, el plan, los módulos habilitados y los permisos determinan cuáles se muestran a cada usuario. Este catálogo es una copia estática; si la navegación del producto cambia, actualiza `modules.js` y vuelve a desplegar.

Todos los sidebars usan el símbolo y el nombre oficiales de Medula, tomados de `ClienteFrontend/public/logos/` y copiados a `public/brand/` para que este proyecto pueda desplegarse por separado. Los sidebars compactos muestran solo el símbolo.

Las tres vistas ya representan las acciones, campos y datos principales del Inventario actual con ejemplos por almacén. Las acciones fuera de estos tres recorridos muestran un aviso de maqueta. La [revisión de fidelidad](REVISION_PARIDAD.md) enumera las diferencias con la aplicación actual.

## Ejecutar en local

Requiere Node.js `^20.19.0` o `>=22.12.0`, según la versión de Vite incluida.

```bash
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Para verificar la versión de producción:

```bash
npm run build
npm run preview
```

## Publicar en Vercel

Importa `copipaste/modelos-medula` como un proyecto nuevo. Deja **Root Directory** en la raíz del repositorio. `vercel.json` ya configura `npm run build` y la carpeta `dist`. El sitio abre directamente en `/`; no usa `/design-lab/`.

El repositorio debe incluir `public/brand/`, `package.json` y `package-lock.json`. `.gitignore` excluye `node_modules/`, `dist/` y `.vercel/`.

La URL conserva la dirección y la vista. Por ejemplo, `/?design=g&view=stock` abre «Mapa de almacenes» y `/?design=j&view=transfer` abre el traspaso guiado.

El prototipo abre directamente a pantalla completa. El botón flotante **Diseños** abre un selector compacto para cambiar entre las once propuestas y sus tres vistas; pulsa fuera del panel o presiona Escape para cerrarlo. La URL conserva la propuesta y la vista elegidas.

## Direcciones

| Letra | Propuesta | Sidebar de módulos | Secciones de Inventario | Acciones de Stock |
| --- | --- | --- | --- | --- |
| A | Mesa de control | Acordeón clásico | Pestañas subrayadas | Barra de herramientas bajo la cabecera |
| B | Flujo abierto | Directorio editorial oscuro y abierto | Botones redondeados en varias filas | Tarjetas antes de las métricas |
| C | Contexto continuo | Rail de iconos y panel flotante | Selector desplegable | Panel derecho junto al producto |
| D | Curva continua | Sidebar flotante redondeado | Cápsulas desplazables | Herramientas junto a la lista |
| E | Libro de stock | Índice numerado | Índice vertical en el área de trabajo | Barra dentro del libro, sobre la tabla |
| F | Radar de alertas | Áreas en tarjetas | Tres grupos por tarea | Tarjetas de resolución antes del tablero |
| G | Mapa de almacenes | Ramas compactas | Cuadrícula desplegable en el sidebar | Lista en el sidebar bajo las sedes |
| H | Consola nocturna | Índice de consola | Menú de comandos | Franja de comandos |
| I | Lienzo modular | Paneles modulares | Cuadrícula de accesos | Bloques tras el resumen |
| J | Ruta guiada | Línea de pasos | Tres rutas numeradas | Lista de tareas junto a las prioridades |
| K | Arco operativo | Sidebar oscuro flotante redondeado | Accesos en cuadrícula | Franja sobre la lista de productos |

Todas las propuestas mantienen el sidebar izquierdo. Este proyecto es una copia independiente del prototipo y puede modificarse y desplegarse sin construir `ClienteFrontend`.
