const express = require('express');
const router = express.Router();
const DurationController = require('../src/controllers/duration/durationController');
const validateRequest = require('../src/middleware/validateRequest');
const authMiddleware = require('../src/middleware/authMiddleware');

router.post("/create-duration",authMiddleware,validateRequest, DurationController.createDuration)

module.exports = router;
