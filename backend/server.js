require('dotenv').config();
const dns = require('dns');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// En mi laptop con Windows, Node no resolvía la cadena mongodb+srv (Actividad 8).
// En Render el servidor corre en Linux y usa el DNS de la plataforma.
if (process.platform === 'win32') {
  dns.setServers(['1.1.1.1', '8.8.8.8']);
}

const app = express();
const PORT = process.env.PORT || 3000;

// Orígenes que pueden llamar a la API: el frontend en Vercel y el de desarrollo
const origenes = (process.env.CORS_ORIGINS || 'http://localhost:4200')
  .split(',')
  .map((origen) => origen.trim());

app.use(cors({ origin: origenes }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'Bienvenido a RescuePet' });
});

app.use('/rescates', require('./routes/rescates.routes'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => console.log(`Servidor encendido en el puerto ${PORT}`));
  })
  .catch((error) => {
    console.log(error.message);
  });
