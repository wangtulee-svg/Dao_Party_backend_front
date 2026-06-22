const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');

// GET ດຶງຂໍ້ມູນສິດທິທັງໝົດ
router.get('/', async (req, res) => {
  try {
    const positions = await prisma.position.findMany();
    res.json(positions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ດຶງຂໍ້ມູນສິດທິຕາມ ID
router.get('/:id', async (req, res) => {
  try {
    const position = await prisma.position.findUnique({
      where: { id_pk: req.params.id }
    });
    if (!position) {
      return res.status(404).json({ error: 'Position not found' });
    }
    res.json(position);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST ເພີ່ມສິດທິໃໝ່
router.post('/', async (req, res) => {
  try {
    const { id_pk, name, meaning } = req.body;
    const position = await prisma.position.create({
      data: { id_pk, name, meaning }
    });
    res.status(201).json(position);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT ແກ້ໄຂສິດທິ
router.put('/:id', async (req, res) => {
  try {
    const { name, meaning } = req.body;
    const position = await prisma.position.update({
      where: { id_pk: req.params.id },
      data: { name, meaning }
    });
    res.json(position);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE ລຶບສິດທິ
router.delete('/:id', async (req, res) => {
  try {
    await prisma.position.delete({
      where: { id_pk: req.params.id }
    });
    res.json({ message: 'Position deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;