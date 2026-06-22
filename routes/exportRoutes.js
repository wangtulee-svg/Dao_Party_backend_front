const express = require('express');
const router = express.Router();
const { prisma } = require('../config/database');
const PDFDocument = require('pdfkit');
const jwt = require('jsonwebtoken');

// Middleware ກວດສອບ Token ສຳລັບ PDF
const authPDFMiddleware = async (req, res, next) => {
    let token = req.headers.authorization?.split(' ')[1];
    
    if (!token && req.query.token) {
        token = req.query.token;
    }
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token.' });
    }
};

// ສ້າງ PDF ລາຍງານອາຫານ
router.get('/foods-pdf', authPDFMiddleware, async (req, res) => {
    try {
        const foods = await prisma.food.findMany({
            include: { foodType: true }
        });
        
        const doc = new PDFDocument({ margin: 30 });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=foods-report.pdf');
        
        doc.pipe(res);
        
        // Header
        doc.fontSize(20).text('ລາຍງານລາຍການອາຫານ', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`ວັນທີ: ${new Date().toLocaleDateString('lo-LA')}`, { align: 'right' });
        doc.moveDown();
        
        // ຕາຕະລາງ
        const startX = 50;
        let startY = doc.y;
        
        // ແຕ້ມຫົວຕາຕະລາງ
        doc.fontSize(12).font('Helvetica-Bold');
        doc.text('ລະຫັດ', startX, startY);
        doc.text('ຊື່ອາຫານ', startX + 100, startY);
        doc.text('ປະເພດ', startX + 250, startY);
        doc.text('ລາຄາ (ກີບ)', startX + 350, startY);
        doc.text('ສະຖານະ', startX + 450, startY);
        
        doc.moveDown();
        doc.font('Helvetica');
        
        foods.forEach(food => {
            startY = doc.y;
            doc.text(food.id_pk, startX, startY);
            doc.text(food.name, startX + 100, startY);
            doc.text(food.foodType?.name || '-', startX + 250, startY);
            doc.text(food.price.toLocaleString(), startX + 350, startY);
            doc.text(food.status, startX + 450, startY);
            doc.moveDown(0.5);
        });
        
        doc.end();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// ສ້າງ PDF ລາຍງານສິນຄ້າ
router.get('/products-pdf', authPDFMiddleware, async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            include: { productType: true }
        });
        
        const doc = new PDFDocument({ margin: 30 });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=products-report.pdf');
        
        doc.pipe(res);
        
        doc.fontSize(20).text('ລາຍງານລາຍການສິນຄ້າ', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`ວັນທີ: ${new Date().toLocaleDateString('lo-LA')}`, { align: 'right' });
        doc.moveDown();
        
        const startX = 50;
        let startY = doc.y;
        
        doc.fontSize(12).font('Helvetica-Bold');
        doc.text('ລະຫັດ', startX, startY);
        doc.text('ຊື່ສິນຄ້າ', startX + 100, startY);
        doc.text('ຈຳນວນ', startX + 250, startY);
        doc.text('ລາຄາ (ກີບ)', startX + 350, startY);
        doc.text('ສະຖານະ', startX + 450, startY);
        
        doc.moveDown();
        doc.font('Helvetica');
        
        products.forEach(product => {
            startY = doc.y;
            doc.text(product.id_pk, startX, startY);
            doc.text(product.name, startX + 100, startY);
            doc.text(product.quantity.toString(), startX + 250, startY);
            doc.text(product.price.toLocaleString(), startX + 350, startY);
            doc.text(product.status, startX + 450, startY);
            doc.moveDown(0.5);
        });
        
        doc.end();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;