const supplierService = require('../services/supplierService');

// ດຶງຂໍ້ມູນຜູ້ສະໜອງທັງໝົດ
const getAllSuppliers = async (req, res) => {
    try {
        const items = await supplierService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງຂໍ້ມູນຜູ້ສະໜອງຕາມ ID
const getSupplierById = async (req, res) => {
    try {
        const item = await supplierService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Supplier not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ສ້າງຜູ້ສະໜອງໃໝ່
const createSupplier = async (req, res) => {
    try {
        const { id_pk, name, surname, gender, tel, address, image, email, password, status } = req.body;

        // ກວດສອບຂໍ້ມູນທີ່ຈຳເປັນ
        if (!id_pk || !name || !surname || !tel || !address || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const item = await supplierService.create({
            id_pk, name, surname, gender, tel, address, image, email, password, status
        });
        
        // ບໍ່ສົ່ງ password ກັບໄປ
        const { password: _, ...supplierWithoutPassword } = item;
        res.status(201).json(supplierWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ອັບເດດຂໍ້ມູນຜູ້ສະໜອງ
const updateSupplier = async (req, res) => {
    try {
        const { name, surname, gender, tel, address, image, email, password, status } = req.body;
        const item = await supplierService.update(req.params.id, {
            name, surname, gender, tel, address, image, email, password, status
        });
        
        // ບໍ່ສົ່ງ password ກັບໄປ
        const { password: _, ...supplierWithoutPassword } = item;
        res.json(supplierWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ລຶບຂໍ້ມູນຜູ້ສະໜອງ
const deleteSupplier = async (req, res) => {
    try {
        await supplierService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllSuppliers,
    getSupplierById,
    createSupplier,
    updateSupplier,
    deleteSupplier
};