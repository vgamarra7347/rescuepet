require('dotenv').config();
require('dns').setServers(['1.1.1.1', '8.8.8.8']);
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'Bienvenido a RescuePet' });
});

app.use('/rescates', require('./routes/rescates.routes'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(process.env.PORT, () => console.log('Servidor encendido'));
  })
  .catch((error) => {
    console.log(error.message);
  });