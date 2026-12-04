# Estructura del proyecto Quejicapp

**Última actualización:** 27 de noviembre de 2026  
**Estado:** mockup visual de la interfaz implementado (v0.1)  
**Nota:** el directorio `.prompts` se ignora por completo según la regla de `AGENTS.md`.

## 1. Árbol de archivos

```text
quejicapp-ajax-jsonserver/
├── AGENTS.md
├── index.html                          # Dashboard principal
├── .gitignore
├── front/
│   ├── css/
│   │   ├── tema.css                    # Tokens de diseño y temas claro/oscuro
│   │   └── estilos.css                 # Layout, componentes y responsive
│   ├── js/
│   │   ├── tema.js                     # Aplica el tema antes del primer pintado
│   │   ├── app.js                      # Sidebar, tema, gráfica y avisos
│   │   └── componentes/
│   │       └── layout.js               # Navbar y sidebar compartidos
│   └── paginas/
│       ├── quejas.html                 # Placeholder del módulo de quejas
│       ├── papelera.html               # Placeholder de la papelera
│       ├── miPerfil.html               # Placeholder del perfil
│       └── admin/
│           └── usuarios.html           # Placeholder de administración de usuarios
├── back/
│   └── json-server-root/
│       ├── db.json                     # Base de datos de json-server (sin cambios)
│       ├── routes.json                 # Rutas de json-server (sin modificar)
│       ├── package.json                # Dependencias del servidor (sin modificar)
│       ├── servidor-jwt.bat            # Arranque del servidor con JWT (sin modificar)
│       ├── servidor.bat                # Arranque del servidor sin JWT (sin modificar)
│       ├── LEEME.md                    # Documentación original (sin modificar)
│       ├── LEEME-JWT.md                # Documentación JWT (sin modificar)
│       ├── ejemplofetch/               # Ejemplos de peticiones fetch (sin modificar)
│       ├── public/                     # Recursos estáticos de json-server
│       └── node_modules/               # Dependencias instaladas
└── doc/
    ├── estructura-proyecto.md          # Este documento
    ├── tema-colores.md                 # Paleta y sistema de diseño
    ├── contexto-ultimo-prompt.md       # Contexto de la última tarea
    └── mockups/
        ├── render-claro.png            # Dashboard escritorio, tema claro
        ├── render-oscuro.png           # Dashboard escritorio, tema oscuro
        ├── render-tablet.png           # Vista tablet (1024 px) con rail de iconos
        ├── render-movil.png            # Dashboard móvil, tema claro
        ├── render-movil-oscuro.png     # Dashboard móvil, tema oscuro
        ├── render-movil-menu.png       # Sidebar móvil desplegado
        ├── render-placeholder.png      # Página de módulo implementado
        └── render-placeholder-movil.png # Misma página en móvil
```

## 2. Páginas y rutas

| Página | Archivo | Estado |
| --- | --- | --- |
| Dashboard | `index.html` | Implementado con datos de ejemplo |
| Quejas | `front/paginas/quejas.html` | Placeholder de módulo implementado |
| Usuarios | `front/paginas/admin/usuarios.html` | Placeholder de módulo implementado |
| Papelera | `front/paginas/papelera.html` | Placeholder de módulo implementado |
| Mi perfil | `front/paginas/miPerfil.html` | Placeholder de módulo implementado |

El logo de Quejicapp y la opción **Dashboard** del sidebar llevan siempre a `index.html`.

## 3. Qué incluye el mockup

### Navbar
- Logo SVG de Quejicapp a la izquierda; clic para volver al dashboard.
- Buscador global visual con atajo `Ctrl + K`.
- Botón de cambio de tema claro/oscuro.
- Campana de notificaciones con desplegable de ejemplo.
- Menú de usuario con avatar, nombre, rol, **Consultar mi perfil**, cambio de tema,
  acceso al dashboard y **Cerrar sesión**.
- El cierre de sesión no está implementado: muestra un aviso de que no está disponible
  en el mockup.

### Sidebar
- Elementos: Dashboard, Quejas (con badge 24), Usuarios y Papelera.
- Bloque inferior con Ajustes, Ayuda y versión del mockup.
- Estado activo con fondo índigo y barra lateral.
- **Escritorio:** expandido (272 px) o reducido a iconos (86 px).
- **Tablet (992–1199 px):** se reduce automáticamente a iconos.
- **Móvil (<992 px):** se convierte en off-canvas con fondo oscurecido, botón de cierre,
  cierre con `Esc` y cierre al pulsar un enlace.
- La preferencia de escritorio se guarda en `localStorage` (`qc-sidebar`).

### Dashboard
- Cabecera con saludo, fecha y acciones **Exportar** y **Nueva queja**.
- Cuatro KPIs: total, pendientes, en proceso y resueltas, con tendencia y sparkline.
- Gráfica de área “Evolución de quejas” con series de recibidas y resueltas, selector
  de periodo 7d/30d/12m y métricas de resumen.
- Donut “Quejas por categoría” con leyenda y porcentajes.
- Tabla “Últimas quejas” con chips de prioridad/estado, agentes y paginación visual.
- Timeline “Actividad reciente”.
- Panel “Rendimiento del servicio” con barras de progreso.

### Tema
- Claro y oscuro con persistencia en `localStorage` (`qc-theme`).
- Detección inicial de `prefers-color-scheme`.
- Sin destello al cargar: el tema se aplica desde el `<head>`.
- Todos los componentes adaptan colores mediante variables CSS.

### Páginas complementarias
Cada una mantiene la misma navbar y sidebar, muestra una tarjeta de confirmación con la
ruta implementada y un botón para volver al dashboard.

## 4. Decisiones técnicas

- **Bootstrap 5.3.3** como base, cargado por CDN.
- **Bootstrap Icons 1.11.3** para la iconografía.
- **Plus Jakarta Sans** como tipografía, cargada desde Google Fonts.
- **CSS con variables** para los temas; sin preprocesadores.
- **JavaScript vanilla** para las interacciones.
- **SVG + CSS** para las gráficas: no se añade ninguna librería de charting.
- **`viewBox` igual al tamaño real del contenedor**: las etiquetas de los ejes mantienen
  11 px reales en cualquier pantalla, sin encogerse al escalar el SVG.
- **`ResizeObserver`** sobre la gráfica: se redibuja al plegar el sidebar o cambiar el ancho.
- **`layout.js`** inyecta navbar y sidebar en todas las páginas para no duplicar HTML.
- **`index.html` en la raíz** para que las rutas del sidebar coincidan con
  `front/paginas/...`.

## 5. Cómo probarlo

El mockup es estático y no necesita el backend. Basta con servir la raíz del proyecto:

```powershell
python -m http.server 5500
```

Y abrir `http://localhost:5500/index.html`.

Para el backend, cuando se conecte la API:

```powershell
cd back/json-server-root
.\servidor-jwt.bat
```

## 6. Próximos pasos recomendados

1. **Autenticación real:** implementar login/logout con `json-server-auth` y JWT,
   proteger las páginas y mostrar el usuario autenticado en la navbar.
2. **Modelo de datos:** añadir a `db.json` las entidades `quejas`, `categorias`,
   `historial` y ampliar `users` con nombre, rol, avatar y estado.
3. **Módulo de quejas:** listado real con búsqueda, filtros, ordenación, paginación,
   detalle, creación y edición.
4. **Usuarios:** CRUD de cuentas, roles y permisos, con validaciones.
5. **Papelera:** borrado lógico, restauración y eliminación definitiva.
6. **Mi perfil:** consulta y edición de datos, cambio de contraseña y avatar.
7. **Dashboard real:** sustituir los datos de ejemplo por llamadas a la API, con estados
   de carga, vacío y error.
8. **Notificaciones:** conectar la campana con actividad real y marcar como leídas.
9. **Calidad:** auditoría de accesibilidad, revisión de contraste, pruebas en navegadores
   y validación de HTML/CSS.
10. **Componentización:** extraer tarjetas, tabla, gráficas y chips a componentes
    reutilizables si el proyecto crece.
