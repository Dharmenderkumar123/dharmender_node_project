const { Model, where } = require('sequelize');

class FreelancerModel extends Model {
    static init(sequelize, DataTypes) {
        return super.init({
            id: { 
                type: DataTypes.INTEGER.UNSIGNED, 
                autoIncrement: true, 
                primaryKey: true 
            },
            user_id: { 
                type: DataTypes.INTEGER.UNSIGNED, 
                allowNull: false 
            },
            service_id: { 
                type: DataTypes.INTEGER.UNSIGNED, 
                allowNull: false 
            },
            status: { 
                type: DataTypes.INTEGER.UNSIGNED, 
                defaultValue: 1 
            }
        }, {
            sequelize,
            modelName: 'FreelancerModel',
            tableName: 'freelancer_services',
            underscored: true
        });
    }

    static associate(models) {
        FreelancerModel.belongsTo(models.User, { 
            foreignKey: 'user_id', 
            as: 'userInfo' 
        });
        
        FreelancerModel.belongsTo(models.Service, { 
            foreignKey: 'service_id', 
            as: 'serviceDetails' 
        });
    }

    // Static methods for common operations
    static async createFreelancerService(userId, serviceId) {
        return await this.create({
            user_id: userId,
            service_id: serviceId,
            status: 1
        });
    }

    static async getFreelancerServices(userId) {
        return await this.findAll({
            where: { user_id: userId, status: 1 },
            include: [{
                model: this.sequelize.models.Service,
                as: 'serviceDetails',
                attributes: ['id', 'service_name', 'service_id']
            }]
        });
    }

    static async updateServiceStatus(userId, serviceId, status) {
        return await this.update(
            { status },
            { 
                where: { 
                    user_id: userId, 
                    service_id: serviceId 
                } 
            }
        );
    }

   static async syncFreelancerServices(userId) {
    try {
            // We define the three services we want to give to every new freelancer
            const defaultServices = [
                { user_id: userId, service_id: 1, status: 1 },
                { user_id: userId, service_id: 2, status: 1 },
                { user_id: userId, service_id: 3, status: 1 }
            ];
            const result = await this.bulkCreate(defaultServices);
            return result;
        } catch (error) {
            console.error("Error creating default services:", error);
            throw error;
        }
    }
}

module.exports = FreelancerModel;
