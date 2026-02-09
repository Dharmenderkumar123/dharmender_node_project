const express = require('express');
const router = express.Router();
const validateRequest = require('../src/middleware/validateRequest');
const DashboardController = require('../src/controllers/dashboard/dashboardController');
const UserController = require('../src/controllers/user/userController');
const ServiceController = require('../src/controllers/service/serviceController');
const FreelancerController = require('../src/controllers/freelancer/freelancerController');
const { saveContactValidator } = require('../src/validators/dashboard/saveContactValidator');
const authMiddleware = require('../src/middleware/authMiddleware');
const { updateContactValidator } = require('../src/validators/dashboard/updateContactValidator');

// Contact routes
router.post('/save-contact', authMiddleware, saveContactValidator, validateRequest, DashboardController.saveContact);
router.post('/update-contact', authMiddleware, updateContactValidator, validateRequest, DashboardController.updateContact);
router.get('/get-contacts', authMiddleware, validateRequest, DashboardController.getContacts);
router.delete('/delete-contact/:id', authMiddleware, validateRequest, DashboardController.deleteContact);

// User routes
router.get('/get-users', authMiddleware, validateRequest, UserController.getUser);
router.get('/get-user/:id', authMiddleware, validateRequest, UserController.getUserById);
router.put('/update-user/:id', authMiddleware, validateRequest, UserController.updateUser);

// Service routes
router.get('/services', authMiddleware, validateRequest, ServiceController.getAllServices);
router.get('/services/:id', authMiddleware, validateRequest, ServiceController.getServiceById);
router.post('/services', authMiddleware, validateRequest, ServiceController.createService);
router.put('/services/:id', authMiddleware, validateRequest, ServiceController.updateService);
router.delete('/services/:id', authMiddleware, validateRequest, ServiceController.deleteService);

// Freelancer routes
router.get('/freelancer/services', authMiddleware, validateRequest, FreelancerController.getFreelancerServices);
router.put('/freelancer/services', authMiddleware, validateRequest, FreelancerController.updateFreelancerServices);
router.post('/freelancer/services', authMiddleware, validateRequest, FreelancerController.addFreelancerService);
router.delete('/freelancer/services/:service_id', authMiddleware, validateRequest, FreelancerController.removeFreelancerService);


module.exports = router;
