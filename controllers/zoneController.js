const zoneService = require('../services/zoneService');
const generatedId = require('../utils/generateId');

// ດຶງຂໍ້ມູນໂຊນທັງໝົດ
const getAllZones = async (req, res) => {
    try {
        const items = await zoneService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງຂໍ້ມູນໂຊນຕາມ ID
const getZoneById = async (req, res) => {
    try {
        const item = await zoneService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Zone not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ສ້າງໂຊນໃໝ່ (ບໍ່ຕ້ອງສົ່ງ id_pk ມາ)
const createZone = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
        }

        const item = await zoneService.create({ name });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ອັບເດດຂໍ້ມູນໂຊນ
const updateZone = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
        }

        const item = await zoneService.update(req.params.id, { name });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ລຶບຂໍ້ມູນໂຊນ
const deleteZone = async (req, res) => {
    try {
        await zoneService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getNextZoneId = async (req, res) => {
    try {
        const nextId = await generatedId('ZONE', 'zone', 'id_pk');
        res.json({ nextId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllZones,
    getZoneById,
    createZone,
    updateZone,
    deleteZone,
    getNextZoneId
};