const { Model, Op } = require('sequelize');
const bcrypt = require('bcryptjs');

class User extends Model {
    
    static init(sequelize, DataTypes) {
        return super.init({
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            email: {
                type: DataTypes.STRING(100),
                allowNull: false,
                unique: true
            },
            password: {
                type: DataTypes.STRING(255),
                allowNull: false
            },
            role: {
                type: DataTypes.ENUM('Freelancer', 'Client', 'Admin'),
                defaultValue: 'Client'
            }
        }, {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {
        User.hasMany(models.FreelancerModel, { 
            foreignKey: 'user_id', 
            as: 'service_list'
        });
        User.hasMany(models.Contact, {
            foreignKey: 'user_id',
            as: 'contacts'
        });
        User.hasMany(models.Request, {
            foreignKey: 'from_user_id',
            as: 'sentRequests'
        });
        User.hasMany(models.Request, {
            foreignKey: 'to_user_id',
            as: 'receivedRequests'
        });
    }

    // Instance methods
    async validatePassword(password) {
        return await bcrypt.compare(password, this.password);
    }

    async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    }

    toJSON() {
        const values = { ...this.get() };
        delete values.password;
        return values;
    }

    // Static methods for common operations
    static async findByEmail(email) {
        return await this.findOne({ where: { email } });
    }

    // static async createUser(userData) {
    //     const { password, ...otherData } = userData;
    //     const hashedPassword = await bcrypt.hash(password, 10);
    //     return await this.create({
    //         ...otherData,
    //         password: hashedPassword
    //     });
    // }

    static async createUser(userData) {
            const plainPassword = userData.password;
            const hashedPassword = await bcrypt.hash(plainPassword, 10);
            const newUserToSave = {
                name: userData.name,
                email: userData.email,
                role: userData.role,
                password: hashedPassword 
            };
            const savedUser = await this.create(newUserToSave);
            return savedUser;
    }

    static async getFreelancers(serviceIds = []) {
        const whereClause = { role: 'Freelancer' };
        const includeOptions = {
            model: this.sequelize.models.FreelancerModel,
            as: 'service_list',
            required: false,
            attributes: ['service_id'],
            include: [{
                model: this.sequelize.models.Service,
                as: 'serviceDetails',
                attributes: ['service_name']
            }]
        };

        if (serviceIds.length > 0) {
            includeOptions.where = { 
                service_id: { [Op.in]: serviceIds },
                status: 1 
            };
        } else {
            includeOptions.where = { status: 1 };
        }

        return await this.findAll({
            where: whereClause,
            attributes: ['id', 'name'],
            include: [includeOptions]
        });
    }
}

module.exports = User;