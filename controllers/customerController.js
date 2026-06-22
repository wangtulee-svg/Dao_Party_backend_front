const customerService = require('../services/customerService');

const getAllCustomers = async (req, res) => {
    try {
        const items = await customerService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getCustomerById = async (req, res) => {
    try {
        const item = await customerService.getById(req.params.id);
        if (!item) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createCustomer = async (req, res) => {
    try {
        const { id_pk, name, surname, gender, tel, address, image, email, password, status } = req.body;

        if (!id_pk || !name || !surname || !tel || !address || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const item = await customerService.create({
            id_pk, name, surname, gender, tel, address, image, email, password, status
        });

        const { password: _, ...customerWithoutPassword } = item;
        res.status(201).json(customerWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateCustomer = async (req, res) => {
    try {
        const { name, surname, gender, tel, address, image, email, password, status } = req.body;
        const item = await customerService.update(req.params.id, {
            name, surname, gender, tel, address, image, email, password, status
        });

        const { password: _, ...customerWithoutPassword } = item;
        res.json(customerWithoutPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        await customerService.delete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
};