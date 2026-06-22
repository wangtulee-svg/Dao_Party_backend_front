const foodService = require('../services/foodService');
const generateId = require('../utils/generateId');

// ດຶງຂໍ້ມູນອາຫານທັງໝົດ
const getAllFoods = async (req, res) => {
    try {
        const items = await foodService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງຂໍ້ມູນອາຫານຕາມ ID
const getFoodById = async (req, res) => {
    try {
        const item = await foodService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Food not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງ ID ຕໍ່ໄປທີ່ຈະຖືກສ້າງ
const getNextFoodId = async (req, res) => {
    try {
        const nextId = await generateId('FOOD', 'food', 'id_pk');
        res.json({ nextId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ສ້າງອາຫານໃໝ່ (ບໍ່ຕ້ອງສົ່ງ id_pk ມາ)
const createFood = async (req, res) => {
    try {
        const { name, price, image, status, foodTypeId } = req.body;

        if (!name || !price || !status || !foodTypeId) {
            return res.status(400).json({ error: 'Missing required fields: name, price, status, foodTypeId are required' });
        }

        const item = await foodService.create({
            name, price, image, status, foodTypeId
        });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ອັບເດດຂໍ້ມູນອາຫານ
const updateFood = async (req, res) => {
    try {
        const { name, price, image, status, foodTypeId } = req.body;

        if (!name || !price || !status || !foodTypeId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const item = await foodService.update(req.params.id, {
            name, price, image, status, foodTypeId
        });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ລຶບຂໍ້ມູນອາຫານ
const deleteFood = async (req, res) => {
    try {
        await foodService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllFoods,
    getFoodById,
    getNextFoodId,
    createFood,
    updateFood,
    deleteFood
};