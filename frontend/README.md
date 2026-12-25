# RescuePet - Frontend (SPA en Angular)

Aplicación de una sola página que consume la API REST del backend. Reemplaza a las vistas estáticas `index.html`, `reportar.html` y `rescates.html`, y usa los mismos estilos del UI Kit (Actividad 5) y del layout responsivo (Actividad 6).

## Tecnologías
- Angular 22 con componentes standalone y signals
- HttpClient para las peticiones a la API
- Formularios reactivos con validación
- Router con las rutas `/`, `/reportar`, `/rescates` y `/rescates/:id/editar`

## Estructura
```
src/
|-- index.html                  Íconos SVG de las actividades anteriores
|-- styles.css                  Ajustes propios de la SPA
|-- styles/
|   |-- ui-kit.css              Copia de ui-kit/style.css (Actividad 5)
|   `-- layout.css              Copia de css/layout.css (Actividad 6)
|-- environments/
|   |-- environment.ts          URL de la API en producción (Render)
|   `-- environment.development.ts   URL de la API local
`-- app/
    |-- app.ts / app.html       Cabecera, menú y pie
    |-- app.routes.ts           Rutas de la SPA
    |-- app.config.ts           HttpClient y Router
    |-- models/rescate.ts       Tipos y valores del modelo Rescate
    |-- services/rescates.service.ts   Peticiones GET, POST, PUT y DELETE
    `-- pages/
        |-- dashboard/          Panel de inicio
        |-- formulario/         Registrar y editar un caso
        `-- lista/              Tabla de rescates, filtro y eliminación
```

## Cómo ejecutarlo en la laptop
Con el backend encendido en `http://localhost:3000`:
```
npm install
npm start
```
La aplicación queda en `http://localhost:4200`.

## Despliegue en Vercel
| Campo | Valor |
|---|---|
| Root Directory | `frontend` |
| Framework Preset | Angular |
| Build Command | `npm run build` |
| Output Directory | `dist/rescuepet/browser` |

`vercel.json` redirige cualquier ruta a `index.html`, para que recargar `/rescates` no dé error 404. La URL del backend se cambia en `src/environments/environment.ts`.
