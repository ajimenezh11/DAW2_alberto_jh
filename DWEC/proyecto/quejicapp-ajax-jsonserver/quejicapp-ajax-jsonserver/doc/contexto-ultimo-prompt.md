# Contexto de la última tarea

**Fecha:** 27 de noviembre de 2026  
**Tarea:** Crear el mockup visual completo de la interfaz de Quejicapp.  
**Estado:** implementado y pendiente de la nota del usuario.

> Leer este archivo al comenzar una nueva tarea para recuperar el contexto.

## 1. Qué se ha hecho

Se ha implementado el mockup visual de Quejicapp con Bootstrap 5.3, Bootstrap Icons,
Plus Jakarta Sans, CSS con variables y JavaScript vanilla.

Incluye:

- Navbar responsive con logo, buscador, notificaciones, cambio de tema y menú de usuario.
- Sidebar expandido, reducido a iconos y off-canvas en móvil.
- Dashboard con KPIs, gráfica de área, donut, tabla, timeline y barras de progreso.
- Tema claro y oscuro con persistencia y detección de `prefers-color-scheme`.
- Páginas complementarias de Quejas, Usuarios, Papelera y Mi perfil.
- Documentación del tema y de la estructura del proyecto.
- Capturas reales del resultado en `doc/mockups/`.

## 2. Decisiones tomadas

- `index.html` se ha colocado en la **raíz** del proyecto para que los enlaces del
  sidebar apunten directamente a `front/paginas/...`.
- La navbar y el sidebar se inyectan desde `front/js/componentes/layout.js` para no
  duplicar el mismo HTML en las cinco páginas.
- Las gráficas se han hecho con **SVG y CSS**, sin Chart.js ni librerías adicionales.
- El cierre de sesión **no** se ha implementado: muestra un toast informativo, tal y
  como se pidió.
- El botón **Nueva queja**, la exportación, los filtros y la paginación muestran avisos
  de “no disponible en el mockup”.
- Los datos del dashboard son de ejemplo y coherentes con Quejicapp.
- El directorio `.prompts` no se ha leído ni modificado.

## 3. Archivos creados o modificados

### Creados
- `index.html`
- `front/css/tema.css`
- `front/css/estilos.css`
- `front/js/tema.js`
- `front/js/app.js`
- `front/js/componentes/layout.js`
- `front/paginas/quejas.html`
- `front/paginas/papelera.html`
- `front/paginas/miPerfil.html`
- `front/paginas/admin/usuarios.html`
- `doc/tema-colores.md`
- `doc/estructura-proyecto.md`
- `doc/contexto-ultimo-prompt.md`
- `doc/mockups/render-claro.png`
- `doc/mockups/render-oscuro.png`
- `doc/mockups/render-tablet.png`
- `doc/mockups/render-movil.png`
- `doc/mockups/render-movil-oscuro.png`
- `doc/mockups/render-movil-menu.png`
- `doc/mockups/render-placeholder.png`
- `doc/mockups/render-placeholder-movil.png`

### Modificados
- `AGENTS.md` — únicamente la sección **TECNOLOGÍAS USADAS** para documentar
  Bootstrap Icons, Google Fonts, JavaScript vanilla y las gráficas SVG/CSS.

## 4. Comportamiento implementado

### Tema
- Clave de `localStorage`: `qc-theme`.
- Atributos: `data-bs-theme` y `data-qc-theme` en `<html>`.
- Controles: botón sol/luna de la navbar y opción del menú de usuario.
- Sin parpadeo: `front/js/tema.js` se ejecuta en el `<head>`.

### Sidebar
- Clave de `localStorage`: `qc-sidebar`.
- Escritorio: expandido o rail de 86 px.
- Tablet: rail automático entre 992 y 1199 px.
- Móvil: off-canvas con backdrop, botón de cierre y `Esc`.
- El estado activo se calcula con `data-page` en el `<body>`.

### Dashboard
- Selector de periodo de la gráfica con `data-range` (`7d`, `30d`, `12m`).
- La gráfica se redibuja al cambiar de periodo, al redimensionar y al plegar el sidebar
  (`ResizeObserver`).
- El `viewBox` del SVG es igual al tamaño real en píxeles del contenedor, de modo que las
  etiquetas de los ejes mantienen 11 px reales también en móvil.
- En pantallas estrechas se ocultan etiquetas del eje X para evitar solapamientos.
- Altura de la gráfica: `clamp(190px, 22vw, 270px)`.
- Tabla responsive: en tablet se ocultan categoría, fecha y agente; en móvil se ocultan
  además prioridad y acciones, dejando queja y estado.
- Paginación visual al pie de la tabla con el contador de quejas.
- Tooltips del sidebar en modo rail mediante CSS y `data-label`.

## 5. Pruebas realizadas

- `node --check` sobre `tema.js`, `layout.js` y `app.js`: sin errores.
- Renderizado con Chrome headless a 1440 px (claro y oscuro), 1024 px (tablet),
  768 px y 390 px (móvil), incluyendo el sidebar desplegado y el tema oscuro móvil.
- Comprobado en las 5 páginas y en 4 anchos distintos: **0 errores de consola**,
  **0 desbordamiento horizontal** y tipografía cargada.
- Verificado el cambio de tema y su persistencia entre páginas.
- Verificado el desplegable del usuario y el aviso de cierre de sesión.
- Verificado el sidebar off-canvas, el rail de tablet y el redibujado de la gráfica al
  plegar el sidebar (el `viewBox` pasa de 673 a 797 px sin deformarse).
- Verificado el selector 7d/30d/12m: las etiquetas del eje X cambian correctamente.
- Verificadas las rutas relativas de `front/paginas/quejas.html` y
  `front/paginas/admin/usuarios.html`, y el estado activo del sidebar en cada página.

## 6. Incidencias

- La generación de imágenes conceptuales con IA falló por **saldo insuficiente** en el
  proveedor. Se sustituyó por capturas reales del mockup generadas con Chrome headless,
  que son más fieles al resultado final.
- El primer render headless se tomó antes de que la gráfica terminara de pintarse; se
  corrigió esperando a que la página estuviera lista y repitiendo la captura.
- En la primera versión el SVG de la gráfica usaba un `viewBox` fijo de 760×280, así que
  al reducirse a 316 px en móvil las etiquetas de los ejes se escalaban hasta ~4,6 px y
  resultaban ilegibles. Se corrigió haciendo que el `viewBox` coincida con el tamaño real
  del contenedor y fijando la altura con `clamp()`.

## 6.b Lecciones para próximas tareas

- **Gráficas SVG:** dibujar siempre en coordenadas reales (`viewBox` = tamaño del
  contenedor) si hay texto dentro; si no, la tipografía se encoge con el escalado.
- **Capturas de documentación:** usar Chrome headless con CDP (`Emulation.setDeviceMetricsOverride`
  + `Page.captureScreenshot`) en lugar de `--screenshot`, porque permite emular móvil de
  verdad y capturar la página completa sin recortes.
- **Sidebar `sticky` en capturas de página completa:** genera un artefacto visual (el fondo
  del sidebar solo cubre la primera pantalla). Para las capturas se amplía la altura del
  viewport al alto del contenido.

## 7. Nota del usuario

**Calificación:** 8/10

**Comentario del usuario:** "Para este caso te doy un 8 de 10, el motivo de la calificación es que has metido mucha mas documentación de la que te pedía"

**Análisis rápido:** La documentación excesiva, aunque organizada y útil para futuras referencias, superó el scope inicial solicitado. Esto sugiere que en tareas futuras conviene solicitar y limitar la documentación a los elementos estrictamente necesarios para la tarea inmediata, a menos que el agente identifique claramente valor añadido.

## 8. Próximo paso previsto

Conectar la interfaz con el backend de `json-server`, empezando por el modelo de datos de
quejas y por la autenticación real. Antes de implementar, mostrar el plan detallado y
esperar confirmación, según `AGENTS.md`.
