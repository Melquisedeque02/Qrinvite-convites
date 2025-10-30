const express = require('express');
const router = express.Router();
const convitesController = require('../controllers/convitesController');

// ✅ ROTA PARA VALIDAR CONVITE PELO QR CODE
router.get('/convites/:qrCode', convitesController.validarConvite);

// ✅ ROTA PARA MARCAR CONVITE COMO UTILIZADO
router.patch('/convites/:qrCode/utilizar', convitesController.utilizarConvite);


// POST /api/convites - Criar novo convite
router.post('/convites', convitesController.criarConvite);

// GET /api/convites/:qrCode - Validar convite
router.get('/convites/:qrCode', convitesController.validarConvite);

// PATCH /api/convites/:qrCode/utilizar - Marcar como utilizado
router.patch('/convites/:qrCode/utilizar', convitesController.utilizarConvite);

// PATCH /api/convites/:qrCode/status - Atualizar status
router.patch('/convites/:qrCode/status', convitesController.atualizarStatus);

// DELETE /api/convites/:id - Deletar convite
router.delete('/convites/:id', convitesController.deletarConvite);

module.exports = router;