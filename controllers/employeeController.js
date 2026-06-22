const employeeService = require('../services/employeeService');

const getAllEmployees = async (req, res) => {
    try {
        const items = await employeeService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const item = await employeeService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createEmployee = async (req, res) => {
    try {
        const { id_pk, name, surname, gender, tel, address, image, email, password, birthDate, status, positionId } = req.body;

        if (!id_pk || !name || !surname || !tel || !address || !password || !birthDate || !positionId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const item = await employeeService.create({
            id_pk, name, surname, gender, tel, address, image, email, password, birthDate, status, positionId
        });

        const { password: _, ...employeeWithoutPassword } = item;
        res.status(201).json(employeeWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const { name, surname, gender, tel, address, image, email, password, birthDate, status, positionId } = req.body;
        const item = await employeeService.update(req.params.id, {
            name, surname, gender, tel, address, image, email, password, birthDate, status, positionId
        });

        const { password: _, ...employeeWithoutPassword } = item;
        res.json(employeeWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        await employeeService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
};