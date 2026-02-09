const { Model } = require('sequelize');

class Contact extends Model {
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
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            phone: {
                type: DataTypes.STRING(20),
                allowNull: false,
                unique: true
            },
            notes: {
                type: DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            modelName: 'Contact',
            tableName: 'contacts',
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {
        Contact.belongsTo(models.User, {
            foreignKey: 'user_id',
            as: 'user'
        });
    }

    // Static methods for common operations
    static async createContact(contactData) {
        return await this.create(contactData);
    }

    static async findByPhone(phone) {
        return await this.findOne({ where: { phone } });
    }

    static async getUserContacts(userId) {
        return await this.findAll({
            where: { user_id: userId },
            include: [{
                model: this.sequelize.models.User,
                as: 'user',
                attributes: ['id', 'name', 'email']
            }]
        });
    }

    static async updateContact(id, userId, updateData) {
        const contact = await this.findOne({
            where: { id, user_id: userId }
        });

        if (!contact) {
            return null;
        }

        await contact.update(updateData);
        return contact;
    }

    static async deleteContact(id, userId) {
        return await this.destroy({
            where: { id, user_id: userId }
        });
    }
}

module.exports = Contact;