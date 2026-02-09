const express = require('express');
const router = express.Router();
const RequestController = require('../src/controllers/request/requestController');
const validateRequest = require('../src/middleware/validateRequest');

router.post('/create-request', validateRequest, RequestController.createRequest);
router.get('/pending-request', validateRequest, RequestController.getPendingRequest);
router.post('/update-request', validateRequest, RequestController.updateUserRequestStatus);

module.exports = router