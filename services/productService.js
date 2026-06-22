const { prisma } = require('../config/database');
const generateId = require('../utils/generateId');

const productService = {
    // ດຶງຂໍ້ມູນສິນຄ້າທັງໝົດ (ພ້ອມປະເພດສິນຄ້າ)
    getAll: async () => {
        return await prisma.product.findMany({
            include: { productType: true }
        });
    },

    // ດຶງຂໍ້ມູນສິນຄ້າຕາມ ID (ພ້ອມປະເພດສິນຄ້າ)
    getById: async (id) => {
        return await prisma.product.findUnique({
            where: { id_pk: id },
            include: { productType: true }
        });
    },

    // ສ້າງສິນຄ້າໃໝ່ (ສ້າງ ID ອັດຕະໂນມັດ)
    create: async (data) => {
        // ສ້າງ ID ອັດຕະໂນມັດດ້ວຍ prefix 'PROD'
        const autoId = await generateId('PROD', 'product', 'id_pk');
        
        return await prisma.product.create({
            data: {
                id_pk: autoId,
                name: data.name,
                quantity: data.quantity,
                importDate: new Date(data.importDate),
                price: data.price,
                status: data.status,
                description: data.description,
                image: data.image,
                productTypeId: data.productTypeId
            }
        });
    },

    // ອັບເດດຂໍ້ມູນສິນຄ້າ
    update: async (id, data) => {
        return await prisma.product.update({
            where: { id_pk: id },
            data: {
                name: data.name,
                quantity: data.quantity,
                importDate: data.importDate ? new Date(data.importDate) : undefined,
                price: data.price,
                status: data.status,
                description: data.description,
                image: data.image,
                productTypeId: data.productTypeId
            }
        });
    },

    // ລຶບຂໍ້ມູນສິນຄ້າ
    delete: async (id) => {
        return await prisma.product.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = productService;