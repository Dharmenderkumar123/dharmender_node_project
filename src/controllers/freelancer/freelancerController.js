const { FreelancerModel, Service } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');

class FreelancerController {
    static async getFreelancerServices(req, res) {
        try {
            const userId = req.user.id;
            
            const services = await FreelancerModel.getFreelancerServices(userId);
            
            return ApiResponse.success(res,'Freelancer services retrieved successfully',services,200);
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error fetching freelancer services',
                500,
                err.message
            );
        }
    }

    static async updateFreelancerServices(req, res) {
        try {
            const userId = req.user.id;
            const { service_ids } = req.body;

            if (!Array.isArray(service_ids)) {
                return ApiResponse.error(res, 'service_ids must be an array', 400);
            }

            await FreelancerModel.syncFreelancerServices(userId, service_ids);
            
            return ApiResponse.success(
                res,
                'Freelancer services updated successfully',
                { user_id: userId, service_ids },
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error updating freelancer services',
                500,
                err.message
            );
        }
    }

    static async addFreelancerService(req, res) {
        try {
            const userId = req.user.id;
            const { service_id } = req.body;

            if (!service_id) {
                return ApiResponse.error(res, 'service_id is required', 400);
            }

            // Check if service exists
            const service = await Service.findByPk(service_id);
            if (!service) {
                return ApiResponse.error(res, 'Service not found', 404);
            }

            // Check if freelancer service already exists
            const existingService = await FreelancerModel.findOne({
                where: { user_id: userId, service_id }
            });

            if (existingService) {
                // If exists but inactive, reactivate it
                if (existingService.status === 0) {
                    await existingService.update({ status: 1 });
                    return ApiResponse.success(
                        res,
                        'Freelancer service reactivated successfully',
                        existingService,
                        200
                    );
                } else {
                    return ApiResponse.error(res, 'Service already added', 400);
                }
            }

            // Create new freelancer service
            const newFreelancerService = await FreelancerModel.createFreelancerService(userId, service_id);
            
            return ApiResponse.success(
                res,
                'Freelancer service added successfully',
                newFreelancerService,
                201
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error adding freelancer service',
                500,
                err.message
            );
        }
    }

    static async removeFreelancerService(req, res) {
        try {
            const userId = req.user.id;
            const { service_id } = req.params;

            const result = await FreelancerModel.updateServiceStatus(userId, service_id, 0);
            
            if (result[0] === 0) {
                return ApiResponse.error(res, 'Freelancer service not found', 404);
            }

            return ApiResponse.success(
                res,
                'Freelancer service removed successfully',
                { user_id: userId, service_id },
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error removing freelancer service',
                500,
                err.message
            );
        }
    }
}

module.exports = FreelancerController;