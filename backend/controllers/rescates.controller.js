const Rescate = require('../models/Rescate');

// GET /rescates: lista todos los casos
exports.listar = async (req, res) => {
  const rescates = await Rescate.find();
  res.status(200).json(rescates);
};

// POST /rescates: registra un caso nuevo
exports.crear = async (req, res) => {
  try {
    const rescate = await Rescate.create(req.body);
    res.status(201).json(rescate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET /rescates/:id: busca un caso
exports.obtener = async (req, res) => {
  try {
    const rescate = await Rescate.findById(req.params.id);
    if (!rescate) {
      return res.status(404).json({ error: 'Rescate no encontrado' });
    }
    res.status(200).json(rescate);
  } catch (error) {
    res.status(400).json({ error: 'El id no es válido' });
  }
};

// PUT /rescates/:id: actualiza un caso
exports.actualizar = async (req, res) => {
  try {
    const rescate = await Rescate.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
    if (!rescate) {
      return res.status(404).json({ error: 'Rescate no encontrado' });
    }
    res.status(200).json(rescate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE /rescates/:id: elimina un caso
exports.eliminar = async (req, res) => {
  try {
    const rescate = await Rescate.findByIdAndDelete(req.params.id);
    if (!rescate) {
      return res.status(404).json({ error: 'Rescate no encontrado' });
    }
    res.status(200).json({ mensaje: 'El caso de rescate fue eliminado' });
  } catch (error) {
    res.status(400).json({ error: 'El id no es válido' });
  }
};