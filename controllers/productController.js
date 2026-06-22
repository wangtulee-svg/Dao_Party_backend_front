const productService = require('../services/productService');
const generateId = require('../utils/generateId');

// ດຶງຂໍ້ມູນສິນຄ້າທັງໝົດ
const getAllProducts = async (req, res) => {
    try {
        const items = await productService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງຂໍ້ມູນສິນຄ້າຕາມ ID
const getProductById = async (req, res) => {
    try {
        const item = await productService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງ ID ຕໍ່ໄປທີ່ຈະຖືກສ້າງ
const getNextProductId = async (req, res) => {
    try {
        const nextId = await generateId('PROD', 'product', 'id_pk');
        res.json({ nextId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ສ້າງສິນຄ້າໃໝ່ (ບໍ່ຕ້ອງສົ່ງ id_pk ມາ)
const createProduct = async (req, res) => {
    try {
        const { name, quantity, importDate, price, status, description, image, productTypeId } = req.body;
        
        // ກວດສອບຂໍ້ມູນທີ່ຈຳເປັນ
        if (!name || !quantity || !importDate || !price || !status || !productTypeId) {
            return res.status(400).json({ error: 'Missing required fields: name, quantity, importDate, price, status, productTypeId are required' });
        }
        
        const item = await productService.create({
            name, quantity, importDate, price, status, description, image, productTypeId
        });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ອັບເດດຂໍ້ມູນສິນຄ້າ
const updateProduct = async (req, res) => {
    try {
        const { name, quantity, importDate, price, status, description, image, productTypeId } = req.body;

        if (!name || !quantity || !importDate || !price || !status || !productTypeId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const item = await productService.update(req.params.id, {
            name, quantity, importDate, price, status, description, image, productTypeId
        });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ລຶບຂໍ້ມູນສິນຄ້າ
const deleteProduct = async (req, res) => {
    try {
        await productService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    getNextProductId,
    createProduct,
    updateProduct,
    deleteProduct
};