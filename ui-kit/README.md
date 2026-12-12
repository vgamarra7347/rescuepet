# RescuePet UI

Design System de **RescuePet**, el Sistema de Gestión de Rescate y Adopción Animal. Librería de componentes de interfaz escrita en CSS3 puro, sin Bootstrap, Tailwind ni ninguna otra dependencia. Es la base visual que usarán las vistas `index.html`, `reportar.html` y `rescates.html` maquetadas en la Actividad 3.

Asignatura: Desarrollo de Sistemas Informáticos · Universidad Técnica de Manabí
Actividad 5, Unidad 3 · Rama de trabajo: `feature/ui-kit` (creada desde `develop`)

## Archivos

| Archivo | Contenido |
|---|---|
| `ui-kit/style.css` | Variables del sistema, reset, tipografía y todos los componentes |
| `ui-kit/index.html` | Página de demostración con cada componente aplicado a casos de RescuePet |
| `ui-kit/README.md` | Esta guía de uso |

## Cómo verlo

1. Descargue o clone el repositorio.
2. Abra `ui-kit/index.html` en cualquier navegador actual (Chrome, Edge, Firefox o Safari).

No necesita servidor ni instalación.

## Cómo usarlo en las vistas de RescuePet

Desde las páginas de la raíz del proyecto (`index.html`, `reportar.html`, `rescates.html`), enlace la hoja de estilos dentro de `<head>`:

```html
<link rel="stylesheet" href="ui-kit/style.css">
```

Desde ese momento puede usar cualquiera de las clases descritas abajo.

## 1. Variables (`:root`)

Todos los valores del sistema viven en `:root`. Para cambiar un color en todo el sistema se edita una sola línea.

| Variable | Uso |
|---|---|
| `--color-primary` | Acción principal, enlaces, foco |
| `--color-secondary` | Acciones secundarias (asignar, adoptar) |
| `--color-success` | Casos resueltos, adopciones |
| `--color-warning` | Urgencia media, avisos |
| `--color-danger` | Urgencia alta, errores, eliminar |
| `--color-info` | Mensajes informativos, caso reportado |
| `--fs-xs` a `--fs-2xl` | Escala tipográfica (relación 1.25) |
| `--space-1` a `--space-20` | Espaciado en múltiplos de 4px |
| `--radius-sm`, `--radius-md`, `--radius-lg` | Bordes redondeados |
| `--shadow-sm`, `--shadow-md`, `--shadow-lg` | Sombras |

Ejemplo para usarlas en un estilo propio:

```css
.mi-panel {
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background-color: var(--color-surface);
}
```

## 2. Botones

Clase base `.btn` más un modificador.

```html
<button class="btn btn-primary">Registrar rescate</button>
<button class="btn btn-secondary">Asignar voluntario</button>
<button class="btn btn-danger">Eliminar caso</button>
<button class="btn btn-outline">Ver historial</button>
<button class="btn btn-ghost">Cancelar</button>
```

Tamaños: `.btn-sm`, `.btn-lg` y `.btn-block` (ancho completo).
Estados incluidos: `:hover`, `:focus-visible` (anillo al navegar con teclado), `:active` y `:disabled`.

## 3. Formularios

`.form-control` sirve para `input`, `select` y `textarea`.

```html
<div class="form-group">
  <label class="form-label" for="especie">Especie <span class="required">*</span></label>
  <select class="form-control" id="especie">
    <option>Perro</option>
    <option>Gato</option>
  </select>
  <p class="form-help">Texto de ayuda opcional.</p>
</div>
```

- Al enfocar un campo aparece un sombreado de color y su etiqueta cambia de color.
- Campo con error: agregue `aria-invalid="true"` (o la clase `.is-invalid`) y un `<p class="form-error">`.
- `.form-row` coloca dos campos en la misma fila; en móvil pasan a una columna.
- `.form-check` para casillas y botones de opción.

## 4. Tarjetas de animales

```html
<article class="card">
  <div class="card-media">
    <div class="card-badges cluster">
      <span class="badge badge-baja">Urgencia baja</span>
    </div>
    <!-- foto o ilustración -->
  </div>
  <div class="card-body">
    <h3 class="card-title">Lucero</h3>
    <p class="card-subtitle">Perro mestizo · CASO-2026-0139</p>
    <dl class="card-facts">
      <div><dt>Edad</dt><dd>5 años</dd></div>
      <div><dt>Sexo</dt><dd>Macho</dd></div>
    </dl>
    <p class="card-text">Descripción breve.</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-secondary">Iniciar adopción</button>
  </div>
</article>
```

Variantes: `.card-horizontal` (imagen a un lado, para el caso destacado), `.card-urgent` (borde rojo) y para la zona de imagen `.is-cat` o `.is-adopted`.

## 5. Badges

```html
<span class="badge badge-alta">Alta</span>
<span class="badge badge-media">Media</span>
<span class="badge badge-baja">Baja</span>
```

Estados del caso: `.badge-reportado`, `.badge-en-rescate`, `.badge-veterinaria`, `.badge-refugio`, `.badge-adoptado`.
Agregue `.badge-outline` para la versión de contorno.

## 6. Alertas

```html
<div class="alert alert-danger" role="alert">
  <svg class="alert-icon">...</svg>
  <div>
    <p class="alert-title">Caso sin equipo asignado</p>
    <p class="alert-text">Detalle del aviso.</p>
  </div>
  <button class="alert-close" aria-label="Cerrar alerta">...</button>
</div>
```

Variantes: `.alert-success`, `.alert-warning`, `.alert-danger`. Sin modificador es informativa.
Use `role="alert"` solo en mensajes críticos y `role="status"` en el resto.

## Agregar una variante nueva

Los componentes leen sus colores desde variables locales, así que una variante nueva solo necesita esas variables:

```css
.btn-success {
  --btn-bg: var(--color-success);
  --btn-bg-hover: var(--color-success-strong);
  --btn-fg: var(--color-on-primary);
  --btn-border: var(--color-success);
}
```

## Responsive

| Ancho | Cambio |
|---|---|
| ≤ 1024px | El índice lateral pasa a barra horizontal |
| ≤ 720px | Formularios y tarjeta horizontal en una columna |
| ≤ 480px | Menos relleno; botones del formulario a ancho completo |

## Accesibilidad

- Contraste de texto AA (4.5:1 o más) en todos los componentes; bordes de campos con 3:1.
- Anillo de foco visible con teclado (`:focus-visible`).
- Altura mínima de 44px en botones y campos para uso táctil.
- Los badges llevan un punto además del texto: la información no depende solo del color.
- `prefers-reduced-motion` desactiva animaciones; `forced-colors` mantiene bordes visibles en alto contraste.

## Control de versiones

Flujo Gitflow: la rama `feature/ui-kit` se creó desde `develop`, igual que `feature/maquetacion-html` en la Actividad 3. Los archivos se suben desde la terminal con `git add`, `git commit` y `git push`, y la rama se fusiona a `develop` con `git merge --no-ff`.

Repositorio: https://github.com/vgamarra7347/rescuepet
