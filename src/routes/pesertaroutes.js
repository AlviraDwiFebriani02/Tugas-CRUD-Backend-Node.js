const express = require('express');
const router = express.Router();
const pesertaController = require('../controllers/pesertacontroller');
router.get('/', pesertaController.getAllPeserta);
router.get('/:id', pesertaController.getPesertaById);
router.post('/', pesertaController.createPeserta);
router.put('/:id', pesertaController.updatePeserta);
router.delete('/:id', pesertaController.deletePeserta);
module.exports = router;