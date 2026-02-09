const { Service } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');

class ServiceController {
    static async getAllServices(req, res) {
        try {
            const services = await Service.getAllServices();
            
            return ApiResponse.success(
                res,
                'Services retrieved successfully',
                services,
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error fetching services',
                500,
                err.message
            );
        }
    }

    static async getServiceById(req, res) {
        try {
            const { id } = req.params;
            
            const service = await Service.getServiceById(id);
            
            if (!service) {
                return ApiResponse.error(res, 'Service not found', 404);
            }

            return ApiResponse.success(
                res,
                'Service retrieved successfully',
                service,
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error fetching service',
                500,
                err.message
            );
        }
    }

    static async createService(req, res) {
        try {
            const { service_name, service_id } = req.body;
            
            const newService = await Service.createService({ service_name, service_id });
            
            return ApiResponse.success(
                res,
                'Service created successfully',
                newService,
                201
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error creating service',
                500,
                err.message
            );
        }
    }

    static async updateService(req, res) {
        try {
            const { id } = req.params;
            const { service_name, service_id } = req.body;
            
            const service = await Service.findByPk(id);
            
            if (!service) {
                return ApiResponse.error(res, 'Service not found', 404);
            }

            await service.update({ service_name, service_id });
            
            return ApiResponse.success(
                res,
                'Service updated successfully',
                service,
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error updating service',
                500,
                err.message
            );
        }
    }

    static async deleteService(req, res) {
        try {
            const { id } = req.params;
            
            const deletedCount = await Service.destroy({
                where: { id }
            });
            
            if (deletedCount === 0) {
                return ApiResponse.error(res, 'Service not found', 404);
            }

            return ApiResponse.success(
                res,
                'Service deleted successfully',
                { id },
                200
            );
        } catch (err) {
            return ApiResponse.error(
                res,
                'Error deleting service',
                500,
                err.message
            );
        }
    }
}

module.exports = ServiceController;