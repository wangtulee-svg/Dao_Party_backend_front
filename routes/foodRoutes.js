const express = require('express');
const router = express.Router();
const {
    getAllFoods,
    getFoodById,
    getNextFoodId,
    createFood,
    updateFood,
    deleteFood
} = require('../controllers/foodController');

// ເສັ້ນທາງຕ່າງໆ (ຕ້ອງວາງ /next-id ກ່ອນ /:id)
router.get('/', getAllFoods);
router.get('/next-id', getNextFoodId);
router.get('/:id', getFoodById);
router.post('/', createFood);
router.put('/:id', updateFood);
router.delete('/:id', deleteFood);

module.exports = router;