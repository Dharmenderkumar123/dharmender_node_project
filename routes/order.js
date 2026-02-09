const express = require('express');
const router = express.Router();
const OrderController = require('../src/controllers/order/orderController');
const authMiddleware = require('../src/middleware/authMiddleware');

router.post('/create-order', authMiddleware, validateRequest, OrderController.createOrder);
