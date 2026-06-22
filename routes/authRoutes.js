const express = require('express');
const router = express.Router();
const {
    loginCustomer,
    loginEmployee,
    registerCustomer,
    registerEmployee,
    getProfile,
    logout
} = require('../controllers/authController');

// ເສັ້ນທາງຕ່າງໆ
router.post('/login/customer', loginCustomer);
router.post('/login/employee', loginEmployee);
router.post('/register/customer', registerCustomer);
router.post('/register/employee', registerEmployee);
router.get('/profile', getProfile);
router.post('/logout', logout);

module.exports = router;