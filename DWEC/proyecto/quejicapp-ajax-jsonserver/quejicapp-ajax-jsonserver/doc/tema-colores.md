# Tema de colores de Quejicapp

**Última actualización:** 27 de noviembre de 2026  
**Versión del mockup:** v0.1  
**Archivos implicados:** `front/css/tema.css`, `front/css/estilos.css`, `front/js/tema.js`

## 1. Concepto

La paleta sigue el concepto **“Claridad y confianza”**: superficies limpias, un índigo
como color de marca y acentos semánticos para los estados de una queja. El objetivo es
que la interfaz resulte moderna, legible y tranquila, tanto en escritorio como en móvil.

- **Marca:** índigo `#4F46E5`.
- **Acento:** violeta `#8B5CF6` para degradados y elementos secundarios.
- **Estados:** ámbar (pendiente), azul (en proceso), esmeralda (resuelta) y rosa (alta).
- **Superficies:** blanco puro en claro y azul noche en oscuro.

## 2. Tema claro

| Token | Hex | Uso |
| --- | --- | --- |
| `--qc-bg` | `#F5F7FB` | Fondo general de la aplicación |
| `--qc-surface` | `#FFFFFF` | Tarjetas, navbar y sidebar |
| `--qc-surface-2` | `#EEF2F9` | Fondos suaves, inputs, hover |
| `--qc-surface-3` | `#E6EBF4` | Superficies elevadas secundarias |
| `--qc-text` | `#0F172A` | Texto principal |
| `--qc-text-soft` | `#334155` | Texto secundario |
| `--qc-muted` | `#64748B` | Texto atenuado, metadatos |
| `--qc-border` | `#E2E8F0` | Bordes y separadores |
| `--qc-border-strong` | `#CBD5E1` | Bordes en hover |
| `--qc-primary` | `#4F46E5` | Marca, enlaces, botón principal |
| `--qc-primary-hover` | `#4338CA` | Estado hover del primario |
| `--qc-primary-soft` | `#EEF0FF` | Fondo activo del menú y chips |
| `--qc-violet` | `#8B5CF6` | Degradados y acentos |
| `--qc-accent` | `#F59E0B` | Pendiente / advertencia |
| `--qc-info` | `#0EA5E9` | En proceso / información |
| `--qc-success` | `#10B981` | Resuelta / éxito |
| `--qc-danger` | `#EF4444` | Prioridad alta / errores |

## 3. Tema oscuro

| Token | Hex | Uso |
| --- | --- | --- |
| `--qc-bg` | `#0B1020` | Fondo general |
| `--qc-surface` | `#121A2E` | Tarjetas, navbar y sidebar |
| `--qc-surface-2` | `#182238` | Fondos suaves, inputs, hover |
| `--qc-surface-3` | `#1F2B45` | Superficies elevadas secundarias |
| `--qc-text` | `#E8EDF7` | Texto principal |
| `--qc-text-soft` | `#C3CEE2` | Texto secundario |
| `--qc-muted` | `#94A3B8` | Texto atenuado, metadatos |
| `--qc-border` | `#243049` | Bordes y separadores |
| `--qc-border-strong` | `#33415E` | Bordes en hover |
| `--qc-primary` | `#818CF8` | Marca, enlaces, botón principal |
| `--qc-primary-hover` | `#A5B4FC` | Estado hover del primario |
| `--qc-primary-soft` | `#1E2547` | Fondo activo del menú y chips |
| `--qc-violet` | `#A78BFA` | Degradados y acentos |
| `--qc-accent` | `#FBBF24` | Pendiente / advertencia |
| `--qc-info` | `#38BDF8` | En proceso / información |
| `--qc-success` | `#34D399` | Resuelta / éxito |
| `--qc-danger` | `#FB7185` | Prioridad alta / errores |

## 4. Colores semánticos de texto

Los chips y etiquetas usan variantes de texto con contraste suficiente sobre su fondo
suave. Se definen por tema:

| Token | Claro | Oscuro |
| --- | --- | --- |
| `--qc-warning-fg` | `#B45309` | `#FBBF24` |
| `--qc-info-fg` | `#0369A1` | `#7DD3FC` |
| `--qc-success-fg` | `#047857` | `#6EE7B7` |
| `--qc-danger-fg` | `#B91C1C` | `#FDA4AF` |

## 5. Tipografía

- **Familia:** `Plus Jakarta Sans` (Google Fonts), con fallback a la pila del sistema.
- **Pesos:** 400, 500, 600, 700 y 800.
- **Escala principal:**
  - Título de página: `clamp(1.55rem, 2.4vw, 2.1rem)`.
  - Título de tarjeta: `1rem`.
  - Texto base: `0.95rem`.
  - Texto secundario: `0.76rem` – `0.88rem`.
  - Metadatos y etiquetas: `0.64rem` – `0.72rem`.
- **Tracking:** negativo en titulares (`-0.03em` a `-0.045em`) para un aire editorial.

## 6. Radios, sombras y movimiento

| Token | Valor |
| --- | --- |
| `--qc-radius-xs` | `10px` |
| `--qc-radius-sm` | `12px` |
| `--qc-radius-md` | `16px` |
| `--qc-radius-lg` | `20px` |
| `--qc-radius-xl` | `26px` |
| `--qc-radius-pill` | `999px` |
| `--qc-shadow-sm` | Sombra suave de tarjetas |
| `--qc-shadow-md` | Sombra de hover y tarjetas destacadas |
| `--qc-shadow-lg` | Sombra de dropdowns y sidebar móvil |
| `--qc-ring` | Anillo de foco accesible |

La transición estándar es `200ms cubic-bezier(0.4, 0, 0.2, 1)`. Se respeta
`prefers-reduced-motion` desactivando animaciones y transiciones.

## 7. Cómo se aplica el tema

1. `front/js/tema.js` se carga en el `<head>` y decide el tema **antes del primer
   pintado** para evitar el destello blanco.
2. El tema se guarda en `localStorage` con la clave `qc-theme` (`light` o `dark`).
3. Si no hay preferencia guardada, se usa `prefers-color-scheme`.
4. El atributo `data-bs-theme` del `<html>` activa los tokens y los componentes de
   Bootstrap 5.3; `data-qc-theme` se mantiene como referencia propia.
5. El cambio se puede hacer desde el botón sol/luna de la navbar o desde el menú del
   usuario. Ambos controles comparten el atributo `data-theme-toggle`.

## 8. Uso en CSS

```css
.mi-componente {
  background: var(--qc-surface);
  color: var(--qc-text);
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-md);
  box-shadow: var(--qc-shadow-sm);
}
```

Para estados:

```css
.mi-estado-pendiente {
  color: var(--qc-warning-fg);
  background: color-mix(in srgb, var(--qc-accent) 16%, transparent);
}
```

## 9. Accesibilidad

- Se busca contraste **AA** en texto principal, secundario y chips.
- Los estados no dependen solo del color: incluyen texto y, en el caso de los chips,
  un punto de color.
- Todos los controles tienen `aria-label`, foco visible y navegación por teclado.
- El sidebar móvil se cierra con `Esc`, con el botón de cierre y con el fondo oscurecido.

## 10. Referencias visuales

Las capturas reales del mockup están en `doc/mockups/`:

- `render-claro.png` — dashboard en escritorio, tema claro.
- `render-oscuro.png` — dashboard en escritorio, tema oscuro.
- `render-tablet.png` — vista de tablet (1024 px) con sidebar de iconos.
- `render-movil.png` — dashboard en móvil, tema claro.
- `render-movil-oscuro.png` — dashboard en móvil, tema oscuro.
- `render-movil-menu.png` — sidebar móvil desplegado.
- `render-placeholder.png` — página de módulo implementado en escritorio.
- `render-placeholder-movil.png` — página de módulo implementado en móvil.

## 11. Gráficas y tipografía escalada

Las gráficas son SVG con `viewBox` igual al tamaño real en píxeles del contenedor.
Así las etiquetas de los ejes conservan su tamaño de 11 px reales en cualquier
pantalla, en lugar de encogerse al escalar el dibujo. La altura del SVG se controla con
`height: clamp(190px, 22vw, 270px)` y el gráfico se redibuja al cambiar de periodo, al
redimensionar la ventana y al plegar o desplegar el sidebar (`ResizeObserver`).
