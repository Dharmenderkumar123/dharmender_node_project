const { Model, Op } = require('sequelize');
const bcrypt = require('bcryptjs');

class User extends Model {
    static init(sequelize, DataTypes) {
        return super.init({
            id: {
                type: DataTypes.BIGINT.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },
            host_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
            user_option_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
            name: { type: DataTypes.STRING(255), allowNull: false },
            first_name: { type: DataTypes.STRING(255), allowNull: true },
            last_name: { type: DataTypes.STRING(32), allowNull: true },
            gender: { type: DataTypes.STRING(10), allowNull: true },
            phone: { type: DataTypes.STRING(255), allowNull: true },
            country_code: { type: DataTypes.STRING(255), allowNull: true },
            user_name: { type: DataTypes.STRING(255), allowNull: true },
            profile_image: { type: DataTypes.STRING(255), allowNull: true },
            email: { 
                type: DataTypes.STRING(255), 
                allowNull: false, 
                unique: true 
            },
            password: { type: DataTypes.STRING(255), allowNull: false },
            
            profile_type: { type: DataTypes.TINYINT, defaultValue: 1 }, // 0: original, 1: fake
            email_verified_at: { type: DataTypes.DATE, allowNull: true },
            account_verified: { type: DataTypes.DATE, allowNull: true },
            is_agreed: { type: DataTypes.TINYINT, defaultValue: 0 },
            is_active: { type: DataTypes.TINYINT, field: 'account_active', defaultValue: 1 },
                        lat: { type: DataTypes.DOUBLE, allowNull: true },
            long: { type: DataTypes.DOUBLE, allowNull: true },
            education: { type: DataTypes.STRING(255), allowNull: true },
            skills: { type: DataTypes.STRING(255), allowNull: true },
            address: { type: DataTypes.STRING(255), allowNull: true },
            
            device_type: { 
                type: DataTypes.ENUM('ANDROID', 'IOS', 'WEB'), 
                defaultValue: 'ANDROID' 
            },
            device_id: { type: DataTypes.STRING(255), allowNull: true },
             fcm_token: {
                    type: DataTypes.STRING,
                    field: 'fcm_id'  // maps to actual DB column
                },
            role_id: { type: DataTypes.INTEGER, defaultValue: 0 },
            
            created_at: { type: DataTypes.DATE },
            updated_at: { type: DataTypes.DATE },
            deleted_at: { type: DataTypes.DATE, allowNull: true }
        }, {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            paranoid: true, 
            underscored: true
        });
    }

    static associate(models) {
       
    }

    async validatePassword(password) {
        return await bcrypt.compare(password, this.password);
    }

    static async findByEmail(email) {
        return await this.findOne({
            where: { 
                email: email 
            }
        });
    }

    static async createUser(userData) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        return await this.create({
            ...userData,
            password: hashedPassword 
        });
    }

    static async fetchPushUsers(lastId, limit) {
        return await this.findAll({
            attributes: ['id', 'fcm_id'],
            where: {
                id: { [Op.gt]: lastId },
                [Op.and]: [
                    { fcm_token: { [Op.not]: null } },
                    { fcm_token: { [Op.ne]: '' } }
                ]
            },
            order: [['id', 'ASC']],
            limit,
            raw: true
        });
    }

    static async clearFcmTokens(tokens) {
        if (!tokens || tokens.length === 0) return 0;

        const [updatedCount] = await this.update(
            { fcm_token: null },
            {
                where: {
                    fcm_token: {
                        [Op.in]: tokens
                    }
                }
            }
        );

        return updatedCount;
    }

        static async searchUsersByPhone(phone) {
        return await this.findAll({
            where: {
                phone: {
                    [Op.like]: `%${phone}%`
                }
            },
            attributes: ['id', 'name', 'phone', 'fcm_id'],
            raw: true
        });
    }

    static async findPushUserByPhone(phone) {
        return await this.findOne({
            where: { phone },
            attributes: ['id', 'name', 'fcm_id'],
            raw: true
        });
    }
}

module.exports = User;
