const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    const items = await prisma.orderFoodDetail.findMany({
      include: {
        order: true,
        food: true
      }
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.orderFoodDetail.findUnique({
      where: { id_pk: req.params.id },
      include: {
        order: true,
        food: true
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
    const { id_pk, name, quantity, price, orderId, foodId } = req.body;
    const item = await prisma.orderFoodDetail.create({
      data: { id_pk, name, quantity, price, orderId, foodId }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { name, quantity, price, orderId, foodId } = req.body;
    const item = await prisma.orderFoodDetail.update({
      where: { id_pk: req.params.id },
      data: { name, quantity, price, orderId, foodId }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await prisma.orderFoodDetail.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;