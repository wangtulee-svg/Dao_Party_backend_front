const { prisma } = require('../config/database');
const generateId = require('../utils/generateId');

const orderService = {
    // ດຶງຂໍ້ມູນຄຳສັ່ງທັງໝົດ (ພ້ອມຂໍ້ມູນທີ່ກ່ຽວຂ້ອງ)
    getAll: async () => {
        return await prisma.order.findMany({
            include: {
                customer: true,
                employee: true,
                orderFoodDetails: {
                    include: { food: true }
                },
                orderTableDetails: {
                    include: {
                        table: {
                            include: { zone: true }
                        }
                    }
                }
            }
        });
    },

    // ດຶງຂໍ້ມູນຄຳສັ່ງຕາມ ID (ພ້ອມຂໍ້ມູນທີ່ກ່ຽວຂ້ອງ)
    getById: async (id) => {
        return await prisma.order.findUnique({
            where: { id_pk: id },
            include: {
                customer: true,
                employee: true,
                orderFoodDetails: {
                    include: { food: true }
                },
                orderTableDetails: {
                    include: {
                        table: {
                            include: { zone: true }
                        }
                    }
                }
            }
        });
    },

    // ສ້າງຄຳສັ່ງໃໝ່ (ພ້ອມລາຍລະອຽດ, ສ້າງ ID ອັດຕະໂນມັດ)
    create: async (data) => {
        // ສ້າງ ID ອັດຕະໂນມັດດ້ວຍ prefix 'ORD'
        const autoId = await generateId('ORD', 'order', 'id_pk');
        
        const { 
            orderDate, totalPrice, status, paymentReceipt, 
            foodQuantity, number_of_guests, customerId, employeeId,
            foodDetails, tableDetails 
        } = data;

        return await prisma.order.create({
            data: {
                id_pk: autoId,
                orderDate: new Date(orderDate),
                totalPrice,
                status,
                paymentReceipt,
                foodQuantity,
                number_of_guests,
                customerId,
                employeeId,
                orderFoodDetails: foodDetails ? {
                    create: foodDetails.map(detail => ({
                        id_pk: detail.id_pk,
                        name: detail.name,
                        quantity: detail.quantity,
                        price: detail.price,
                        foodId: detail.foodId
                    }))
                } : undefined,
                orderTableDetails: tableDetails ? {
                    create: tableDetails.map(detail => ({
                        id_pk: detail.id_pk,
                        tableId: detail.tableId
                    }))
                } : undefined
            },
            include: {
                orderFoodDetails: true,
                orderTableDetails: true
            }
        });
    },

    // ອັບເດດສະຖານະຄຳສັ່ງ
    updateStatus: async (id, data) => {
        const { status, paymentReceipt, totalPrice } = data;
        return await prisma.order.update({
            where: { id_pk: id },
            data: { status, paymentReceipt, totalPrice }
        });
    },

    // ລຶບຄຳສັ່ງ (ພ້ອມລາຍລະອຽດ)
    delete: async (id) => {
        // ລຶບລາຍລະອຽດອາຫານ ແລະ ໂຕະກ່ອນ
        await prisma.orderFoodDetail.deleteMany({
            where: { orderId: id }
        });
        await prisma.orderTableDetail.deleteMany({
            where: { orderId: id }
        });
        // ຈາກນັ້ນລຶບ order
        return await prisma.order.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = orderService;