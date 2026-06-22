const { prisma } = require('../config/database');
const bcrypt = require('bcrypt');

const employeeService = {
    getAll: async () => {
        return await prisma.employee.findMany();
    },

    getById: async (id) => {
        return await prisma.employee.findUnique({
            where: { id_pk: id }
        });
    },

    create: async (data) => {
        // Hash password ກ່ອນເກັບ
        const hashedPassword = await bcrypt.hash(data.password, 10);
        
        return await prisma.employee.create({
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
                birthDate: new Date(data.birthDate),
                status: data.status || 'active',
                positionId: data.positionId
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
            birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
            status: data.status,
            positionId: data.positionId
        };
        
        // ຖ້າມີການປ່ຽນລະຫັດຜ່ານ, ໃຫ້ hash ກ່ອນ
        if (data.password) {
            updateData.password = await bcrypt.hash(data.password, 10);
        }
        
        return await prisma.employee.update({
            where: { id_pk: id },
            data: updateData
        });
    },

    delete: async (id) => {
        return await prisma.employee.delete({
            where: { id_pk: id }
        });
    }
};

module.exports = employeeService;