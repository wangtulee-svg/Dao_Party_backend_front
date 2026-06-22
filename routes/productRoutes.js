const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    getNextProductId,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

// ເສັ້ນທາງຕ່າງໆ (ຕ້ອງວາງ /next-id ກ່ອນ /:id)
router.get('/', getAllProducts);
router.get('/next-id', getNextProductId);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;