const { prisma } = require('../config/database');
const bcrypt = require('bcrypt');

const supplierService = {
    // ດຶງຂໍ້ມູນຜູ້ສະໜອງທັງໝົດ
    getAll: async () => {
        return await prisma.supplier.findMany();
    },

    // ດຶງຂໍ້ມູນຜູ້ສະໜອງຕາມ ID
    getById: async (id) => {
        return await prisma.supplier.findUnique({
            where: { id_pk: id }
        });
    },

    // ສ້າງຜູ້ສະໜອງໃໝ່ (ມີ hash password)
    create: async (data) => {
        // Hash password ກ່ອນເກັບ
        const hashedPassword = await bcrypt.hash(data.password, 10);
        
        return await prisma.supplier.create({
            data: {
                id_pk: data.id_pk,
                name: data.name,
                surname: data.surname,
                gender: data.gender,
                tel: data.tel,
                address: data.address,
                image: data.image,
                email: data.email,
                password: hashedPassword,  // ເກັບ hashed password
                status: data.status || 'active'
            }
        });
    },

    // ອັບເດດຂໍ້ມູນຜູ້ສະໜອງ (ມີ hash password ຖ້າມີການປ່ຽນ)
    update: async (id, data) => {
        const updateData = {
            name: data.name,
            surname: data.surname,
            gender: data.gender,
            tel: data.tel,
            address: data.address,
            image: data.image,
            email: data.email,
            status: data.status
        };
        
        // ຖ້າມີການປ່ຽນລະຫັດຜ່ານ, ໃຫ້ hash ກ່ອນ
        if (data.password) {
            updateData.password = await bcrypt.hash(data.password, 10);
        }
        
        return await prisma.supplier.update({
            where: { id_pk: id },
            data: updateData
        });
    },

    // ລຶບຂໍ້ມູນຜູ້ສະໜອງ
    delete: async (id) => {
        return await prisma.supplier.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = supplierService;