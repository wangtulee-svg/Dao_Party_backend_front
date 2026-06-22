const express = require('express');
const router = express.Router();
const {
    getAllZones,
    getZoneById,
    createZone,
    updateZone,
    deleteZone,
    getNextZoneId
} = require('../controllers/zoneController');

// ເສັ້ນທາງຕ່າງໆ
router.get('/', getAllZones);
router.get('/next-id', getNextZoneId);
router.get('/:id', getZoneById);
router.post('/', createZone);
router.put('/:id', updateZone);
router.delete('/:id', deleteZone);

module.exports = router;