const { prisma } = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const generateToken = (user, role, type) => {
    return jwt.sign(
        {
            id: user.id_pk,
            name: user.name,
            surname: user.surname,
            email: user.email,
            role: role,
            type: type
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

const authService = {
    // Login ລູກຄ້າ
    loginCustomer: async (email, password) => {
        const customer = await prisma.customer.findFirst({
            where: { email: email }
        });

        if (!customer) {
            return { success: false, error: 'Invalid email or password' };
        }

        const isPasswordValid = await bcrypt.compare(password, customer.password);
        if (!isPasswordValid) {
            return { success: false, error: 'Invalid email or password' };
        }

        const token = generateToken(customer, 'customer', 'Customer');
        
        return {
            success: true,
            token,
            user: {
                id: customer.id_pk,
                name: customer.name,
                surname: customer.surname,
                email: customer.email,
                role: 'customer'
            }
        };
    },

    // Login ພະນັກງານ
    loginEmployee: async (email, password) => {
        const employee = await prisma.employee.findFirst({
            where: { email: email },
            include: { position: true }
        });

        if (!employee) {
            return { success: false, error: 'Invalid email or password' };
        }

        const isPasswordValid = await bcrypt.compare(password, employee.password);
        if (!isPasswordValid) {
            return { success: false, error: 'Invalid email or password' };
        }

        const token = generateToken(employee, employee.position.name, 'Employee');
        
        return {
            success: true,
            token,
            user: {
                id: employee.id_pk,
                name: employee.name,
                surname: employee.surname,
                email: employee.email,
                role: employee.position.name
            }
        };
    },

    // Register ລູກຄ້າໃໝ່
    registerCustomer: async (data) => {
        // ກວດສອບວ່າມີ email ນີ້ແລ້ວບໍ່
        const existingCustomer = await prisma.customer.findFirst({
            where: { email: data.email }
        });

        if (existingCustomer) {
            return { success: false, error: 'Email already exists' };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);

        const customer = await prisma.customer.create({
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

        const token = generateToken(customer, 'customer', 'Customer');
        
        return {
            success: true,
            token,
            user: {
                id: customer.id_pk,
                name: customer.name,
                surname: customer.surname,
                email: customer.email,
                role: 'customer'
            }
        };
    },

    // Register ພະນັກງານໃໝ່
    registerEmployee: async (data) => {
        // ກວດສອບວ່າມີ email ນີ້ແລ້ວບໍ່
        const existingEmployee = await prisma.employee.findFirst({
            where: { email: data.email }
        });

        if (existingEmployee) {
            return { success: false, error: 'Email already exists' };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);

        const employee = await prisma.employee.create({
            data: {
                id_pk: data.id_pk,
                name: data.name,
                surname: data.surname,
                gender: data.gender,
                tel: data.tel,
                address: data.address,
                email: data.email,
                password: hashedPassword,
                birthDate: new Date(data.birthDate),
                status: data.status || 'active',
                positionId: data.positionId
            }
        });

        const position = await prisma.position.findUnique({
            where: { id_pk: data.positionId }
        });

        const token = generateToken(employee, position?.name || 'employee', 'Employee');
        
        return {
            success: true,
            token,
            user: {
                id: employee.id_pk,
                name: employee.name,
                surname: employee.surname,
                email: employee.email,
                role: position?.name || 'employee'
            }
        };
    },

    // Get Profile
    getProfile: async (token) => {
        if (!token) {
            return { success: false, error: 'No token provided' };
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            let user = null;

            if (decoded.type === 'Customer') {
                user = await prisma.customer.findUnique({
                    where: { id_pk: decoded.id }
                });
            } else if (decoded.type === 'Employee') {
                user = await prisma.employee.findUnique({
                    where: { id_pk: decoded.id },
                    include: { position: true }
                });
            }

            if (!user) {
                return { success: false, error: 'User not found' };
            }

            const { password, ...userWithoutPassword } = user;
            return { success: true, user: userWithoutPassword };
        } catch (error) {
            return { success: false, error: 'Invalid token' };
        }
    }
};

module.exports = authService;