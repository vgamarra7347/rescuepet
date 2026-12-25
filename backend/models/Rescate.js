const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  categoria: { type: String, required: true, enum: ['Perro', 'Gato', 'Silvestre'] },
  descripcion: { type: String, required: true },
  ubicacion: { type: String, trim: true },
  urgencia: { type: String, required: true, enum: ['Alta', 'Media', 'Baja'] },
  estado: { type: String, required: true, enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'] },
});

module.exports = mongoose.model('Rescate', rescateSchema);