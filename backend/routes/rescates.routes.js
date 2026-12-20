const express = require('express');
const rescates = require('../controllers/rescates.controller');

const router = express.Router();

router.get('/', rescates.listar);
router.post('/', rescates.crear);

module.exports = router;