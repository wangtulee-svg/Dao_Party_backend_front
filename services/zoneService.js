const { prisma } = require('../config/database');
const generateId = require('../utils/generateId');

const zoneService = {
    // ດຶງຂໍ້ມູນໂຊນທັງໝົດ
    getAll: async () => {
        return await prisma.zone.findMany();
    },

    // ດຶງຂໍ້ມູນໂຊນຕາມ ID
    getById: async (id) => {
        return await prisma.zone.findUnique({
            where: { id_pk: id }
        });
    },

    // ສ້າງໂຊນໃໝ່ (ສ້າງ ID ອັດຕະໂນມັດ)
    create: async (data) => {
        // ສ້າງ ID ອັດຕະໂນມັດດ້ວຍ prefix 'ZONE'
        const autoId = await generateId('ZONE', 'zone', 'id_pk');
        
        return await prisma.zone.create({
            data: {
                id_pk: autoId,
                name: data.name
            }
        });
    },

    // ອັບເດດຂໍ້ມູນໂຊນ
    update: async (id, data) => {
        return await prisma.zone.update({
            where: { id_pk: id },
            data: {
                name: data.name
            }
        });
    },

    // ລຶບຂໍ້ມູນໂຊນ
    delete: async (id) => {
        return await prisma.zone.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = zoneService;