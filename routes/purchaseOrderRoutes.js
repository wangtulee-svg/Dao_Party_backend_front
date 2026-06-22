const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// GET ທັງໝົດ (ພ້ອມຂໍ້ມູນທີ່ກ່ຽວຂ້ອງ)
router.get('/', async (req, res) => {
  try {
    const items = await prisma.purchaseOrder.findMany({
      include: {
        supplier: true,
        employee: true,
        purchaseOrderDetails: {
          include: { product: true }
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
    const item = await prisma.purchaseOrder.findUnique({
      where: { id_pk: req.params.id },
      include: {
        supplier: true,
        employee: true,
        purchaseOrderDetails: {
          include: { product: true }
        }
      }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST ເພີ່ມໃໝ່ (ພ້ອມລາຍລະອຽດສິນຄ້າ)
router.post('/', async (req, res) => {
  try {
    const { id_pk, orderDate, totalPrice, description, status, supplierId, employeeId, details } = req.body;
    
    const item = await prisma.purchaseOrder.create({
      data: {
        id_pk,
        orderDate: new Date(orderDate),
        totalPrice,
        description,
        status,
        supplierId,
        employeeId,
        purchaseOrderDetails: details ? {
          create: details.map(detail => ({
            id_pk: detail.id_pk,
            quantity: detail.quantity,
            price: detail.price,
            productId: detail.productId
          }))
        } : undefined
      },
      include: {
        purchaseOrderDetails: true
      }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT ແກ້ໄຂ
router.put('/:id', async (req, res) => {
  try {
    const { orderDate, totalPrice, description, status, supplierId, employeeId } = req.body;
    const item = await prisma.purchaseOrder.update({
      where: { id_pk: req.params.id },
      data: {
        orderDate: orderDate ? new Date(orderDate) : undefined,
        totalPrice,
        description,
        status,
        supplierId,
        employeeId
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
    // ລຶບລາຍລະອຽດກ່ອນ
    await prisma.purchaseOrderDetail.deleteMany({
      where: { purchaseOrderId: req.params.id }
    });
    // ຈາກນັ້ນລຶບ purchase order
    await prisma.purchaseOrder.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;