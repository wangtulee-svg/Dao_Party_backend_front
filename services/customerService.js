const { prisma } = require('../config/database');
const bcrypt = require('bcrypt');

const customerService = {
    getAll: async () => {
        return await prisma.customer.findMany();
    },

    getById: async (id) => {
        return await prisma.customer.findUnique({
            where: { id_pk: id }
        });
    },

    create: async (data) => {
        // Hash password ກ່ອນເກັບ
        const hashedPassword = await bcrypt.hash(data.password, 10);
        
        return await prisma.customer.create({
            data: {
                id_pk: data.id_pk,
                name: data.name,
                surname: data.surname,
                gender: data.gender,
                tel: data.tel,
                address: data.address,
                image: data.image,
                email: data.email,
                password: hashedPassword,
                status: data.status || 'active'
            }
        });
    },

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
        
        return await prisma.customer.update({
            where: { id_pk: id },
            data: updateData
        });
    },

    delete: async (id) => {
        return await prisma.customer.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = customerService;