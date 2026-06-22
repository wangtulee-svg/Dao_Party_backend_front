// orderSeparate old:

const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// GET ທັງໝົດ (ພ້ອມຂໍ້ມູນທີ່ກ່ຽວຂ້ອງ)
router.get('/', async (req, res) => {
  try {
    const items = await prisma.order.findMany({
      include: {
        customer: true,
        employee: true,
        orderFoodDetails: {
          include: { food: true }
        },
        orderTableDetails: {
          include: { table: {
            include: { zone: true }
          } }
        }
      }
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ຕາມ ID
router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.order.findUnique({
      where: { id_pk: req.params.id },
      include: {
        customer: true,
        employee: true,
        orderFoodDetails: {
          include: { food: true }
        },
        orderTableDetails: {
          include: { table: {
            include: { zone: true }
          } }
        }
      }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST ເພີ່ມໃໝ່ (ພ້ອມລາຍລະອຽດອາຫານ ແລະ ໂຕະ)
router.post('/', async (req, res) => {
  try {
    const { 
      id_pk, orderDate, totalPrice, status, paymentReceipt, 
      foodQuantity, number_of_guests, customerId, employeeId,
      foodDetails, tableDetails 
    } = req.body;
    
    const item = await prisma.order.create({
      data: {
        id_pk,
        orderDate: new Date(orderDate),
        totalPrice,
        status,
        paymentReceipt,
        foodQuantity,
        number_of_guests,
        customerId,
        employeeId,
        orderFoodDetails: foodDetails ? {
          create: foodDetails.map(detail => ({
            id_pk: detail.id_pk,
            name: detail.name,
            quantity: detail.quantity,
            price: detail.price,
            foodId: detail.foodId
          }))
        } : undefined,
        orderTableDetails: tableDetails ? {
          create: tableDetails.map(detail => ({
            id_pk: detail.id_pk,
            tableId: detail.tableId
          }))
        } : undefined
      },
      include: {
        orderFoodDetails: true,
        orderTableDetails: true
      }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT ແກ້ໄຂສະຖານະ
router.put('/:id', async (req, res) => {
  try {
    const { status, paymentReceipt, totalPrice } = req.body;
    const item = await prisma.order.update({
      where: { id_pk: req.params.id },
      data: { 
        status, 
        paymentReceipt,
        totalPrice
      }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE ລຶບ
router.delete('/:id', async (req, res) => {
  try {
    // ລຶບລາຍລະອຽດອາຫານ ແລະ ໂຕະກ່ອນ
    await prisma.orderFoodDetail.deleteMany({
      where: { orderId: req.params.id }
    });
    await prisma.orderTableDetail.deleteMany({
      where: { orderId: req.params.id }
    });
    // ຈາກນັ້ນລຶບ order
    await prisma.order.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;