const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// GET ທັງໝົດ
router.get('/', async (req, res) => {
  try {
    const items = await prisma.purchaseOrderDetail.findMany({
      include: {
        purchaseOrder: true,
        product: true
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
    const item = await prisma.purchaseOrderDetail.findUnique({
      where: { id_pk: req.params.id },
      include: {
        purchaseOrder: true,
        product: true
      }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST ເພີ່ມໃໝ່
router.post('/', async (req, res) => {
  try {
    const { id_pk, quantity, price, purchaseOrderId, productId } = req.body;
    const item = await prisma.purchaseOrderDetail.create({
      data: { id_pk, quantity, price, purchaseOrderId, productId }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT ແກ້ໄຂ
router.put('/:id', async (req, res) => {
  try {
    const { quantity, price, purchaseOrderId, productId } = req.body;
    const item = await prisma.purchaseOrderDetail.update({
      where: { id_pk: req.params.id },
      data: { quantity, price, purchaseOrderId, productId }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE ລຶບ
router.delete('/:id', async (req, res) => {
  try {
    await prisma.purchaseOrderDetail.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;