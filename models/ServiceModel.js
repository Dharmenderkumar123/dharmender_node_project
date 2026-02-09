const { Model } = require('sequelize');

class Service extends Model {
    static init(sequelize, DataTypes) {
        return super.init({
            id: { 
                type: DataTypes.INTEGER.UNSIGNED, 
                autoIncrement: true, 
                primaryKey: true 
            },
            service_name: { 
                type: DataTypes.STRING(255), 
                allowNull: false 
            },
            service_id: { 
                type: DataTypes.STRING(100), 
                allowNull: false,
                unique: true
            }
        }, {
            sequelize,
            modelName: 'Service',
            tableName: 'services',
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {
        Service.hasMany(models.FreelancerModel, {
            foreignKey: 'service_id',
            sourceKey: 'id', // Use the primary key id, not service_id string
            as: 'freelancers'
        });
    }

    // Static methods for common operations
    static async getAllServices() {
        return await this.findAll({
            attributes: ['id', 'service_name', 'service_id']
        });
    }

    static async getServiceById(id) {
        return await this.findByPk(id);
    }

    static async createService(serviceData) {
        return await this.create(serviceData);
    }
}

module.exports = Service;