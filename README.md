# RescuePet

## Sistema de Gestión de Rescate y Adopción Animal

### Descripción del proyecto
RescuePet es un sistema diseñado para organizar los procesos de rescate, atención veterinaria y adopción de animales. Permite registrar casos, clasificar especies, asignar responsables y realizar el seguimiento del estado de cada animal.

### Objetivo
Diseñar un sistema que facilite la gestión de rescates y adopciones mediante el registro organizado de animales y la coordinación entre administradores, voluntarios, veterinarios y ciudadanos.

### Actores principales
- **Administrador:** gestiona los casos y organiza las actividades del refugio.
- **Veterinario:** registra tratamientos y consulta el historial de los animales.
- **Voluntario:** participa en las actividades de rescate y seguimiento.
- **Ciudadano o reportante:** informa sobre animales que necesitan ayuda y consulta los animales disponibles para adopción.

### Documentación
- `ANALISIS.md`: contiene la descripción del problema, los actores y los requerimientos del sistema.
- `diagrama1_rescuepet`: contiene el diagrama UML de casos de uso.

### Estado del proyecto
El proyecto cuenta con las fases de análisis, diseño de patrones, maquetación estructural en HTML5 puro y la librería de componentes UI (Design System) completadas en la rama `develop`.

"MAQUETACION.md": detalla la estructura semántica HTML5 de las vistas principales (`index.html`, `reportar.html`, `rescates.html`).

### Design System (UI Kit)
La carpeta `ui-kit/` contiene la librería de componentes visuales de RescuePet escrita en CSS3 puro:
- `ui-kit/style.css`: variables de color, tipografía y espaciado, y los componentes (botones, formularios, tarjetas, badges y alertas).
- `ui-kit/index.html`: página de demostración con cada componente.
- `ui-kit/README.md`: guía básica de uso.

### Diseño responsivo (Actividad 6)
Las tres vistas del sistema ya usan el UI Kit y un layout adaptable. Cada página enlaza dos hojas de estilo en este orden:
- `ui-kit/style.css`: componentes del Design System (botones, campos, tarjetas, badges y alertas).
- `css/layout.css`: estructura de las páginas con CSS Grid y Flexbox, y los puntos de ruptura.

| Ancho | Qué cambia |
|---|---|
| 1024 px o más | Panel de inicio en 3 columnas, formulario con guía lateral, tabla completa |
| 768 a 1023 px | Panel en 2 columnas, la guía del formulario pasa debajo |
| Menos de 768 px | Menú vertical, todo en una columna, formulario y tabla al 100% del ancho (cada fila de la tabla se muestra como un bloque) |
| Menos de 480 px | Menos relleno lateral y botones del formulario a todo el ancho |

Rama de trabajo: `feature/responsive-layout`, creada desde `develop`.
