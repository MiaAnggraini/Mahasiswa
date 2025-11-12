const express = require('express');
const router = express.Router();
const mahasiwaController = require('../controllers/mahasiwaController');

router.post('/', mahasiwaController.createMahasiwa);
router.get('/', mahasiwaController.getAllMahasiwa);
router.get('/:id', mahasiwaController.getMahasiwaById);
router.put('/:id', mahasiwaController.updateMahasiwa);
router.delete('/:id', mahasiwaController.deleteMahasiwa);

module.exports = router;