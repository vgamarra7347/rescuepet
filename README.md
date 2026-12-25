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

### API REST con MongoDB (Actividad 8)
La carpeta `backend/` tiene la API hecha con Node.js, Express y Mongoose. Guarda los casos en MongoDB Atlas y responde en las rutas `GET`, `POST`, `PUT` y `DELETE` de `/rescates`. Las instrucciones para ejecutarla están en `backend/README.md`.

### Proyecto final: integración full stack y despliegue (Actividad 9)
Las vistas estáticas pasaron a una aplicación de una sola página (SPA) hecha en Angular, dentro de la carpeta `frontend/`. Tiene tres componentes: el panel de inicio (Dashboard), el formulario para registrar o editar un caso y la lista de rescates. Los tres piden los datos a la API con llamadas HTTP asíncronas.

El sistema completo funciona en la nube y no depende de ningún servidor local:

| Parte | Servicio | Dirección |
|---|---|---|
| Frontend (Angular) | Vercel | https://rescuepet-vgamarra.vercel.app |
| Backend (API REST) | Render | https://rescuepet-api.onrender.com/rescates |
| Base de datos | MongoDB Atlas | Cluster `rescuepet`, colección `rescates` |

El navegador carga la SPA desde Vercel. La SPA llama a la API en Render, y la API lee y escribe en Atlas. Render solo acepta peticiones del dominio de Vercel, que se configura en la variable `CORS_ORIGINS`. La cadena de conexión a Atlas está en la variable `MONGODB_URI` de Render y no se sube al repositorio.

El plan gratuito de Render apaga el servidor después de 15 minutos sin uso. La primera petición después de ese tiempo puede tardar cerca de un minuto en responder.

Los pasos para cada despliegue están en `backend/README.md` (Render) y `frontend/README.md` (Vercel).

Rama de trabajo: `feature/frontend-spa`, creada desde `develop` y unida a `main` para publicar.
