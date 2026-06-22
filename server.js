const express = require('express');
const { prisma, connectDB } = require('./config/database');
const { authMiddleware, roleMiddleware } = require('./middlewares/authMiddleware');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());

// Static files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// ສ້າງໂຟນເດີ uploads ຖ້າບໍ່ມີ
if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads');
}

// ==================== ນຳເອົາ routes ====================

// Public routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Protected routes - ທຸກຄົນທີ່ login ແລ້ວ
const positionRoutes = require('./routes/positionRoutes');
app.use('/api/positions', authMiddleware, positionRoutes);

const productTypeRoutes = require('./routes/productTypeRoutes');
app.use('/api/product-types', authMiddleware, productTypeRoutes);

const foodTypeRoutes = require('./routes/foodTypeRoutes');
app.use('/api/food-types', authMiddleware, foodTypeRoutes);

const zoneRoutes = require('./routes/zoneRoutes');
app.use('/api/zones', authMiddleware, zoneRoutes);

const tableRoutes = require('./routes/tableRoutes');
app.use('/api/tables', authMiddleware, tableRoutes);

const productRoutes = require('./routes/productRoutes');
app.use('/api/products', authMiddleware, productRoutes);

const foodRoutes = require('./routes/foodRoutes');
app.use('/api/foods', authMiddleware, foodRoutes);

const supplierRoutes = require('./routes/supplierRoutes');
app.use('/api/suppliers', authMiddleware, roleMiddleware('admin'), supplierRoutes);

const customerRoutes = require('./routes/customerRoutes');
app.use('/api/customers', authMiddleware, roleMiddleware('admin'), customerRoutes);

const employeeRoutes = require('./routes/employeeRoutes');
app.use('/api/employees', authMiddleware, roleMiddleware('admin'), employeeRoutes);

const purchaseOrderRoutes = require('./routes/purchaseOrderRoutes');
app.use('/api/purchase-orders', authMiddleware, purchaseOrderRoutes);

const purchaseOrderDetailRoutes = require('./routes/purchaseOrderDetailRoutes');
app.use('/api/purchase-order-details', authMiddleware, purchaseOrderDetailRoutes);

const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', authMiddleware, orderRoutes);

const orderFoodDetailRoutes = require('./routes/orderFoodDetailRoutes');
app.use('/api/order-food-details', authMiddleware, orderFoodDetailRoutes);

const orderTableDetailRoutes = require('./routes/orderTableDetailRoutes');
app.use('/api/order-table-details', authMiddleware, orderTableDetailRoutes);

// Additional routes
const uploadRoutes = require('./routes/uploadRoutes');
const orderAPIRoutes = require('./routes/orderAPIRoutes');
const exportRoutes = require('./routes/exportRoutes');

app.use('/api/upload', uploadRoutes);
app.use('/api/order', authMiddleware, orderAPIRoutes);
app.use('/api/export', authMiddleware, exportRoutes);

// Route ທົດສອບ
app.get('/', (req, res) => {
    res.json({ message: 'API is working!' });
});

// ==================== Start Server ====================
const startServer = async () => {
    await connectDB();
    
    app.listen(3000, () => {
        console.log('🚀 Server running on http://localhost:3000');
    });
};

startServer();

process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
});