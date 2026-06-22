const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    const items = await prisma.table.findMany();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.table.findUnique({
      where: { id_pk: req.params.id }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { id_pk, quantity, status, zoneId } = req.body;
    const item = await prisma.table.create({
      data: { id_pk, quantity, status, zoneId }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { quantity, status, zoneId } = req.body;
    const item = await prisma.table.update({
      where: { id_pk: req.params.id },
      data: { quantity, status, zoneId }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await prisma.table.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;