# RescuePet - Backend (API REST)

Servidor que guarda los rescates de animales en MongoDB y permite consultarlos, registrarlos, actualizarlos y eliminarlos.

## Tecnologías
- Node.js y Express
- MongoDB Atlas con Mongoose

## Estructura
- `models/`: define los campos de un rescate y sus reglas de validación.
- `controllers/`: funciones que listan, buscan, registran, actualizan y eliminan rescates.
- `routes/`: conecta cada método y ruta con su función del controlador.

## Variables de entorno
Copia `.env.example` con el nombre `.env` y completa tus datos.

| Variable | Descripción |
|---|---|
| `PORT` | Número de puerto local del servidor. |
| `MONGODB_URI` | Dirección de la base de datos en MongoDB Atlas. |

El archivo `.env` no se sube a GitHub porque contiene la contraseña de la base de datos.

## Cómo ejecutarlo
```
npm install
node server.js
```

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/rescates` | Lista todos los rescates |
| GET | `/rescates/:id` | Muestra un rescate |
| POST | `/rescates` | Registra un rescate |
| PUT | `/rescates/:id` | Actualiza un rescate |
| DELETE | `/rescates/:id` | Elimina un rescate |