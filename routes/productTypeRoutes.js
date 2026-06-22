const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// GET ທັງໝົດ
router.get('/', async (req, res) => {
  try {
    const items = await prisma.productType.findMany();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ຕາມ ID
router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.productType.findUnique({
      where: { id_pk: req.params.id }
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
    const { id_pk, name } = req.body;
    const item = await prisma.productType.create({
      data: { id_pk, name }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT ແກ້ໄຂ
router.put('/:id', async (req, res) => {
  try {
    const { name } = req.body;
    const item = await prisma.productType.update({
      where: { id_pk: req.params.id },
      data: { name }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE ລຶບ
router.delete('/:id', async (req, res) => {
  try {
    await prisma.productType.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;