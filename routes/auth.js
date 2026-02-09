const express = require('express');
const router = express.Router();
const AuthController = require('../src/controllers/auth/authController');
const { registerValidation } = require('../src/validators/auth/registerValidation');
const { loginValidation } = require('../src/validators/auth/loginValidation');
const validateRequest = require('../src/middleware/validateRequest');

router.post('/register', registerValidation, validateRequest, AuthController.register);
router.post('/login', loginValidation, validateRequest, AuthController.login);

module.exports = router;



