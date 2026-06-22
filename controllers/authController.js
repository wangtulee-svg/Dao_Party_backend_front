const authService = require('../services/authService');

// Login ລູກຄ້າ
const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const result = await authService.loginCustomer(email, password);
        
        if (!result.success) {
            return res.status(401).json({ error: result.error });
        }
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Login ພະນັກງານ
const loginEmployee = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const result = await authService.loginEmployee(email, password);
        
        if (!result.success) {
            return res.status(401).json({ error: result.error });
        }
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Register ລູກຄ້າໃໝ່
const registerCustomer = async (req, res) => {
    try {
        const { id_pk, name, surname, gender, tel, address, image, email, password, status } = req.body;

        if (!id_pk || !name || !surname || !tel || !address || !email || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const result = await authService.registerCustomer({
            id_pk, name, surname, gender, tel, address, image, email, password, status
        });

        if (!result.success) {
            return res.status(400).json({ error: result.error });
        }

        res.status(201).json(result);
    } catch (error) {
        console.error('Register customer error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Register ພະນັກງານໃໝ່
const registerEmployee = async (req, res) => {
    try {
        const { id_pk, name, surname, gender, tel, address, email, password, birthDate, status, positionId } = req.body;

        if (!id_pk || !name || !surname || !tel || !address || !email || !password || !birthDate || !positionId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const result = await authService.registerEmployee({
            id_pk, name, surname, gender, tel, address, email, password, birthDate, status, positionId
        });

        if (!result.success) {
            return res.status(400).json({ error: result.error });
        }

        res.status(201).json(result);
    } catch (error) {
        console.error('Register employee error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get Profile
const getProfile = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const result = await authService.getProfile(token);
        
        if (!result.success) {
            return res.status(401).json({ error: result.error });
        }
        
        res.json({ success: true, user: result.user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Logout
const logout = async (req, res) => {
    res.json({ success: true, message: 'Logged out successfully' });
};

module.exports = {
    loginCustomer,
    loginEmployee,
    registerCustomer,
    registerEmployee,
    getProfile,
    logout
};