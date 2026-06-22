const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// ດຶງຂໍ້ມູນທັງໝົດ
router.get('/', async (req, res) => {
  try {
    const items = await prisma.foodType.findMany();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ດຶງຂໍ້ມູນຕາມ ID
router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.foodType.findUnique({
      where: { id_pk: req.params.id }
    });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ເພີ່ມຂໍ້ມູນໃໝ່
router.post('/', async (req, res) => {
  try {
    const { id_pk, name } = req.body;
    const item = await prisma.foodType.create({
      data: { id_pk, name }
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ແກ້ໄຂຂໍ້ມູນ
router.put('/:id', async (req, res) => {
  try {
    const { name } = req.body;
    const item = await prisma.foodType.update({
      where: { id_pk: req.params.id },
      data: { name }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ລຶບຂໍ້ມູນ
router.delete('/:id', async (req, res) => {
  try {
    await prisma.foodType.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;