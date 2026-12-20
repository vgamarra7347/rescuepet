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