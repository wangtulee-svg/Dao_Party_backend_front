const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    const items = await prisma.orderTableDetail.findMany({
      include: {
        order: true,
        table: {
          include: { zone: true }
        }
      }
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.orderTableDetail.findUnique({
      where: { id_pk: req.params.id },
      include: {
        order: true,
        table: {
          include: { zone: true }
        }
      }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { id_pk, orderId, tableId } = req.body;
    const item = await prisma.orderTableDetail.create({
      data: { id_pk, orderId, tableId }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { orderId, tableId } = req.body;
    const item = await prisma.orderTableDetail.update({
      where: { id_pk: req.params.id },
      data: { orderId, tableId }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await prisma.orderTableDetail.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;