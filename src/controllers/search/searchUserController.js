const ApiResponse = require("../../utils/apiResponse");
const { User } = require("../../../models/ModelRegistry");

class SearchUsersController {
    static async searchUsersByPhone(req, res) {
        try {
            const { phone } = req.query;

            if (!phone) {
                return ApiResponse.error(res, "Phone number is required", 400);
            }

            const users = await User.searchUsersByPhone(phone);

            return ApiResponse.success(res, "Users fetched successfully", users);

        } catch (error) {
            return ApiResponse.error(res, "Failed to search users", 500, error.message);
        }
    }
}

module.exports = SearchUsersController;
