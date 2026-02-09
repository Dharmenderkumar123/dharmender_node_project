const { User, Service, FreelancerModel } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');
const { Op } = require('sequelize');

class UserController {
    static async getUser(req, res) {
        try {
            const { service_ids } = req.query;
            const serviceIdsArray = service_ids ? service_ids.split(',').map(Number) : [];

            const freelancers = await User.getFreelancers(serviceIdsArray);

            const formattedList = freelancers.map(user => {
                const plainUser = user.get({ plain: true });
                return {
                    id: plainUser.id,
                    name: plainUser.name,
                    services_list: plainUser.service_list ? plainUser.service_list.map(s => ({
                        service_id: s.service_id,
                        name: s.serviceDetails?.service_name || 'Unknown'
                    })) : []
                };
            });

            return ApiResponse.success(res, 'Freelancer list retrieved', formattedList);
        } catch (err) {
            return ApiResponse.error(
                res, 
                'Error fetching freelancers', 
                500, 
                err.message
            );
        }
    }

    static async getUserById(req, res) {
        try {
            const { id } = req.params;
            
            const user = await User.findByPk(id, {
                attributes: ['id', 'name', 'email', 'role'],
                include: [{
                    model: FreelancerModel,
                    as: 'service_list',
                    where: { status: 1 },
                    required: false,
                    include: [{
                        model: Service,
                        as: 'serviceDetails',
                        attributes: ['id', 'service_name', 'service_id']
                    }]
                }]
            });

            if (!user) {
                return ApiResponse.error(res, 'User not found', 404);
            }

            return ApiResponse.success(res, 'User retrieved successfully', user);
        } catch (err) {
            return ApiResponse.error(res, 'Error fetching user', 500, err.message);
        }
    }

    static async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { name, email } = req.body;

            const user = await User.findByPk(id);
            if (!user) {
                return ApiResponse.error(res, 'User not found', 404);
            }

            // Check if email is already taken by another user
            if (email && email !== user.email) {
                const existingUser = await User.findByEmail(email);
                if (existingUser) {
                    return ApiResponse.error(res, 'Email already exists', 400);
                }
            }

            await user.update({ name, email });

            return ApiResponse.success(res, 'User updated successfully', user.toJSON());
        } catch (err) {
            return ApiResponse.error(res, 'Error updating user', 500, err.message);
        }
    }
}

module.exports = UserController;