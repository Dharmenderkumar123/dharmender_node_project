const { Contact } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');
const { Op } = require('sequelize');

class DashboardController {
    static async saveContact(req, res) {
        try {
            const { name, phone, notes } = req.body;
            const userId = req.user.id;

            // Check if contact already exists
            const existingContact = await Contact.findByPhone(phone);
            if (existingContact) {
                return ApiResponse.error(res, 'Contact already exists.', 400);
            }

            // Create new contact
            const newContact = await Contact.createContact({
                user_id: userId,
                name,
                phone,
                notes: notes || null
            });

            return ApiResponse.success(
                res,
                'Contact saved successfully',
                newContact,
                200
            );

        } catch (err) {
            if (err.name === 'SequelizeUniqueConstraintError') {
                return ApiResponse.error(res, 'Contact already exists.', 400);
            }

            return ApiResponse.error(res, 'Database error', 500, err.message);
        }
    }

    static async getContacts(req, res) {
        try {
            const userId = req.user.id;
            
            const contacts = await Contact.getUserContacts(userId);

            if (contacts.length === 0) {
                return ApiResponse.error(res, 'You do not have any contacts', 400);
            }

            return ApiResponse.success(
                res,
                'Contacts retrieved successfully',
                contacts,
                200
            );

        } catch (err) {
            return ApiResponse.error(res, 'Database error', 500, err.message);
        }
    }

    static async updateContact(req, res) {
        try {
            const { id, name, phone, notes } = req.body;
            const userId = req.user.id;

            if (!id) {
                return ApiResponse.error(res, 'Contact id is required.', 400);
            }

            // Check if phone number is already taken by another contact
            if (phone !== undefined) {
                const existingContact = await Contact.findOne({
                    where: {
                        phone,
                        id: { [Op.ne]: id },
                        user_id: userId
                    }
                });

                if (existingContact) {
                    return ApiResponse.error(res, 'Phone number already exists.', 400);
                }
            }

            // Prepare update data
            const updateData = {};
            if (name !== undefined) updateData.name = name;
            if (phone !== undefined) updateData.phone = phone;
            if (notes !== undefined) updateData.notes = notes;

            if (Object.keys(updateData).length === 0) {
                return ApiResponse.error(res, 'Nothing to update.', 400);
            }

            // Update contact
            const updatedContact = await Contact.updateContact(id, userId, updateData);

            if (!updatedContact) {
                return ApiResponse.error(res, 'Contact not found.', 404);
            }

            return ApiResponse.success(
                res,
                'Contact updated successfully',
                { id },
                200
            );

        } catch (err) {
            console.error(err);
            return ApiResponse.error(res, 'Database error', 500, err.message);
        }
    }

    static async deleteContact(req, res) {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const deletedCount = await Contact.deleteContact(id, userId);

            if (deletedCount === 0) {
                return ApiResponse.error(res, 'Contact not found.', 404);
            }

            return ApiResponse.success(
                res,
                'Contact deleted successfully',
                { id },
                200
            );

        } catch (err) {
            return ApiResponse.error(res, 'Database error', 500, err.message);
        }
    }
}

module.exports = DashboardController;