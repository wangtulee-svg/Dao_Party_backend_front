const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');
const { authMiddleware } = require('../middlewares/authMiddleware');

// ສ້າງຄຳສັ່ງຈອງໃໝ່
router.post('/create-order', authMiddleware, async (req, res) => {
    try {
        const { customerId, employeeId, items, tableIds, number_of_guests } = req.body;
        
        // ຄຳນວນລາຄາລວມ
        let totalPrice = 0;
        const foodDetails = [];
        
        for (const item of items) {
            const food = await prisma.food.findUnique({
                where: { id_pk: item.foodId }
            });
            if (food) {
                const itemTotal = food.price * item.quantity;
                totalPrice += itemTotal;
                foodDetails.push({
                    id_pk: `OFD${Date.now()}${Math.random()}`,
                    name: food.name,
                    quantity: item.quantity,
                    price: food.price,
                    foodId: item.foodId
                });
            }
        }
        
        // ສ້າງ order
        const order = await prisma.order.create({
            data: {
                id_pk: `ORD${Date.now()}`,
                orderDate: new Date(),
                totalPrice: totalPrice,
                status: 'pending',
                foodQuantity: items.length,
                number_of_guests: number_of_guests || 1,
                customerId: customerId,
                employeeId: employeeId,
                orderFoodDetails: {
                    create: foodDetails
                },
                orderTableDetails: tableIds ? {
                    create: tableIds.map(tableId => ({
                        id_pk: `OTD${Date.now()}${Math.random()}`,
                        tableId: tableId
                    }))
                } : undefined
            },
            include: {
                orderFoodDetails: { include: { food: true } },
                orderTableDetails: { include: { table: true } }
            }
        });
        
        res.status(201).json({ success: true, order });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ດຶງຂໍ້ມູນຄຳສັ່ງຈອງຂອງລູກຄ້າ
router.get('/my-orders/:customerId', authMiddleware, async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            where: { customerId: req.params.customerId },
            include: {
                orderFoodDetails: { include: { food: true } },
                orderTableDetails: { include: { table: true } }
            },
            orderBy: { orderDate: 'desc' }
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ອັບເດດສະຖານະຄຳສັ່ງຈອງ
router.put('/update-status/:orderId', authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;
        const order = await prisma.order.update({
            where: { id_pk: req.params.orderId },
            data: { status }
        });
        res.json({ success: true, order });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;