const orderService = require('../services/orderService');
const generateId = require('../utils/generateId');

// ດຶງຂໍ້ມູນຄຳສັ່ງທັງໝົດ
const getAllOrders = async (req, res) => {
    try {
        const items = await orderService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງຂໍ້ມູນຄຳສັ່ງຕາມ ID
const getOrderById = async (req, res) => {
    try {
        const item = await orderService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ດຶງ ID ຕໍ່ໄປທີ່ຈະຖືກສ້າງ
const getNextOrderId = async (req, res) => {
    try {
        const nextId = await generateId('ORD', 'order', 'id_pk');
        res.json({ nextId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ສ້າງຄຳສັ່ງໃໝ່ (ບໍ່ຕ້ອງສົ່ງ id_pk ມາ)
const createOrder = async (req, res) => {
    try {
        const { 
            orderDate, totalPrice, status, paymentReceipt, 
            foodQuantity, number_of_guests, customerId, employeeId,
            foodDetails, tableDetails 
        } = req.body;

        // ກວດສອບຂໍ້ມູນທີ່ຈຳເປັນ
        if (!orderDate || !customerId || !employeeId) {
            return res.status(400).json({ error: 'Missing required fields: orderDate, customerId, employeeId are required' });
        }

        const item = await orderService.create({
            orderDate, totalPrice, status, paymentReceipt,
            foodQuantity, number_of_guests, customerId, employeeId,
            foodDetails, tableDetails
        });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ອັບເດດສະຖານະຄຳສັ່ງ
const updateOrderStatus = async (req, res) => {
    try {
        const { status, paymentReceipt, totalPrice } = req.body;
        const item = await orderService.updateStatus(req.params.id, {
            status, paymentReceipt, totalPrice
        });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ລຶບຄຳສັ່ງ
const deleteOrder = async (req, res) => {
    try {
        await orderService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllOrders,
    getOrderById,
    getNextOrderId,
    createOrder,
    updateOrderStatus,
    deleteOrder
};