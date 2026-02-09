const { Model, Op } = require('sequelize');

class Request extends Model {
    static init(sequelize, DataTypes) {
        return super.init({
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            from_user_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: false
            },
            to_user_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: false
            },
            service_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: false
            },
            status: {
                type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'completed'),
                defaultValue: 'pending'
            }
        }, {
            sequelize,
            modelName: 'Request',
            tableName: 'requests',
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {
        // From user (sender)
        Request.belongsTo(models.User, {
            foreignKey: 'from_user_id',
            as: 'fromUser'
        });

        // To user (receiver)
        Request.belongsTo(models.User, {
            foreignKey: 'to_user_id',
            as: 'toUser'
        });

        // Service
        Request.belongsTo(models.Service, {
            foreignKey: 'service_id',
            as: 'service'
        });
    }

    // Static methods for common operations
    static async createRequest(requestData) {
        return await this.create(requestData);
    }

    static async getRequestById(id) {
        const { User, Service } = require('./ModelRegistry');
        
        return await this.findByPk(id, {
            include: [
                { model: User, as: 'fromUser', attributes: ['id', 'name', 'email'] },
                { model: User, as: 'toUser', attributes: ['id', 'name', 'email'] },
                { model: Service, as: 'service', attributes: ['id', 'service_name'] }
            ]
        });
    }

    static async getUserPendingRequests(userId) {        
        return await this.findAll({
            where: {
                to_user_id: Number(userId),
                status: 'pending'
            },
            include: [
                { model: this.sequelize.models.User, as: 'fromUser', attributes: ['id', 'name', 'email'], required: false  },
                { model: this.sequelize.models.Service, as: 'service', attributes: ['id', 'service_name'], required: false  }
            ],
            order: [['created_at', 'DESC']]
        });
    }

    static async updateUserRequestStatus(id, userId, status) {
        const request = await this.findOne({
            where:{ id, to_user_id:userId }
        });
       
        if (!request) {
            return null;
        }
        await request.update({ status })
        return request;
    }
    

}

module.exports = Request;