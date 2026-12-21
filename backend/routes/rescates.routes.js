const express = require('express');
const rescates = require('../controllers/rescates.controller');

const router = express.Router();

router.get('/', rescates.listar);
router.post('/', rescates.crear);
router.get('/:id', rescates.obtener);
router.put('/:id', rescates.actualizar);
router.delete('/:id', rescates.eliminar);

module.exports = router;