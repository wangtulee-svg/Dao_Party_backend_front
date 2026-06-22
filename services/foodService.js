const { prisma } = require('../config/database');
const generateId = require('../utils/generateId');

const foodService = {
    // ດຶງຂໍ້ມູນອາຫານທັງໝົດ (ພ້ອມປະເພດອາຫານ)
    getAll: async () => {
        return await prisma.food.findMany({
            include: { foodType: true }
        });
    },

    // ດຶງຂໍ້ມູນອາຫານຕາມ ID (ພ້ອມປະເພດອາຫານ)
    getById: async (id) => {
        return await prisma.food.findUnique({
            where: { id_pk: id },
            include: { foodType: true }
        });
    },

    // ສ້າງອາຫານໃໝ່ (ສ້າງ ID ອັດຕະໂນມັດ)
    create: async (data) => {
        // ສ້າງ ID ອັດຕະໂນມັດດ້ວຍ prefix 'FOOD'
        const autoId = await generateId('FOOD', 'food', 'id_pk');
        
        return await prisma.food.create({
            data: {
                id_pk: autoId,
                name: data.name,
                price: data.price,
                image: data.image,
                status: data.status,
                foodTypeId: data.foodTypeId
            }
        });
    },

    // ອັບເດດຂໍ້ມູນອາຫານ
    update: async (id, data) => {
        return await prisma.food.update({
            where: { id_pk: id },
            data: {
                name: data.name,
                price: data.price,
                image: data.image,
                status: data.status,
                foodTypeId: data.foodTypeId
            }
        });
    },

    // ລຶບຂໍ້ມູນອາຫານ
    delete: async (id) => {
        return await prisma.food.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = foodService;